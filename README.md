# web-pribadi

Personal portfolio of **Fathurrahman Firdaus** — Computer Engineering student at
Politeknik Elektronika Negeri Surabaya (PENS).

Static site: plain HTML, CSS and a small amount of vanilla JS. No build step, no
dependencies, no framework.

**Live:** https://fathur8790-thur.github.io/web-pribadi/

## Struktur

```
index.html    halaman
style.css     seluruh styling (token di :root)
main.js       menu mobile, reveal animasi, active nav (opsional / progressive)
favicon.svg   ikon tab
DESIGN.md     token warna, tipografi, komponen, kontrak motion
assets/       gambar opsional (saat ini tidak dipakai halaman)
```

## Menjalankan

```powershell
python -m http.server 8000   # atau: npx serve .
# lalu buka http://localhost:8000
```

Membuka `index.html` langsung juga bisa, hanya animasi reveal yang butuh server
tidak berbeda — semua berjalan lewat `file://`.

## Isi halaman

- **Hero** — nama, ringkasan, terminal dengan info singkat, 3 angka kunci.
- **Projects** — 4 proyek nyata dengan link repo/live:
  - Solar Energy Management Dashboard → React 19, TypeScript, Firebase, ESP32
  - FruitSnap → Java, TensorFlow Lite, Android
  - Kamus Web Dev → HTML/CSS/JS, PWA, Playwright
  - Faaz Wisata → Next.js, TypeScript, Tailwind CSS, Vercel
- **Stack** — bahasa, web, hardware/IoT, tools.
- **Experience** — 5 peran organisasi.
- **Certifications** — 3 pelatihan/beasiswa.
- **Contact** — email, GitHub, LinkedIn.

Teks proyek diambil dari README masing-masing repo. Kalau ada yang perlu diubah,
sunting langsung `index.html`; tidak ada data terpisah.

## Gambar

Halaman ini sengaja tidak bergantung pada file gambar — visualnya dibangun dari
tipografi, border, dan inline SVG, jadi tidak ada gambar rusak. Folder `assets/`
disediakan kalau nanti mau menambah foto profil, misalnya:

| File | Ukuran saran |
| --- | --- |
| `assets/profile.png` | persegi, min. 400 × 400 |

Tambahkan `<img>` di hero bila ingin memakainya.

## Deploy

```powershell
git add .
git commit -m "..."
git push
```

GitHub Pages sudah aktif: **Settings → Pages** → branch `main`, folder `/ (root)`.
Setiap push ke `main` memicu rebuild otomatis (±30 detik).

## Aksesibilitas

- Skip link, focus ring 2px cyan, target sentuh minimal 44px.
- Kontras teks lolos WCAG AA (lihat `DESIGN.md`).
- `prefers-reduced-motion` mematikan seluruh animasi.
- Tanpa JavaScript halaman tetap utuh (reveal hanya aktif bila ada `.js`).
