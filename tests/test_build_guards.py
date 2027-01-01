from __future__ import annotations

import os
import re
import subprocess
import sys
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT))

import build  # noqa: E402


def _run_build(env_overrides: dict[str, str] | None = None) -> subprocess.CompletedProcess[str]:
    env = os.environ.copy()
    for key in ("BRAND", "APP_URL", "CONSOLE_URL", "SITE_URL", "CONTACT_EMAIL"):
        env.pop(key, None)
    if env_overrides:
        env.update(env_overrides)
    return subprocess.run(
        [sys.executable, str(ROOT / "build.py")],
        cwd=str(ROOT),
        env=env,
        capture_output=True,
        text=True,
        check=False,
    )


def _strip_script_and_style(html_text: str) -> str:
    text = re.sub(r"<script\b[^>]*>.*?</script>", "", html_text, flags=re.S | re.I)
    text = re.sub(r"<style\b[^>]*>.*?</style>", "", text, flags=re.S | re.I)
    return text


def test_default_staging_build_clean_and_compliant() -> None:
    res = _run_build()
    assert res.returncode == 0, res.stderr

    dist = ROOT / "dist"
    index_html = (dist / "index.html").read_text(encoding="utf-8")
    llms_txt = (dist / "llms.txt").read_text(encoding="utf-8")

    # Zero staging/draft URLs in rendered index.html
    for forbidden in ("pages.dev", "corefit-console.pages.dev", "corefit-app.pages.dev", "-draft"):
        assert forbidden not in index_html.lower(), f"unexpected {forbidden!r} in dist/index.html"

    # Zero staging app/console or draft URLs in llms.txt
    for forbidden in ("corefit-console.pages.dev", "corefit-app.pages.dev", "-draft"):
        assert forbidden not in llms_txt.lower(), f"unexpected {forbidden!r} in dist/llms.txt"

    # Zero forbidden VAT tokens across both artifacts
    for token in build.FORBIDDEN_VAT_TOKENS:
        assert token not in index_html.lower(), f"unexpected {token!r} in dist/index.html"
        assert token not in llms_txt.lower(), f"unexpected {token!r} in dist/llms.txt"

    # Pure Norwegian Bokmål on Norwegian kr/mnd lines in llms.txt (no mixed-language English parenthetical)
    norwegian_price_lines = [line for line in llms_txt.splitlines() if "kr/mnd" in line.lower()]
    assert norwegian_price_lines, "expected Norwegian kr/mnd pricing bullet in dist/llms.txt"
    for line in norwegian_price_lines:
        assert "not mva-registered" not in line.lower(), f"mixed-language MVA text in Norwegian line: {line!r}"
    assert "(0 % MVA — BLACKFORGE AS er ikke MVA-registrert)" in llms_txt

    # Visible pre-rebrand staging disclosure and honest #pilot CTAs
    assert "Pre-rebrand staging preview" in index_html
    assert "937 768 532" in index_html
    assert "Private Pilot Preview" in index_html
    assert 'href="#pilot"' in index_html
    assert 'id="pilot"' in index_html
    assert build.check_dist_guards(dist, is_pages_preview=True, inline_js=(ROOT / "src" / "site.js").read_text(encoding="utf-8")) == []


def test_default_html_is_english_with_zero_norwegian_leaks() -> None:
    res = _run_build()
    assert res.returncode == 0, res.stderr

    dist = ROOT / "dist"
    raw_html = (dist / "index.html").read_text(encoding="utf-8")
    static_html = _strip_script_and_style(raw_html)
    static_lower = static_html.lower()

    assert '<html lang="en">' in static_lower
    assert '<meta property="og:locale" content="en_us">' in static_lower
    assert "the app your members actually train" in static_lower
    assert "0% vat/mva — blackforge as (org. no. 937 768 532) is not vat-registered" in static_lower
    assert 'data-lang="en"' in static_html
    assert 'data-lang="nb"' in static_html

    # Ensure no stray Norwegian prose remains in the default English static HTML
    # (CountryPack proper nouns like AvtaleGiro, Vipps, mval., and Norwegian nav label "Norsk Bokmål" aria-label are allowed.)
    forbidden_nb_prose = (
        "hopp til innholdet",
        "hovedmeny",
        "logg inn",
        "gratis medlemsapp",
        "norsk senterkonsoll",
        "ubemannet d\u00f8rtilgang",
        "test med ditt senternavn",
        "pris & regnestykke",
        "f\u00f8r dere booker",
        "ingen informasjonskapsler",
        "er ikke mva-registrert",
        "pilot-tilgang",
        "kopier ferdig pilot-oppsett",
        "skr\u00e5benk manualer",
        "skjermbildene i produktturen",
    )
    for phrase in forbidden_nb_prose:
        assert phrase not in static_lower, f"Norwegian leak {phrase!r} found in default English index.html"


def test_nb_i18n_dictionary_covers_all_html_keys_and_non_mva_disclosure() -> None:
    res = _run_build()
    assert res.returncode == 0, res.stderr

    static_html = _strip_script_and_style((ROOT / "dist" / "index.html").read_text(encoding="utf-8"))
    js = (ROOT / "src" / "site.js").read_text(encoding="utf-8")

    # Every data-i18n* attribute in rendered HTML must exist in its corresponding NB_* map in site.js
    attr_to_map = {
        "data-i18n": "NB_TEXT",
        "data-i18n-ph": "NB_PH",
        "data-i18n-aria": "NB_ARIA",
        "data-i18n-title": "NB_TITLE",
    }
    for attr, map_name in attr_to_map.items():
        m = re.search(rf"var\s+{map_name}\s*=\s*\{{(.*?)\n  \}};", js, flags=re.S)
        assert m, f"missing {map_name} in src/site.js"
        map_keys = set(re.findall(r"^\s*([a-zA-Z0-9_]+)\s*:", m.group(1), flags=re.M))
        html_keys = set(re.findall(rf'{attr}="([^"]+)"', static_html))
        missing = sorted(html_keys - map_keys)
        assert not missing, f"missing {map_name} keys for {attr}: {missing}"

    assert "0 % MVA" in js
    assert "ikke MVA-registrert" in js
    assert "Appen medlemmene faktisk trener" in js


def test_mobile_inputs_and_lang_switcher_meet_sizing_floor() -> None:
    css = (ROOT / "src" / "site.css").read_text(encoding="utf-8")

    assert 'input:not([type="range"]),select,textarea{font-size:1rem}' in css
    for selector in (".hero__brand-row input{", ".roi__field input{", ".pilot__field input{"):
        idx = css.find(selector)
        assert idx != -1, f"missing CSS rule {selector}"
        block = css[idx : css.find("}", idx)]
        assert "font-size:1rem" in block, f"expected font-size:1rem in {selector}: {block}"
        assert "font-size:.9" not in block, f"sub-16px font-size found in {selector}: {block}"

    # Language switcher buttons must be >= 44px (2.75rem) tap targets
    assert ".lang-switch a{" in css
    sw_idx = css.find(".lang-switch a{")
    sw_block = css[sw_idx : css.find("}", sw_idx)]
    assert "min-width:2.75rem" in sw_block
    assert "min-height:2.75rem" in sw_block


def test_pilot_buttons_wrap_on_narrow_phones() -> None:
    css = (ROOT / "src" / "site.css").read_text(encoding="utf-8")

    idx = css.find(".pilot__actions .btn{")
    assert idx != -1, "missing CSS rule .pilot__actions .btn{"
    block = css[idx : css.find("}", idx)]
    assert "white-space:normal" in block
    assert "max-width:100%" in block


def test_form_fields_may_shrink_and_grids_stack_on_tight_screens() -> None:
    css = (ROOT / "src" / "site.css").read_text(encoding="utf-8")

    for rule in (
        ".pilot__field,.pilot__field input,.roi__field,.roi__field input{min-width:0}",
        ".pilot__grid{grid-template-columns:minmax(0,1fr)}",
        ".roi__grid,.pilot-band__grid,.readiness__cols{grid-template-columns:minmax(0,1fr)}",
    ):
        # Last in the file, so no earlier rule for the same element wins over it.
        assert css.rfind(rule) > css.find(".pilot__grid{display:grid"), rule
    assert "@media (max-width: 1199px){" in css
    assert "@media (max-width: 374px){" in css


@pytest.mark.parametrize("bad_token", build.FORBIDDEN_VAT_TOKENS)
def test_guard_catches_vat_regression_in_index_llms_and_site_js(tmp_path: Path, bad_token: str) -> None:
    clean_html = '<html lang="en"><body>Pre-rebrand staging preview 937 768 532</body></html>'
    clean_llms = "# CoreFit\nBLACKFORGE AS (org.nr 937 768 532; 0% MVA)"
    clean_js = "console.log('ok');"

    (tmp_path / "index.html").write_text(clean_html + f" {bad_token}", encoding="utf-8")
    (tmp_path / "llms.txt").write_text(clean_llms, encoding="utf-8")
    errs_html = build.check_dist_guards(tmp_path, is_pages_preview=True, inline_js=clean_js)
    assert any("dist/index.html" in e and bad_token in e for e in errs_html), errs_html

    (tmp_path / "index.html").write_text(clean_html, encoding="utf-8")
    (tmp_path / "llms.txt").write_text(clean_llms + f" {bad_token}", encoding="utf-8")
    errs_llms = build.check_dist_guards(tmp_path, is_pages_preview=True, inline_js=clean_js)
    assert any("dist/llms.txt" in e and bad_token in e for e in errs_llms), errs_llms

    (tmp_path / "llms.txt").write_text(clean_llms, encoding="utf-8")
    (tmp_path / "site.js").write_text(f"var note = '{bad_token}';", encoding="utf-8")
    errs_js = build.check_dist_guards(tmp_path, is_pages_preview=True, inline_js=clean_js)
    assert any("dist/site.js" in e and bad_token in e for e in errs_js), errs_js


@pytest.mark.parametrize("leak", ("corefit-console.pages.dev", "corefit-app.pages.dev", "https://lockedtfin.app/q/NOR-STR-2026-DRAFT"))
def test_guard_catches_staging_and_draft_leaks(tmp_path: Path, leak: str) -> None:
    clean_llms = "# CoreFit\nBLACKFORGE AS (org.nr 937 768 532; 0% MVA)"
    (tmp_path / "index.html").write_text(f'<html lang="en"><body>Pre-rebrand staging preview 937 768 532 <a href="{leak}">x</a></body></html>', encoding="utf-8")
    (tmp_path / "llms.txt").write_text(clean_llms, encoding="utf-8")
    errs = build.check_dist_guards(tmp_path, is_pages_preview=True, inline_js="var ok = 1;")
    assert errs, f"expected guard failure for {leak}"


def test_guard_catches_non_english_default_html(tmp_path: Path) -> None:
    (tmp_path / "index.html").write_text('<html lang="nb"><body>Pre-rebrand staging preview 937 768 532</body></html>', encoding="utf-8")
    (tmp_path / "llms.txt").write_text("# CoreFit\nBLACKFORGE AS (org.nr 937 768 532; 0% MVA)", encoding="utf-8")
    errs = build.check_dist_guards(tmp_path, is_pages_preview=True, inline_js="var ok = 1;")
    assert any('lang="en"' in e for e in errs), errs


def test_custom_domain_build_renders_production_links_without_staging_bar() -> None:
    res = _run_build({
        "SITE_URL": "https://gymos.example",
        "APP_URL": "https://app.gymos.example",
        "CONSOLE_URL": "https://console.gymos.example",
    })
    assert res.returncode == 0, res.stderr
    index_html = (ROOT / "dist" / "index.html").read_text(encoding="utf-8")
    assert 'href="https://console.gymos.example"' in index_html
    assert 'href="https://app.gymos.example"' in index_html
    assert 'rel="canonical" href="https://gymos.example/"' in index_html
    assert "class=\"staging-bar\"" not in index_html
    assert "Pre-rebrand staging preview" not in index_html
    assert "pages.dev" not in index_html.lower()
    assert 'application/ld+json' in index_html
    assert '"url":"https://gymos.example/"' in index_html
    # Rebuild default staging dist so workspace dist stays on default staging preview
    assert _run_build().returncode == 0


def test_json_ld_is_valid_and_free_of_staging_or_vat_leaks() -> None:
    import json

    staging_tag = build.build_json_ld("CoreFit", "https://corefit-web.pages.dev", is_pages_preview=True)
    assert "pages.dev" not in staging_tag.lower()
    m = re.search(r'<script type="application/ld\+json">(.*?)</script>', staging_tag, re.S)
    assert m
    data = json.loads(m.group(1))
    assert data["@context"] == "https://schema.org"
    types = {item["@type"] for item in data["@graph"]}
    assert types == {"Organization", "SoftwareApplication"}
    for tok in build.FORBIDDEN_VAT_TOKENS:
        assert tok not in staging_tag.lower()

    prod_tag = build.build_json_ld("CoreFit", "https://gymos.example", is_pages_preview=False)
    assert '"url":"https://gymos.example/"' in prod_tag


def test_guard_catches_mixed_language_mva_in_norwegian_llms_line(tmp_path: Path) -> None:
    clean_html = '<html lang="en"><body>Pre-rebrand staging preview 937 768 532</body></html>'
    mixed_llms = (
        "# CoreFit\n"
        "- Norsk senterkonsoll: 4 900–9 900 kr/mnd (0% MVA — not MVA-registered), 0 kr for medlemmer.\n"
    )
    (tmp_path / "index.html").write_text(clean_html, encoding="utf-8")
    (tmp_path / "llms.txt").write_text(mixed_llms, encoding="utf-8")
    errs = build.check_dist_guards(tmp_path, is_pages_preview=True, inline_js="var ok = 1;")
    assert any("not MVA-registered" in e and "kr/mnd" in e for e in errs), errs


def test_the_site_stores_nothing_on_the_visitors_device() -> None:
    # The footer says zero cookies, zero tracking. The one storage line allowed is
    # the removal of the key an earlier version wrote; naming a store anywhere else
    # in the shipped sources is red, however the write is spelled.
    cleanup = r'(?m)^[ \t]*try \{ sessionStorage\.removeItem\("cf_partner_aff"\); \} catch \(e\) \{\}[ \t]*$'
    js = (ROOT / "src" / "site.js").read_text(encoding="utf-8")
    rest, removals = re.subn(cleanup, "", js)
    assert removals == 1, "the old partner-code key is no longer removed on load"
    rest += (ROOT / "src" / "index.html").read_text(encoding="utf-8")
    hit = re.search(r"sessionStorage|localStorage|indexedDB|\.cookie\b|cookieStore|serviceWorker|\bcaches\b", rest)
    assert not hit, hit and hit.group(0)


def test_unknown_paths_get_a_real_404_page_the_csp_allows() -> None:
    res = _run_build()
    assert res.returncode == 0, res.stderr

    dist = ROOT / "dist"
    not_found = (dist / "404.html").read_text(encoding="utf-8")
    assert 'href="/"' in not_found and "noindex" in not_found
    style = re.search(r"<style>(.*?)</style>", not_found, re.S)
    assert style and build.csp_hash(style.group(1)) in (dist / "_headers").read_text(encoding="utf-8")
