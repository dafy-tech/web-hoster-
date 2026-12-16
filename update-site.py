"""Fast-coding build & validation helper for WebHoster.co.id (2026-11-03).

Run `python update-site.py` whenever you edit:
  - 2026-11-03/data/site-config.json  (promo, WA, pricing, portfolio catalog)
  - 2026-11-03/enhancements/wh-features.css
  - 2026-11-03/enhancements/wh-features.js

What it does:
  1. Validates data/site-config.json (JSON syntax, required keys, zero forbidden terms).
  2. Minifies wh-features.css -> wh-features.min.css (preserving calc() spacing & strings).
  3. Minifies wh-features.js  -> wh-features.min.js  (comment/whitespace strip, syntax-checked with `node --check`).
  4. Refreshes <lastmod> timestamps in 2026-11-03/sitemap.xml.
"""
from __future__ import annotations

import datetime
import html as html_lib
import json
import pathlib
import re
import subprocess
import sys
import urllib.parse

ROOT = pathlib.Path(__file__).resolve().parent / "2026-11-03"
CONFIG_PATH = ROOT / "data" / "site-config.json"
CSS_SRC = ROOT / "enhancements" / "wh-features.css"
CSS_MIN = ROOT / "enhancements" / "wh-features.min.css"
CSS_CORE_MIN = ROOT / "enhancements" / "wh-core.min.css"
CSS_DEF_MIN = ROOT / "enhancements" / "wh-deferred.min.css"
JS_SRC = ROOT / "enhancements" / "wh-features.js"
JS_MIN = ROOT / "enhancements" / "wh-features.min.js"
BOOT_SRC = ROOT / "enhancements" / "wh-boot.js"
BOOT_MIN = ROOT / "enhancements" / "wh-boot.min.js"
SITEMAP_PATH = ROOT / "sitemap.xml"


def validate_config() -> dict:
    raw = CONFIG_PATH.read_text(encoding="utf-8")
    data = json.loads(raw)
    for req in ("dataMode", "brand", "promo", "pricing", "portfolioCatalog"):
        if req not in data:
            raise ValueError(f"Missing required key '{req}' in {CONFIG_PATH}")
    if data["dataMode"] not in ("hybrid", "static"):
        raise ValueError("dataMode must be 'hybrid' or 'static'")
    if re.search(r"wordpress", raw, re.I):
        raise ValueError("Found forbidden 'WordPress' term in site-config.json")
    return data


def minify_css(css: str) -> str:
    # Preserve quoted strings, strip /* ... */ comments safely
    out: list[str] = []
    i, n = 0, len(css)
    while i < n:
        c = css[i]
        if c in ('"', "'"):
            q = c
            j = i + 1
            while j < n:
                if css[j] == "\\":
                    j += 2
                    continue
                if css[j] == q:
                    j += 1
                    break
                j += 1
            out.append(css[i:j])
            i = j
        elif c == "/" and i + 1 < n and css[i + 1] == "*":
            end = css.find("*/", i + 2)
            i = n if end == -1 else end + 2
        else:
            out.append(c)
            i += 1
    s = "".join(out)
    # Collapse whitespace outside strings & url(...) without EVER breaking descendant pseudo-selectors or calc()
    parts = re.split(r'("(?:\\.|[^"\\])*"|\'(?:\\.|[^\'\\])*\'|url\([^)]*\))', s)
    cleaned = []
    for idx, part in enumerate(parts):
        if idx % 2 == 1:
            cleaned.append(part)
            continue
        p = re.sub(r"\s+", " ", part)
        # Never strip space BEFORE ':' (breaks 'html[data-theme="light"] :is(...)') or around '+'/'-' (breaks calc())
        p = re.sub(r"\s*([{};,])\s*", r"\1", p)
        p = re.sub(r":\s+", ":", p)
        p = p.replace(";}", "}")
        # Only add space before '(' for @media combinators, NEVER after ':not(' or ':is('!
        p = re.sub(r"(?<![:\-])\b(and|or|not|only)\(", r"\1 (", p)
        cleaned.append(p)
    result = "".join(cleaned).strip()
    if ":not (" in result or ":is (" in result or ":where (" in result or ":has (" in result:
        raise ValueError("CSS minifier accidentally corrupted a functional pseudo-class!")
    return result


def minify_js_safe(js: str) -> str:
    """Line-safe JS comment & indent stripper (never breaks ASI, regexes, or strings)."""
    out_lines: list[str] = []
    in_block = False
    for raw_line in js.splitlines():
        line = raw_line
        res: list[str] = []
        i, n = 0, len(line)
        in_str: str | None = None
        while i < n:
            if in_block:
                end = line.find("*/", i)
                if end == -1:
                    i = n
                    break
                in_block = False
                i = end + 2
                continue
            c = line[i]
            if in_str:
                res.append(c)
                if c == "\\" and i + 1 < n:
                    res.append(line[i + 1])
                    i += 2
                    continue
                if c == in_str:
                    in_str = None
                i += 1
                continue
            if c in ('"', "'", "`"):
                in_str = c
                res.append(c)
                i += 1
                continue
            if c == "/" and i + 1 < n and line[i + 1] == "*":
                in_block = True
                i += 2
                continue
            if c == "/" and i + 1 < n and line[i + 1] == "/":
                # Check if inside a regex literal like /https?:\/\//
                prev_non_ws = "".join(res).rstrip()
                if prev_non_ws.endswith(":") or prev_non_ws.endswith("\\"):
                    res.append(c)
                    i += 1
                    continue
                # Strip single-line comment only if no unclosed regex before it on this line
                # Simple heuristic: strip full-line comments and trailing comments after ; { } ) ,
                if not prev_non_ws or prev_non_ws[-1] in (";", "{", "}", ")", ","):
                    break
            res.append(c)
            i += 1
        stripped = "".join(res).strip()
        if stripped:
            out_lines.append(stripped)
    return "\n".join(out_lines) + "\n"


def refresh_sitemap() -> None:
    if not SITEMAP_PATH.exists():
        return
    today = datetime.date.today().isoformat()
    s = SITEMAP_PATH.read_text(encoding="utf-8")
    updated = re.sub(r"<lastmod>[^<]+</lastmod>", f"<lastmod>{today}</lastmod>", s)
    SITEMAP_PATH.write_text(updated, encoding="utf-8")


_ICO_ARROW = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>'
_ICO_CLOSE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg>'
_ICO_SEARCH = '<svg class="wh-search-ico" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="8"></circle><path d="m21 21-4.3-4.3"></path></svg>'
_ICO_LAYERS = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"></path><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"></path><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"></path></svg>'
_ICO_GRID = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect width="7" height="7" x="3" y="3" rx="1"></rect><rect width="7" height="7" x="14" y="3" rx="1"></rect><rect width="7" height="7" x="14" y="14" rx="1"></rect><rect width="7" height="7" x="3" y="14" rx="1"></rect></svg>'
_ICO_LOCK = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>'
_ICO_HEART = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"></path></svg>'
_ICO_CHECK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg>'
_ICO_EYE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"></path><circle cx="12" cy="12" r="3"></circle></svg>'
_CAT_ICONS = {
    "car": '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"></path><circle cx="7" cy="17" r="2"></circle><path d="M9 17h6"></path><circle cx="17" cy="17" r="2"></circle></svg>',
    "building": '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"></path><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"></path><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"></path><path d="M10 6h4"></path><path d="M10 10h4"></path><path d="M10 14h4"></path><path d="M10 18h4"></path></svg>',
    "bag": '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"></path><path d="M3 6h18"></path><path d="M16 10a4 4 0 0 1-8 0"></path></svg>',
    "compass": '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"></polygon></svg>',
    "utensils": '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"></path><path d="M7 2v20"></path><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"></path></svg>',
    "heartPulse": '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"></path><path d="M3.22 12H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27"></path></svg>',
    "layers": _ICO_LAYERS,
}
_CAT_META = {
    "Otomotif": ("car", "Website dealer mobil, showroom, sales otomotif, dan kendaraan listrik siap pakai."),
    "Company Profile": ("building", "Website korporat profesional untuk PT, CV, kontraktor, dan jasa konsultan."),
    "Toko Online": ("bag", "Katalog produk e-commerce modern dengan sistem checkout cepat via WhatsApp."),
    "Travel & Tour": ("compass", "Paket wisata, rental kendaraan, dan booking perjalanan instan."),
    "F&B / Resto": ("utensils", "Menu digital QR, profil kafe, roastery, dan reservasi restoran modern."),
    "Kesehatan": ("heartPulse", "Website klinik, rumah sakit, jadwal dokter, dan layanan kesehatan keluarga."),
    "Landing Page": ("layers", "Halaman penawaran berkonversi tinggi siap pakai untuk iklan Google & Meta Ads."),
}


def sync_ssr_static_pages(cfg: dict) -> None:
    """Keep SSR pre-rendered Promo & /portofolio/ catalog in sync with data/site-config.json."""
    promo = cfg.get("promo", {})
    badge = html_lib.escape(str(promo.get("badge") or "PROMO"))
    hero_txt = html_lib.escape(str(promo.get("heroText") or "Gratis Domain (.com / .my.id) + Hosting SSD"))
    inner_txt = html_lib.escape(str(promo.get("innerText") or "Gratis Domain (.com / .my.id) + Hosting SSD — Siap Online"))
    cta_lbl = html_lib.escape(str(promo.get("ctaLabel") or "Lihat Paket"))
    cta_href = html_lib.escape(str(promo.get("ctaHref") or "/harga/"))
    harga_tag = html_lib.escape(str(promo.get("hargaTag") or "Termasuk Semua Paket"))

    # 1. Sync Promo copy on Home & Inner Pages
    home_p = ROOT / "index.html"
    if home_p.exists():
        s = home_p.read_text(encoding="utf-8")
        if 'data-wh-injected="promo-hero"' in s:
            new_pill = (
                f'<a href="{cta_href}" class="wh-promo-hero" data-wh-injected="promo-hero">'
                f'<span class="wh-promo-badge"><i class="wh-promo-dot" aria-hidden="true"></i>{badge}</span>'
                f'<span class="wh-promo-copy">{hero_txt}</span>'
                f'<span class="wh-promo-cta">{cta_lbl} {_ICO_ARROW}</span></a>'
            ) if promo.get("enabled", True) is not False else ""
            s = re.sub(r'<a [^>]*data-wh-injected="promo-hero"[^>]*>.*?</a>', lambda _: new_pill, s, count=1, flags=re.S)
            home_p.write_text(s, encoding="utf-8")

    for rel, mode in [("harga/index.html", "harga"), ("portofolio/index.html", "inner"), ("tentang/index.html", "inner"), ("kontak/index.html", "inner")]:
        p = ROOT / rel
        if not p.exists():
            continue
        s = p.read_text(encoding="utf-8")
        if 'data-wh-injected="promo-capsule"' in s:
            right_el = f'<span class="wh-promo-tag-ok">{harga_tag}</span>' if mode == "harga" else f'<a class="wh-promo-cta-link" href="{cta_href}">{cta_lbl} {_ICO_ARROW}</a>'
            new_cap = (
                f'<div class="wh-promo-bar-wrap" data-wh-injected="promo-capsule" data-wh-promo-mode="{mode}">'
                '<div class="wh-promo-capsule">'
                f'<span class="wh-promo-badge"><i class="wh-promo-dot" aria-hidden="true"></i>{badge}</span>'
                f'<span class="wh-promo-copy">{inner_txt}</span>'
                f'{right_el}'
                f'<button type="button" class="wh-promo-close" aria-label="Tutup promo">{_ICO_CLOSE}</button>'
                '</div></div>'
            ) if promo.get("enabled", True) is not False else ""
            s = re.sub(
                r'<div class="wh-promo-bar-wrap" data-wh-injected="promo-capsule"[^>]*><div class="wh-promo-capsule">.*?</div></div>',
                lambda _: new_cap,
                s,
                count=1,
                flags=re.S,
            )
            p.write_text(s, encoding="utf-8")

    # 2. Sync SSR /portofolio/ catalog HTML from portfolioCatalog
    port_p = ROOT / "portofolio" / "index.html"
    items = cfg.get("portfolioCatalog", [])
    if port_p.exists() and items:
        s = port_p.read_text(encoding="utf-8")
        if 'data-wh-injected="portfolio-hub"' in s:
            groups: dict[str, list[dict]] = {}
            for it in items:
                groups.setdefault(str(it.get("category") or "Company Profile").strip(), []).append(it)
            ordered_cats = sorted(groups.keys(), key=lambda c: (-len(groups[c]), c))
            wa_phone = re.sub(r"\D", "", str(cfg.get("brand", {}).get("whatsappPhone") or "6281391123841")) or "6281391123841"
            upcoming = [u for u in cfg.get("upcomingCategories", []) if str(u.get("name") or "").strip() and str(u.get("name")).strip() not in groups]
            tabs = [
                f'<button type="button" class="wh-port-tab" data-port-cat="all" aria-pressed="true">'
                f'{_ICO_LAYERS}<span>Semua Jenis</span><span class="wh-port-tab-count">{len(items)}</span></button>'
            ]
            for c in ordered_cats:
                ik = _CAT_META.get(c, ("layers", ""))[0]
                tabs.append(
                    f'<button type="button" class="wh-port-tab" data-port-cat="{html_lib.escape(c)}" aria-pressed="false">'
                    f'{_CAT_ICONS.get(ik, _ICO_LAYERS)}<span>{html_lib.escape(c)}</span>'
                    f'<span class="wh-port-tab-count">{len(groups[c])}</span></button>'
                )
            for u in upcoming:
                unm = str(u.get("name") or "").strip()
                uik = str(u.get("icon") or _CAT_META.get(unm, ("layers", ""))[0])
                ust = str(u.get("status") or "On Progress")
                tabs.append(
                    f'<button type="button" class="wh-port-tab wh-port-tab-soon" data-port-cat="{html_lib.escape(unm)}" aria-pressed="false">'
                    f'{_CAT_ICONS.get(uik, _ICO_LAYERS)}<span>{html_lib.escape(unm)}</span>'
                    f'<span class="wh-port-tab-status">{html_lib.escape(ust)}</span></button>'
                )
            grps = []
            for c in ordered_cats:
                ik, sub = _CAT_META.get(c, ("layers", f"Koleksi desain website siap pakai untuk kategori {c}."))
                slug_c = re.sub(r"^-|-$", "", re.sub(r"[^a-z0-9]+", "-", c.lower()))
                cards = []
                for it in groups[c]:
                    nm = str(it.get("name") or "")
                    slug_n = re.sub(r"^-|-$", "", re.sub(r"[^a-z0-9]+", "-", nm.lower()))
                    iid = html_lib.escape(str(it.get("id") or slug_n))
                    ne, ce = html_lib.escape(nm), html_lib.escape(c)
                    bd = html_lib.escape(str(it.get("badge") or ""))
                    ds = html_lib.escape(str(it.get("description") or ""))
                    cm = html_lib.escape(str(it.get("cms") or "Visual Builder"))
                    du = str(it.get("demoUrl") or "")
                    hl = html_lib.escape(re.sub(r"^https?://", "", du, flags=re.I) or ("demo.jasapembuatanwebsitesalesmobil.co.id/" + slug_n))
                    iu = html_lib.escape(str(it.get("imageUrl") or ""))
                    ft = "".join(f'<li>{_ICO_CHECK}<span>{html_lib.escape(str(x))}</span></li>' for x in list(it.get("features") or [])[:3])
                    pu = (
                        "/templates/preview/?url=" + urllib.parse.quote(du, safe="")
                        + "&title=" + urllib.parse.quote(nm, safe="")
                        + "&category=" + urllib.parse.quote(c, safe="")
                    ) if du else "/portofolio/"
                    ou = "/harga/?template=" + urllib.parse.quote(nm, safe="") + "#paket-harga"
                    btr = f'<span class="wh-port-badge-tr" aria-hidden="true">{bd}</span>' if bd else ""
                    img = f'<img src="{iu}" alt="{ne}" width="640" height="400" loading="lazy" decoding="async" fetchpriority="low"/>' if iu else ""
                    cards.append(
                        f'<article class="wh-port-card" data-item-id="{iid}" data-cat="{ce}">'
                        '<div class="wh-port-chrome"><div class="wh-port-dots" aria-hidden="true"><i style="background:#EF4444;opacity:.75"></i><i style="background:#F59E0B;opacity:.75"></i><i style="background:#10B981;opacity:.75"></i></div>'
                        f'<div class="wh-port-url-pill">{_ICO_LOCK}<span>{hl}</span></div><span class="wh-port-cat-mini">{ce}</span></div>'
                        f'<div class="wh-port-media">{img}<span class="wh-port-badge-tl" aria-hidden="true">{ce}</span>{btr}'
                        f'<button type="button" class="wh-fav-btn wh-fav-bottom" data-wh-injected="fav-btn" data-fav-key="{html_lib.escape(nm.lower())}" aria-label="Simpan ke Favorit" aria-pressed="false">{_ICO_HEART}</button></div>'
                        f'<div class="wh-port-body"><div class="wh-port-meta-row"><span class="wh-port-cms">{cm}</span><span class="wh-port-tag">Siap Online</span></div>'
                        f'<h3 class="wh-port-title">{ne}</h3><p class="wh-port-desc">{ds}</p><ul class="wh-port-feats">{ft}</ul>'
                        '<div class="wh-port-foot"><div class="wh-port-foot-row">'
                        f'<button type="button" class="wh-port-btn-sec" data-spec-open="1">{_ICO_LAYERS}<span>Detail &amp; Fitur</span></button>'
                        f'<a href="{html_lib.escape(pu)}" target="_blank" rel="noopener noreferrer" class="wh-port-btn-sec">{_ICO_EYE}<span>Live Demo</span></a></div>'
                        f'<a href="{html_lib.escape(ou)}" class="wh-port-btn-cta"><span>Pesan Paket Desain Ini</span>{_ICO_ARROW}</a></div></div></article>'
                    )
                focus_btn = (
                    f'<button type="button" class="wh-port-group-action" data-focus-cat="{html_lib.escape(c)}">Fokus kategori ini →</button>'
                    if len(ordered_cats) > 1 else ""
                )
                grps.append(
                    f'<div class="wh-port-group" data-port-group="{slug_c}"><div class="wh-port-group-head"><div class="wh-port-group-left">'
                    f'<div class="wh-port-group-ico">{_CAT_ICONS.get(ik, _ICO_LAYERS)}</div>'
                    f'<div><h2 class="wh-port-group-title">{html_lib.escape(c)}</h2><p class="wh-port-group-sub">{html_lib.escape(sub)}</p></div></div>'
                    f'<div class="wh-port-group-right"><span class="wh-port-group-pill">{len(groups[c])} Desain</span>'
                    f'{focus_btn}</div></div>'
                    f'<div class="wh-port-grid">{"".join(cards)}</div></div>'
                )
            if upcoming:
                up_cards = []
                for u in upcoming:
                    unm = str(u.get("name") or "").strip()
                    uik = str(u.get("icon") or _CAT_META.get(unm, ("layers", ""))[0])
                    ust = str(u.get("status") or "On Progress")
                    uds = str(u.get("description") or "")
                    uwa = "https://wa.me/" + wa_phone + "?text=" + urllib.parse.quote(
                        f"Halo WebHoster.co.id, saya tertarik dengan pembuatan website kategori {unm} (yang sedang On Progress). Mohon informasi pembuatan custom atau jadwal rilis desainnya.",
                        safe="",
                    )
                    up_cards.append(
                        f'<article class="wh-upcoming-card" data-upcoming-cat="{html_lib.escape(unm)}">'
                        f'<div class="wh-upcoming-top"><div class="wh-upcoming-ico">{_CAT_ICONS.get(uik, _ICO_LAYERS)}</div>'
                        f'<span class="wh-upcoming-badge"><i class="wh-upcoming-dot" aria-hidden="true"></i><span>{html_lib.escape(ust)}</span></span></div>'
                        f'<div><h3 class="wh-upcoming-title">{html_lib.escape(unm)}</h3><p class="wh-upcoming-desc">{html_lib.escape(uds)}</p></div>'
                        f'<div class="wh-upcoming-foot"><span class="wh-upcoming-note">Dalam pengembangan</span>'
                        f'<a href="{html_lib.escape(uwa)}" target="_blank" rel="noopener noreferrer" class="wh-upcoming-cta"><span>Konsultasi Custom</span>{_ICO_ARROW}</a></div>'
                        '</article>'
                    )
                grps.append(
                    '<div class="wh-port-group wh-upcoming-group" data-port-group="upcoming-on-progress">'
                    '<div class="wh-port-group-head"><div class="wh-port-group-left">'
                    f'<div class="wh-port-group-ico">{_ICO_LAYERS}</div>'
                    '<div><h2 class="wh-port-group-title">Kategori Lainnya</h2>'
                    '<p class="wh-port-group-sub">Katalog desain siap pakai untuk bidang usaha berikut sedang dalam tahap pengembangan. Tetap melayani pembuatan custom sesuai kebutuhan Anda.</p></div></div>'
                    f'<div class="wh-port-group-right"><span class="wh-upcoming-pill-head"><i class="wh-upcoming-dot" aria-hidden="true"></i>{len(upcoming)} Kategori On Progress</span></div></div>'
                    f'<div class="wh-upcoming-grid">{"".join(up_cards)}</div></div>'
                )
            if upcoming:
                summary_html = f'Menampilkan <strong>{len(items)} Desain Siap Pakai</strong> • <strong>{len(upcoming)} Kategori On Progress</strong>'
            elif len(ordered_cats) == 1:
                summary_html = f'Menampilkan <strong>{len(items)} Desain</strong> • Kategori <strong>{html_lib.escape(ordered_cats[0])}</strong>'
            else:
                summary_html = f'Menampilkan <strong>{len(items)} Desain</strong> dalam <strong>{len(ordered_cats)} Kategori</strong>'
            tabs_html = (
                f'<div id="wh-port-tabs" class="wh-port-tabs" role="group" aria-label="Filter Jenis Portofolio">{"".join(tabs)}</div>'
                if (len(ordered_cats) + len(upcoming)) > 1
                else '<div id="wh-port-tabs" class="wh-port-tabs" role="group" aria-label="Filter Jenis Portofolio" style="display:none"></div>'
            )
            ssr_hub = (
                '<section class="wh-port-root" data-wh-injected="portfolio-hub" data-wh-ssr="1"><div class="wh-port-inner">'
                '<div class="wh-port-toolbar"><div class="wh-port-bar-top"><div class="wh-port-search-wrap">'
                f'{_ICO_SEARCH}<input id="wh-port-search" type="search" class="wh-port-search" aria-label="Cari nama desain, jenis usaha, atau fitur" placeholder="Cari nama desain, jenis usaha, atau fitur..." autocomplete="off"/>'
                f'<button id="wh-port-search-clear" type="button" class="wh-port-search-clear" aria-label="Hapus pencarian" style="display:none">{_ICO_CLOSE}</button></div>'
                f'<div class="wh-port-bar-meta"><span id="wh-port-summary" class="wh-port-summary">{summary_html}</span>'
                f'<div class="wh-port-view-toggle" role="group" aria-label="Mode Tampilan"><button type="button" class="wh-port-view-btn" data-view="grouped" aria-pressed="true">{_ICO_LAYERS}<span>Dikelompokkan</span></button>'
                f'<button type="button" class="wh-port-view-btn" data-view="grid" aria-pressed="false">{_ICO_GRID}<span>Semua Grid</span></button></div></div></div>'
                f'{tabs_html}</div>'
                f'<div id="wh-port-results"><div class="wh-port-groups">{"".join(grps)}</div></div></div></section>'
            )
            s = re.sub(r'<section class="wh-port-root" data-wh-injected="portfolio-hub"[^>]*>.*?</section>', lambda _: ssr_hub, s, count=1, flags=re.S)
            # Also sync CollectionPage ItemList JSON-LD inside /portofolio/index.html
            ld_m = re.search(r'(<script type="application/ld\+json" data-wh-seo="1">)(.*?)(</script>)', s, flags=re.S)
            if ld_m:
                try:
                    ld_obj = json.loads(ld_m.group(2))
                    for node in ld_obj.get("@graph", []):
                        if node.get("@type") == "CollectionPage" and isinstance(node.get("mainEntity"), dict):
                            node["mainEntity"]["numberOfItems"] = len(items)
                            node["mainEntity"]["itemListElement"] = [
                                {
                                    "@type": "ListItem",
                                    "position": idx + 1,
                                    "name": str(it.get("name") or ""),
                                    "url": str(it.get("demoUrl") or ("https://webhoster.co.id/portofolio/?item=" + urllib.parse.quote(str(it.get("name") or ""), safe=""))),
                                    "description": str(it.get("description") or ""),
                                }
                                for idx, it in enumerate(items)
                            ]
                    new_ld = ld_m.group(1) + json.dumps(ld_obj, ensure_ascii=False, separators=(",", ":")) + ld_m.group(3)
                    s = s[:ld_m.start()] + new_ld + s[ld_m.end():]
                except Exception:
                    pass
            port_p.write_text(s, encoding="utf-8")

    # 3. Also sync SSR Homepage #portofolio cards (top 6 visible in initial HTML for lean DOM/LCP; full 26 hydrated on scroll/click)
    if home_p.exists() and items:
        hs = home_p.read_text(encoding="utf-8")
        hcards = []
        for idx, it in enumerate(items[:6]):
            nm = str(it.get("name") or "")
            cat = str(it.get("category") or "Company Profile")
            bd = str(it.get("badge") or "")
            ds = str(it.get("description") or "")
            iu = str(it.get("imageUrl") or "")
            dest = "/portofolio/?item=" + urllib.parse.quote(nm, safe="")
            ih = f'<img src="{html_lib.escape(iu)}" alt="{html_lib.escape(nm)}" width="640" height="400" loading="lazy" decoding="async" fetchpriority="low" class="w-full h-full object-cover object-top"/>' if iu else ""
            bt = f'<span class="absolute top-3 right-3 z-10 px-2.5 py-1 rounded-full text-[10px] font-bold bg-[#00E599] text-[#090C10]">{html_lib.escape(bd)}</span>' if bd else ""
            hcards.append(
                f'<a href="{html_lib.escape(dest)}" data-wh-route="portfolio-item" data-wh-lp-cat="{html_lib.escape(cat)}" class="group relative flex flex-col rounded-3xl overflow-hidden border border-[#1B2433] bg-[#0F141C] transition-all duration-300">'
                f'<div class="relative aspect-[16/10] w-full overflow-hidden bg-[#121824]">{ih}'
                f'<span class="absolute top-3 left-3 z-10 px-3 py-1 rounded-full text-[11px] font-bold bg-[#090C10]/85 text-[#00E599] border border-[#00E599]/30">{html_lib.escape(cat)}</span>{bt}</div>'
                f'<div class="p-5 flex-1 flex flex-col"><h3 class="text-lg font-extrabold text-white mb-2">{html_lib.escape(nm)}</h3>'
                f'<p class="text-sm text-slate-400 line-clamp-2 mb-4 flex-1">{html_lib.escape(ds)}</p>'
                '<div class="pt-3 border-t border-[#1B2433] flex items-center justify-between text-xs font-bold text-[#00E599]"><span>Lihat Detail Desain</span><span aria-hidden="true">↗</span></div></div></a>'
            )
        home_grid = f'<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" data-wh-static-sig="ssr6">{"".join(hcards)}</div>'
        hs_new = re.sub(
            r'(<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" data-wh-static-sig="[^"]*">).*?(</div></div></section>)',
            lambda m: home_grid + "</div></section>",
            hs,
            count=1,
            flags=re.S,
        )
        if hs_new != hs:
            home_p.write_text(hs_new, encoding="utf-8")


def split_core_and_deferred_css(css_raw: str) -> tuple[str, str]:
    """Split wh-features.css into render-critical core CSS and non-blocking modal/drawer/hover CSS."""
    # Exact section headings that are 100% hidden/modal/drawer/desktop-hover on initial mobile paint
    deferred_markers = (
        "VIEW TRANSITION API",
        "EYE-CATCHING INTERACTIVE MOTION",
        "SHARED OVERLAYS: MODAL",
        "Rich Detail Spec Modal",
        "4. Smart Wizard Modal",
        "Interactive Desktop / Tablet / Mobile Device Preview",
        "Built-in crisp miniature mobile layout preview",
        "Native Zero-React Mobile Navigation Drawer",
    )
    lines = css_raw.splitlines(keepends=True)
    # Partition by major section headers /* === ... === */ or specific modal subsection comments
    blocks: list[tuple[str, list[str]]] = []
    cur_header = "HEADER"
    cur_lines: list[str] = []
    i = 0
    while i < len(lines):
        ln = lines[i]
        stripped = ln.strip()
        is_banner = stripped.startswith("/* ===") and i + 1 < len(lines)
        is_sub = any(stripped.startswith("/* " + m) for m in (
            "Rich Detail Spec Modal",
            "4. Smart Wizard Modal",
            "Interactive Desktop / Tablet / Mobile Device Preview",
            "Built-in crisp miniature mobile layout preview",
            "Native Zero-React Mobile Navigation Drawer",
            "Mobile-Only Translucent Bottom Quick Dock",
        ))
        if is_banner or is_sub:
            if cur_lines:
                blocks.append((cur_header, cur_lines))
            cur_header = lines[i + 1].strip() if is_banner else stripped
            cur_lines = [ln]
        else:
            cur_lines.append(ln)
        i += 1
    if cur_lines:
        blocks.append((cur_header, cur_lines))

    core_parts: list[str] = []
    def_parts: list[str] = []
    for hdr, blines in blocks:
        if any(m in hdr for m in deferred_markers):
            def_parts.extend(blines)
        else:
            core_parts.extend(blines)
    return "".join(core_parts), "".join(def_parts)


def main() -> int:
    cfg = validate_config()
    print(f"[OK] site-config.json valid (mode={cfg['dataMode']}, items={len(cfg['portfolioCatalog'])}, plans={len(cfg['pricing'])})")

    css_raw = CSS_SRC.read_text(encoding="utf-8")
    css_out = minify_css(css_raw)
    CSS_MIN.write_text(css_out, encoding="utf-8")
    css_pct = (1 - len(css_out) / max(1, len(css_raw))) * 100
    print(f"[OK] CSS minified: {len(css_raw)/1024:.1f} KB -> {len(css_out)/1024:.1f} KB (-{css_pct:.1f}%)")

    core_raw, def_raw = split_core_and_deferred_css(css_raw)
    core_min = minify_css(core_raw)
    def_min = minify_css(def_raw)
    CSS_CORE_MIN.write_text(core_min, encoding="utf-8")
    CSS_DEF_MIN.write_text(def_min, encoding="utf-8")
    print(f"[OK] CSS split: wh-core.min.css={len(core_min)/1024:.1f} KB + wh-deferred.min.css={len(def_min)/1024:.1f} KB")

    js_raw = JS_SRC.read_text(encoding="utf-8")
    js_out = minify_js_safe(js_raw)
    JS_MIN.write_text(js_out, encoding="utf-8")
    chk = subprocess.run(["node", "--check", str(JS_MIN)], capture_output=True, text=True)
    if chk.returncode != 0:
        print("[ERROR] Minified JS failed node --check:\n", chk.stderr)
        return 1
    js_pct = (1 - len(js_out) / max(1, len(js_raw))) * 100
    print(f"[OK] JS minified & verified: {len(js_raw)/1024:.1f} KB -> {len(js_out)/1024:.1f} KB (-{js_pct:.1f}%)")

    if BOOT_SRC.exists():
        boot_raw = BOOT_SRC.read_text(encoding="utf-8")
        boot_out = minify_js_safe(boot_raw)
        BOOT_MIN.write_text(boot_out, encoding="utf-8")
        chk_b = subprocess.run(["node", "--check", str(BOOT_MIN)], capture_output=True, text=True)
        if chk_b.returncode != 0:
            print("[ERROR] Minified wh-boot.min.js failed node --check:\n", chk_b.stderr)
            return 1
        print(f"[OK] Boot JS minified & verified: {len(boot_raw)/1024:.1f} KB -> {len(boot_out)/1024:.1f} KB")

    sync_ssr_static_pages(cfg)
    print("[OK] SSR static promo & /portofolio/ catalog synced from site-config.json")

    refresh_sitemap()
    print("[OK] sitemap.xml lastmod refreshed")
    return 0


if __name__ == "__main__":
    sys.exit(main())
