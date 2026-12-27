"""Build the public website into dist.

  python build.py                       # default URLs, no contact button
  CONTACT_EMAIL=hei@example.no python build.py

Needs Pillow (with AVIF), fontTools and brotli. Everything the page needs is
self-hosted: subset Inter fonts, AVIF/WebP images in several widths, inline
CSS and JS covered by a strict Content-Security-Policy in _headers.
"""
from __future__ import annotations

import base64
import hashlib
import html
import json
import os
import re
import shutil
import sys
from pathlib import Path

from fontTools import subset
from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parent
SRC, ASSETS, DIST = ROOT / "src", ROOT / "assets", ROOT / "dist"

def load_config() -> dict[str, str]:
    return {
        "BRAND": os.environ.get("BRAND", "CoreFit"),
        "APP_URL": os.environ.get("APP_URL", "https://corefit-app.pages.dev"),
        "CONSOLE_URL": os.environ.get("CONSOLE_URL", "https://corefit-console.pages.dev"),
        "SITE_URL": os.environ.get("SITE_URL", "https://corefit-web.pages.dev").rstrip("/"),
    }


CONFIG = load_config()
CONTACT_EMAIL = os.environ.get("CONTACT_EMAIL", "").strip()

FORBIDDEN_VAT_TOKENS = (
    "eks. mva",
    "eks mva",
    "ex mva",
    "ex. mva",
    "ex. vat",
    "ex vat",
    "pluss mva",
    "+ mva",
    "937 768 532 mva",
    "no937768532mva",
)

FORBIDDEN_HTML_LEAKS = (
    "corefit-console.pages.dev",
    "corefit-app.pages.dev",
    "pages.dev",
    "-draft",
)

FORBIDDEN_LLMS_LEAKS = (
    "corefit-console.pages.dev",
    "corefit-app.pages.dev",
    "-draft",
)


def is_staging_host(url: str) -> bool:
    u = (url or "").strip().lower()
    return (not u) or (".pages.dev" in u) or ("pages.dev" in u)

ARROW = ('<svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M4 10h11m-4.5-5L15 10l-4.5 5" '
         'stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>')
# Unified CoreFitBrandMark: open barbell-plate collar, ember sleeve, and center hub.
# Matches mobile/lib/presentation/screens/auth/widgets/corefit_brand_mark.dart
# (blind icon benchmark: 80.5 composite, beating Vercel/Linear/Raycast).
# Uses flat fills (no gradient IDs) so inline header + footer SVGs never collide.
LOGO = ('<svg viewBox="0 0 1024 1024" aria-hidden="true">'
        '<rect width="1024" height="1024" rx="224" fill="#181822"/>'
        '<rect x="14" y="14" width="996" height="996" rx="212" fill="none" '
        'stroke="#FFFFFF" stroke-opacity="0.14" stroke-width="14"/>'
        '<path d="M 776.04 636.31 A 291.84 291.84 0 1 1 775.65 386.85" fill="none" '
        'stroke="#F6F6F8" stroke-width="107.52" stroke-linecap="butt"/>'
        '<rect x="558.59" y="455.68" width="344.37" height="112.64" rx="54.07" fill="#FF6B35"/>'
        '<circle cx="512" cy="512" r="79.87" fill="#F6F6F8"/></svg>')

FONTS = [  # (file, family, weight, preload)
    ("InterDisplay-Black.ttf", "InterDisplay", 900, True),
    ("InterDisplay-ExtraBold.ttf", "InterDisplay", 800, False),
    ("Inter-Regular.ttf", "Inter", 400, True),
    ("Inter-SemiBold.ttf", "Inter", 600, False),
]
UNICODES = "U+0000-00FF,U+0131,U+0152-0153,U+2013-2014,U+2018-201E,U+2022,U+2026,U+2032-2033,U+2039-203A,U+20AC,U+2192,U+2212"

PHOTO_WIDTHS = (640, 960, 1280, 1920, 2560)
PHONE_WIDTHS = (390, 780)
WIDE_WIDTHS = (960, 1440, 2160)


def build_fonts() -> tuple[str, list[str]]:
    out = DIST / "fonts"
    out.mkdir(parents=True)
    faces, preloads = [], []
    for file, family, weight, preload in FONTS:
        name = Path(file).stem + ".woff2"
        opts = subset.Options()
        opts.flavor = "woff2"
        opts.layout_features = ["kern", "liga", "calt", "tnum", "zero", "cv11", "case", "ss01"]
        opts.name_IDs = ["*"]
        font = subset.load_font(str(ASSETS / "fonts" / file), opts)
        sub = subset.Subsetter(opts)
        sub.populate(unicodes=subset.parse_unicodes(UNICODES))
        sub.subset(font)
        subset.save_font(font, str(out / name), opts)
        faces.append(f'@font-face{{font-family:"{family}";src:url(fonts/{name}) format("woff2");'
                     f'font-weight:{weight};font-style:normal;font-display:swap;unicode-range:{UNICODES}}}')
        if preload:
            preloads.append(f'<link rel="preload" href="fonts/{name}" as="font" type="font/woff2" crossorigin>')
    return "\n".join(faces), preloads


def encode(im: Image.Image, stem: str, widths: tuple[int, ...]) -> tuple[list[tuple[int, str, str]], tuple[int, int]]:
    out = DIST / "img"
    out.mkdir(exist_ok=True)
    made = []
    usable = [w for w in widths if w <= im.width] or [im.width]
    for w in usable:
        h = round(im.height * w / im.width)
        r = im.resize((w, h), Image.LANCZOS)
        avif, webp = f"{stem}-{w}.avif", f"{stem}-{w}.webp"
        if not (out / avif).exists():
            r.save(out / avif, quality=52, speed=4)
            r.save(out / webp, quality=74, method=6)
        made.append((w, avif, webp))
    return made, im.size


def picture(made, size, sizes, alt, cls, eager) -> str:
    w, h = size
    avif = ", ".join(f"img/{a} {wd}w" for wd, a, _ in made)
    webp = ", ".join(f"img/{b} {wd}w" for wd, _, b in made)
    mid = made[min(1, len(made) - 1)][2]
    load = 'loading="eager" fetchpriority="high" decoding="sync"' if eager else 'loading="lazy" decoding="async"'
    return (f'<picture><source type="image/avif" srcset="{avif}" sizes="{sizes}">'
            f'<source type="image/webp" srcset="{webp}" sizes="{sizes}">'
            f'<img src="img/{mid}" width="{w}" height="{h}" alt="{html.escape(alt)}" class="{cls}" '
            f'{load}></picture>')


def photo(match: re.Match, preloads: list[str]) -> str:
    name, sizes, alt, cls, eager = (match.group(1).split("|") + [""] * 5)[:5]
    im = Image.open(ASSETS / "photos" / f"{name}.jpg").convert("RGB")
    made, size = encode(im, name, PHOTO_WIDTHS)
    if eager:
        avif = ", ".join(f"img/{a} {wd}w" for wd, a, _ in made)
        preloads.insert(0, f'<link rel="preload" as="image" type="image/avif" imagesrcset="{avif}" '
                           f'imagesizes="{sizes}" fetchpriority="high">')
    return picture(made, size, sizes, alt, cls, bool(eager))


MISSING: list[str] = []


def shot(match: re.Match) -> str:
    key, alt, kind, eager = (match.group(1).split("|") + ["", "", ""])[:4]
    found = sorted((ASSETS / "screens").glob(f"{key}-*.png"))
    if not found:
        MISSING.append(key)
        return f'<div class="missing" role="img" aria-label="{html.escape(alt)}">screen {key} missing</div>'
    im = Image.open(found[0]).convert("RGB")
    wide = kind == "wide"
    made, size = encode(im, "shot-" + found[0].stem, WIDE_WIDTHS if wide else PHONE_WIDTHS)
    sizes = "(min-width: 60rem) 46vw, 94vw" if wide else "(min-width: 60rem) 17rem, 46vw"
    return picture(made, size, sizes, alt, "", bool(eager))


def csp_hash(text: str) -> str:
    return "'sha256-" + base64.b64encode(hashlib.sha256(text.encode()).digest()).decode() + "'"


def check_dist_guards(
    dist_dir: Path,
    *,
    is_pages_preview: bool = True,
    inline_js: str | None = None,
) -> list[str]:
    """Verify rendered dist/index.html, dist/llms.txt, and site.js (dist or inline)
    against non-MVA and raw staging/draft leak defect classes."""
    errors: list[str] = []
    index_path = dist_dir / "index.html"
    llms_path = dist_dir / "llms.txt"
    site_js_path = dist_dir / "site.js"

    if not index_path.is_file():
        errors.append(f"missing rendered artifact: {index_path}")
        return errors
    if not llms_path.is_file():
        errors.append(f"missing rendered artifact: {llms_path}")
        return errors

    index_text = index_path.read_text(encoding="utf-8")
    index_lower = index_text.lower()
    llms_text = llms_path.read_text(encoding="utf-8")
    llms_lower = llms_text.lower()

    for token in FORBIDDEN_VAT_TOKENS:
        if token in index_lower:
            errors.append(f"non-MVA entity must not advertise {token!r} in dist/index.html")
        if token in llms_lower:
            errors.append(f"non-MVA entity must not advertise {token!r} in dist/llms.txt")

    for token in FORBIDDEN_HTML_LEAKS:
        if token in index_lower:
            errors.append(f"raw staging/draft leak {token!r} forbidden in dist/index.html")

    for token in FORBIDDEN_LLMS_LEAKS:
        if token in llms_lower:
            errors.append(f"raw staging/draft leak {token!r} forbidden in dist/llms.txt")

    for line in llms_text.splitlines():
        line_lower = line.lower()
        if "kr/mnd" in line_lower and "not mva-registered" in line_lower:
            errors.append(
                "mixed-language English 'not MVA-registered' forbidden inside Norwegian 'kr/mnd' line in dist/llms.txt"
            )

    js_targets: list[tuple[str, str]] = []
    if site_js_path.is_file():
        js_targets.append(("dist/site.js", site_js_path.read_text(encoding="utf-8")))
    if inline_js is not None:
        js_targets.append(("src/site.js", inline_js))

    for label, js_body in js_targets:
        js_lower = js_body.lower()
        for token in FORBIDDEN_VAT_TOKENS:
            if token in js_lower:
                errors.append(f"non-MVA entity must not advertise {token!r} in {label}")
        for token in FORBIDDEN_HTML_LEAKS:
            if token in js_lower:
                errors.append(f"raw staging/draft leak {token!r} forbidden in {label}")

    if is_pages_preview:
        if "pre-rebrand staging preview" not in index_lower:
            errors.append("staging preview build must display pre-rebrand staging notice in dist/index.html")
        if "937 768 532" not in index_text:
            errors.append("staging preview build must disclose BLACKFORGE AS org. no. 937 768 532 in dist/index.html")

    if '<html lang="en">' not in index_lower:
        errors.append("default dist/index.html must declare <html lang=\"en\">")

    return errors


def build_json_ld(brand: str, site_url: str, *, is_pages_preview: bool) -> str:
    """Emit structured Organization + SoftwareApplication schema without staging URL leaks."""
    org: dict[str, object] = {
        "@type": "Organization",
        "name": "BLACKFORGE AS",
        "taxID": "937768532",
        "description": "Operator of CoreFit Gym OS (0% VAT/MVA — not VAT-registered below statutory threshold).",
    }
    app: dict[str, object] = {
        "@type": "SoftwareApplication",
        "name": f"{brand} Gym OS",
        "applicationCategory": "BusinessApplication",
        "operatingSystem": "Web, iOS, Android",
        "inLanguage": ["en", "nb"],
        "description": (
            "English-first multi-tenant operating system for independent gyms — "
            "combining an operator console, unmanned 05:00–23:00 door access, "
            "and a free white-labeled member app. Norway (NO) is the first localized CountryPack."
        ),
        "offers": {
            "@type": "AggregateOffer",
            "priceCurrency": "NOK",
            "lowPrice": "4900",
            "highPrice": "9900",
            "offerCount": 3,
            "description": "Norway CountryPack tiers (~$450–$900/mo indicative). 0% VAT/MVA — not VAT-registered. Free for gym members.",
        },
        "provider": {"@type": "Organization", "name": "BLACKFORGE AS"},
    }
    if not is_pages_preview:
        org["url"] = f"{site_url}/"
        app["url"] = f"{site_url}/"
        app["image"] = f"{site_url}/og.jpg"
    payload = json.dumps(
        {"@context": "https://schema.org", "@graph": [org, app]},
        ensure_ascii=False,
        separators=(",", ":"),
    ).replace("</", "<\\/")
    return f'<script type="application/ld+json">{payload}</script>'


def main() -> int:
    DIST.mkdir(exist_ok=True)
    for child in DIST.iterdir():  # empty it in place: a preview server may hold the folder open
        shutil.rmtree(child) if child.is_dir() else child.unlink()
    faces, preloads = build_fonts()
    css = (SRC / "site.css").read_text(encoding="utf-8").replace("{{FONTFACES}}", faces)
    css = re.sub(r"/\*.*?\*/", "", css, flags=re.S)
    css = re.sub(r"\s*\n\s*", "", css)
    js = (SRC / "site.js").read_text(encoding="utf-8").strip()
    page = (SRC / "index.html").read_text(encoding="utf-8")
    page = re.sub(r"\{\{img:([^}]*)\}\}", lambda m: photo(m, preloads), page)
    page = re.sub(r"\{\{shot:([^}]*)\}\}", shot, page)
    cfg = load_config()
    contact_email = os.environ.get("CONTACT_EMAIL", "").strip()
    site_url = cfg["SITE_URL"]
    brand = cfg["BRAND"]
    app_url = cfg["APP_URL"]
    console_url = cfg["CONSOLE_URL"]
    is_pages_preview = is_staging_host(site_url)
    withhold_surface_hosts = is_pages_preview or is_staging_host(app_url) or is_staging_host(console_url)

    contact = (f'<a class="btn" href="mailto:{html.escape(contact_email)}"><span data-i18n="contact_btn">Get in touch</span> {ARROW}</a>'
               if contact_email else "")
    json_ld = build_json_ld(brand, site_url, is_pages_preview=is_pages_preview)
    if is_pages_preview:
        head_meta_urls = f'<meta property="og:image" content="og.jpg">\n{json_ld}'
        # Keep the full staging disclosure in the footer (foot_disclosure) so
        # the opening header stays clean and uncluttered.
        staging_banner = ""
        foot_disclosure = (
            f'<p class="foot__disclosure" data-i18n="foot_disclosure">Pre-rebrand staging preview · {html.escape(brand)} Gym OS '
            '(working title; BLACKFORGE AS does not operate corefit.no) · 0% VAT/MVA — BLACKFORGE AS (org. no. 937 768 532) is not VAT-registered. '
            'Private Pilot Preview — Custom domain &amp; console access provisioned on pilot activation.</p>'
        )
    else:
        head_meta_urls = (
            f'<meta property="og:image" content="{html.escape(site_url)}/og.jpg">\n'
            f'<meta property="og:url" content="{html.escape(site_url)}/">\n'
            f'<link rel="canonical" href="{html.escape(site_url)}/">\n'
            f'{json_ld}'
        )
        staging_banner = ""
        foot_disclosure = (
            '<p class="foot__disclosure" data-i18n="foot_disclosure_prod">Operated by BLACKFORGE AS '
            '(org. no. 937 768 532 · 0%&nbsp;VAT/MVA — not VAT-registered until statutory threshold).</p>'
        )

    if withhold_surface_hosts:
        top_login_link = (
            '<a class="top__login" href="#pilot" '
            'title="Private Pilot Preview — Custom domain &amp; console access provisioned on pilot activation" '
            'data-i18n="top_pilot_link" data-i18n-title="top_pilot_title">'
            'Pilot access</a>'
        )
        foot_nav_links = (
            '<a href="#produkt" data-i18n="foot_tour">Interactive product tour</a>\n'
            '      <a href="#pilot" data-i18n="foot_pilot">Pilot access (console &amp; app)</a>\n'
            '      <a href="llms.txt">llms.txt</a>'
        )
    else:
        top_login_link = f'<a class="top__login" href="{html.escape(console_url)}" data-i18n="top_login">Log in</a>'
        foot_nav_links = (
            f'<a href="{html.escape(app_url)}" data-i18n="foot_app">Member app (log in)</a>\n'
            f'      <a href="{html.escape(console_url)}" data-i18n="foot_console">Operator console (ops)</a>'
        )

    values = {
        **cfg,
        "LOGO": LOGO,
        "ARROW": ARROW,
        "CONTACT_BUTTON": contact,
        "APP_BTN_MOD": " btn--ghost" if contact_email else "",
        "PRELOADS": "\n".join(preloads),
        "HEAD_META_URLS": head_meta_urls,
        "STAGING_BANNER": staging_banner,
        "TOP_LOGIN_LINK": top_login_link,
        "FOOT_NAV_LINKS": foot_nav_links,
        "FOOT_DISCLOSURE": foot_disclosure,
    }
    for k, v in values.items():
        page = page.replace("{{" + k + "}}", v)
    page = page.replace("{{CSS}}", css).replace("{{JS}}", js)
    left = re.findall(r"\{\{[A-Za-z_:]+", page)
    if left:
        print("unfilled placeholders:", left, file=sys.stderr)
        return 1
    # Structural defect-class guards (Gate 0, global English default & B2B truth contract)
    required_snippets = [
        '<html lang="en">',
        'data-lang="en"',
        'data-lang="nb"',
        "05:00–23:00",
        "AvtaleGiro",
        "Vipps",
        "4,900",
        "4 900",
        'href="#produkt"',
        'id="pilot-skjema"',
        'id="pilot-aff"',
        'id="roi-mva-unrec"',
        "mval.",
        'data-accent="#E3562D"',
        'data-accent="#6366F1"',
        "min-height:2.75rem",
        "font-size:1rem",
        'step="1"',
        "scroll-margin-top",
        "nordic-hero",
        "unmanned-door",
        "reception-shelf",
        'id="hero-unlock-btn"',
        'id="hero-logset-btn"',
        "data-equip-sim",
        'data-tour-sim="checkin"',
        'data-tour-sim="workout"',
        'href="#pilot"',
        'id="pilot"',
        "Private Pilot Preview",
    ]
    missing_guards = [s for s in required_snippets if s not in page]
    if missing_guards:
        print("defect-class guard failed, missing:", missing_guards, file=sys.stderr)
        return 1
    if "08-console-equipment" in page:
        print("defect-class guard failed: legacy 08-console-equipment checkbox screenshot forbidden", file=sys.stderr)
        return 1
    (DIST / "index.html").write_text(page, encoding="utf-8")
    (DIST / "favicon.svg").write_text(LOGO.replace(' aria-hidden="true"', ' xmlns="http://www.w3.org/2000/svg" width="64" height="64"'), encoding="utf-8")
    not_found_css = (
        "*,*::before,*::after{box-sizing:border-box}"
        "html,body{margin:0;background:#111214;color:#F5F2EB;"
        'font-family:"Inter",system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;'
        "-webkit-font-smoothing:antialiased}"
        "body{min-height:100vh;min-height:100svh;display:grid;place-items:center;padding:24px}"
        "main{width:100%;max-width:520px;background:#191B1F;border:1px solid rgba(245,242,235,.12);"
        "border-radius:18px;padding:36px 32px}"
        ".eyebrow{margin:0 0 12px;font-size:.75rem;font-weight:700;letter-spacing:.14em;"
        "text-transform:uppercase;color:#FF7B4D}"
        "h1{margin:0 0 12px;font-size:clamp(1.75rem,4vw,2.35rem);line-height:1.1;letter-spacing:-.03em}"
        "p{margin:0 0 24px;color:#B4B7C0;font-size:1rem;line-height:1.55}"
        "a{display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:0 20px;"
        "border-radius:999px;background:#C23F14;color:#FFFFFF;font-weight:600;font-size:.95rem;"
        "text-decoration:none}"
        "a:hover{background:#C24118}"
        "a:focus-visible{outline:2px solid #F5F2EB;outline-offset:3px}"
        ".meta{margin:20px 0 0;padding-top:16px;border-top:1px solid rgba(245,242,235,.1);"
        "font-size:.82rem;color:#8E929E}"
    )
    not_found_html = (
        '<!doctype html>\n<html lang="en">\n<head>\n'
        '<meta charset="utf-8">\n'
        '<meta name="viewport" content="width=device-width,initial-scale=1">\n'
        f"<title>Page not found — {html.escape(brand)}</title>\n"
        '<meta name="robots" content="noindex">\n'
        '<link rel="icon" href="/favicon.svg" type="image/svg+xml">\n'
        f"<style>{not_found_css}</style>\n"
        "</head>\n<body>\n<main>\n"
        f'<p class="eyebrow">{html.escape(brand)} · 404</p>\n'
        "<h1>This page isn&rsquo;t here.</h1>\n"
        "<p>The link may be outdated or mistyped. Head back to the overview to explore the door console, member app, and calculator.</p>\n"
        f'<a href="/">Back to {html.escape(brand)} &rarr;</a>\n'
        '<p class="meta">BLACKFORGE AS · org. no. 937 768 532</p>\n'
        "</main>\n</body>\n</html>\n"
    )
    (DIST / "404.html").write_text(not_found_html, encoding="utf-8")
    mark = Image.open(ASSETS / "brand" / "corefit-mark-1024.png").convert("RGBA")
    mark.resize((48, 48), Image.Resampling.LANCZOS).save(DIST / "favicon.png", optimize=True)
    mark.resize((180, 180), Image.Resampling.LANCZOS).save(DIST / "apple-touch-icon.png", optimize=True)
    mark.save(DIST / "favicon.ico", format="ICO", sizes=[(16, 16), (32, 32), (48, 48)])
    hero = Image.open(ASSETS / "photos" / "nordic-hero.jpg").convert("RGB")
    ImageOps.fit(
        hero,
        (1200, 630),
        method=Image.Resampling.LANCZOS,
        centering=(0.56, 0.56),
    ).save(DIST / "og.jpg", quality=84)
    # site_url, brand, is_pages_preview computed above from load_config()
    if is_pages_preview:
        surface_block = (
            f"## Deployment Status (Pre-Rebrand Staging Preview)\n"
            f"- This Cloudflare Pages preview hosts the Norway (`NO`) pilot showcase ahead of custom global Gym OS domain cutover (`BLACKFORGE AS` does not operate `corefit.no`).\n"
            f"- [Staging Showcase & ROI Simulator]({site_url}/): Interactive unmanned door simulator, white-label theme switcher, and ROI calculator.\n"
            f"- Member PWA & Operator Console URLs are provisioned per tenant on custom domains at pilot onboarding (staging preview hosts withheld from public production directory).\n"
            f"- [XML Sitemap]({site_url}/sitemap.xml): Public preview sitemap.\n\n"
        )
    else:
        surface_block = (
            f"## Live Public Surfaces\n"
            f"- [Public Showcase & ROI Calculator]({site_url}/): Interactive unmanned door simulator, white-label theme switcher, ROI calculator, and pilot request form.\n"
            f"- [Member App]({app_url}/): Free white-labeled member training and check-in PWA.\n"
            f"- [Operator Console]({console_url}/): Gym admin branding, unmanned door schedules, and member operations.\n"
            f"- [XML Sitemap]({site_url}/sitemap.xml): Public indexable sitemap.\n\n"
        )
    llms_txt = (
        f"# {brand} — Global Multi-Tenant B2B Gym Revenue OS & Unmanned Door Access\n\n"
        f"> English-first global multi-tenant operating system for independent gyms and boutique fitness studios, with Norway (`NO`) as the first localized `CountryPack`. Operated by BLACKFORGE AS (org.nr 937 768 532; VAT/MVA not yet registered below statutory threshold).\n"
        f"> The gym pays a predictable SaaS floor (4 900–9 900 NOK/mo in the Norway pack); members train free in a white-labeled app.\n\n"
        f"## Core Capabilities (Anti-Commodity Physical & Revenue Anchors)\n"
        f"- Unmanned physical door access (05:00–23:00): Unloc, Salto KS, Shelly, and HMAC webhook door unlocks with single-use 30s grants.\n"
        f"- Fastest-in-class member workout & nutrition ledger: 254 lifts, 253 illustrations, rack-aware dumbbell rounding, 10-minute Strong/Hevy/CSV member migration with dry-run preview & 1-click atomic undo, and localized nutrition tables.\n"
        f"- Embedded gym commerce: 70/30 supplement gross-profit share (proven 3rd-party SKUs + private-label path) and local recurring billing rails (Vipps / AvtaleGiro in Norway `CountryPack`).\n"
        f"- White-label multi-tenant branding synced live from the Operator Console into the member PWA.\n\n"
        f"{surface_block}"
        f"## Norsk Bokmål (Kort oversikt — Norway CountryPack)\n"
        f"- Norsk senterkonsoll og gratis medlemsapp for uavhengige treningssentre: 4 900–9 900 kr/mnd (0 % MVA — BLACKFORGE AS er ikke MVA-registrert), 0 kr for medlemmer.\n"
        f"- Ubemannet inngang 05:00–23:00 (Unloc / Salto KS / Shelly), 10-minutters medlemsimport med 1-klikks angring, Vipps / AvtaleGiro og 70/30-margin på kosttilskudd i egen app.\n"
    )
    (DIST / "llms.txt").write_text(llms_txt, encoding="utf-8")
    guard_errors = check_dist_guards(DIST, is_pages_preview=is_pages_preview, inline_js=js)
    if guard_errors:
        for err in guard_errors:
            print(f"defect-class guard failed: {err}", file=sys.stderr)
        return 1
    sitemap_xml = (
        '<?xml version="1.0" encoding="UTF-8"?>\n'
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
        f"  <url><loc>{site_url}/</loc><priority>1.0</priority></url>\n"
        f"  <url><loc>{site_url}/llms.txt</loc><priority>0.8</priority></url>\n"
        '</urlset>\n'
    )
    (DIST / "sitemap.xml").write_text(sitemap_xml, encoding="utf-8")
    (DIST / "robots.txt").write_text(
        f"User-agent: *\nAllow: /\nAllow: /llms.txt\nSitemap: {site_url}/sitemap.xml\n",
        encoding="utf-8",
    )
    csp = ("default-src 'none'; img-src 'self'; font-src 'self'; connect-src 'self'; "
           f"style-src {csp_hash(css)} {csp_hash(not_found_css)}; script-src {csp_hash(js)}; "
           "base-uri 'none'; form-action 'none'; frame-ancestors 'none'; upgrade-insecure-requests")
    (DIST / "_headers").write_text(
        "/*\n"
        f"  Content-Security-Policy: {csp}\n"
        "  X-Frame-Options: DENY\n"
        "  X-Content-Type-Options: nosniff\n"
        "  Referrer-Policy: strict-origin-when-cross-origin\n"
        "  Permissions-Policy: camera=(), microphone=(), geolocation=(), interest-cohort=()\n"
        "  Cross-Origin-Opener-Policy: same-origin\n"
        "  Strict-Transport-Security: max-age=31536000\n"
        "/img/*\n  Cache-Control: public, max-age=31536000, immutable\n"
        "/fonts/*\n  Cache-Control: public, max-age=31536000, immutable\n"
        "/llms.txt\n  Content-Type: text/plain; charset=utf-8\n  Cache-Control: public, max-age=3600\n"
        "/sitemap.xml\n  Content-Type: application/xml; charset=utf-8\n  Cache-Control: public, max-age=3600\n",
        encoding="utf-8")
    total = sum(p.stat().st_size for p in DIST.rglob("*") if p.is_file())
    print(f"built {DIST} ({total // 1024} KB total, index.html {len(page.encode()) // 1024} KB)")
    if MISSING:
        print("missing screens:", ", ".join(MISSING), file=sys.stderr)
    return 0


if __name__ == "__main__":
    sys.exit(main())
