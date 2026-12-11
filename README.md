# web-pribadi

Personal portfolio site of **Fathurrahman Firdaus** — Computer Engineering student at
Politeknik Elektronika Negeri Surabaya (PENS).

Plain HTML + CSS. No build step, no dependencies.

## Struktur

```
index.html      halaman utama
style.css       semua styling
favicon.svg     ikon tab browser
assets/         gambar (lihat di bawah)
```

## Melihat hasilnya

Buka `index.html` langsung di browser, atau jalankan server lokal:

```powershell
python -m http.server 8000
# lalu buka http://localhost:8000
```

## Gambar yang perlu ditambahkan

Halaman sudah merujuk ke tiga file berikut, tetapi **belum ada di repo**. Tanpa file
ini halaman tetap tampil rapi (ada placeholder gradien + inisial "FF"), hanya
fotonya yang kosong. Salin file asli ke folder `assets/` dengan nama persis:

| File tujuan             | Berasal dari (nama lama)           | Saran ukuran            |
| ----------------------- | ---------------------------------- | ----------------------- |
| `assets/cover.png`      | `2024 JUNI.png`                    | 1600 × 420 px (banner)  |
| `assets/profile.png`    | `new.png`                          | persegi, min. 400 × 400 |
| `assets/logo-pens.png`  | `Copy of Copy of _Logo_PENS.png`   | transparan, ± 128 × 128 |

Nama file sengaja dibuat tanpa spasi supaya aman saat di-deploy. Kalau memakai
format lain (mis. `.jpg`), sesuaikan juga `src` di `index.html`.

## Deploy ke GitHub Pages

Repo: `https://github.com/fathur8790-thur/web-pribadi`

1. Commit dan push semua file, **termasuk isi `assets/`**.
2. Buka **Settings → Pages**, pilih *Deploy from a branch* → branch `main`, folder `/ (root)`.
3. Situs tersedia di `https://fathur8790-thur.github.io/web-pribadi/`.

File utama sudah bernama `index.html`, jadi root halaman langsung terbuka.
