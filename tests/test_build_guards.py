from __future__ import annotations

import os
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
    assert "BLACKFORGE AS org.nr 937 768 532" in index_html
    assert "Private Pilot Preview" in index_html
    assert 'href="#pilot"' in index_html
    assert 'id="pilot"' in index_html
    assert build.check_dist_guards(dist, is_pages_preview=True, inline_js=(ROOT / "src" / "site.js").read_text(encoding="utf-8")) == []


@pytest.mark.parametrize("bad_token", build.FORBIDDEN_VAT_TOKENS)
def test_guard_catches_vat_regression_in_index_llms_and_site_js(tmp_path: Path, bad_token: str) -> None:
    clean_html = "<html><body>Pre-rebrand staging preview 937 768 532</body></html>"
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
    (tmp_path / "index.html").write_text(f"<html><body>Pre-rebrand staging preview 937 768 532 <a href='{leak}'>x</a></body></html>", encoding="utf-8")
    (tmp_path / "llms.txt").write_text(clean_llms, encoding="utf-8")
    errs = build.check_dist_guards(tmp_path, is_pages_preview=True, inline_js="var ok = 1;")
    assert errs, f"expected guard failure for {leak}"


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
    # Rebuild default staging dist so workspace dist stays on default staging preview
    assert _run_build().returncode == 0


def test_guard_catches_mixed_language_mva_in_norwegian_llms_line(tmp_path: Path) -> None:
    clean_html = "<html><body>Pre-rebrand staging preview 937 768 532</body></html>"
    mixed_llms = (
        "# CoreFit\n"
        "- Norsk senterkonsoll: 4 900–9 900 kr/mnd (0% MVA — not MVA-registered), 0 kr for medlemmer.\n"
    )
    (tmp_path / "index.html").write_text(clean_html, encoding="utf-8")
    (tmp_path / "llms.txt").write_text(mixed_llms, encoding="utf-8")
    errs = build.check_dist_guards(tmp_path, is_pages_preview=True, inline_js="var ok = 1;")
    assert any("not MVA-registered" in e and "kr/mnd" in e for e in errs), errs
