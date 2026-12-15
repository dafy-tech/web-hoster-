# WebHoster.co.id

Website company profile, paket harga, dan katalog portofolio **WebHoster.co.id** (static-first, SEO-ready, mobile-friendly, Light/Dark Mode, Cobalt Blue 3D Glow theme).

## Struktur Proyek
- `2026-11-03/` — Root publik siap deploy (halaman statis cepat `/`, `/harga/`, `/portofolio/`, `/tentang/`, `/kontak/`, serta rute admin & live preview).
- `2026-11-03/data/site-config.json` — Satu file data pusat untuk mengubah promo, kontak WhatsApp, harga simulasi, katalog portofolio, serta mode data (`hybrid` atau `static`).
- `2026-11-03/enhancements/` — Progressive enhancement suite (`wh-boot.js`, `wh-features.js`, `wh-features.css` beserta versi ter-minify & split).
- `vercel.json` — Konfigurasi deploy produksi Vercel (Edge CDN, clean URLs, security & caching headers).
- `update-site.py` — Script 1-perintah untuk validasi `site-config.json`, minify/split CSS & JS, sinkronisasi SSR HTML statis, dan refresh `sitemap.xml`.
- `serve-nocache.py` — Server preview lokal cepat (HTTP/1.1 + Gzip + Smart Cache).

## Cara Menjalankan Lokal
```powershell
python serve-nocache.py
```
Buka `http://localhost:8000`.

## Cara Update Konten Cepat
1. Edit `2026-11-03/data/site-config.json`.
2. Jalankan:
   ```powershell
   python update-site.py
   ```
3. Commit & push ke GitHub — Vercel akan otomatis melakukan redeploy.
