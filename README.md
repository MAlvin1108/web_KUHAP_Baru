# Buku Saku Hukum — KUHP & KUHAP

PWA buku saku digital untuk KUHP (621 pasal) dan KUHAP (250 pasal). React + Vite + CSS murni (tanpa framework CSS), tema glassmorphism, offline-ready.

## Menjalankan secara lokal

```bash
npm install
npm run dev
```

Buka `http://localhost:5173`.

## Build untuk produksi

```bash
npm run build
```

Hasil build ada di folder `dist/` — folder ini yang diupload ke cPanel (isi `public_html` atau subfolder-nya dengan isi `dist/`), atau langsung disambungkan ke Vercel (build command `npm run build`, output directory `dist`).

Folder `dist/` di paket ini sudah berisi hasil build terbaru, jadi bisa langsung diupload kalau tidak ingin build ulang.

## Struktur proyek

```
src/
  data/
    kuhp.raw.js       data mentah KUHP (dari dataKUHP.js Anda, ditambah export)
    kuhap.raw.js       data mentah KUHAP (dari dataKUHAP.js Anda, ditambah export)
    normalize.js       membersihkan & menyusun data jadi struktur outline
  utils/
    search.js          pencarian kata kunci + highlight + parsing **bold**
  hooks/
    useHashRoute.js     routing ringan (#/, #/kuhp, #/kuhap) tanpa react-router
    useTheme.js          toggle tema terang/gelap, tersimpan di localStorage
  components/
    Home.jsx             halaman pilih buku (kartu "punggung buku")
    BookView.jsx          halaman baca + cari per buku
    BookHeader.jsx         app bar atas (sticky)
    SearchBar.jsx           input pencarian
    OutlineGroup.jsx         accordion Buku/Bab
    ArticleCard.jsx           kartu pasal (preview → buka jadi "halaman")
  styles/
    tokens.css            semua design token (warna, font, radius, dst)
    base.css               reset + import font self-hosted (@fontsource)
```

## Catatan tentang data sumber

Saat memproses `dataKUHP.js` dan `dataKUHAP.js` yang Anda kirim, saya menemukan dan memperbaiki beberapa masalah data supaya tampilannya bersih:

- **Sisa marker kutipan** `[cite: 1384, 1385]` masih tertinggal di 161 pasal KUHP dan seluruh isi `ringkasan` KUHAP — sudah dibersihkan.
- **Markdown bold** (`**teks**`) di 172 pasal KUHP tadinya tampil sebagai tanda bintang literal — sekarang dirender sebagai teks tebal sungguhan.
- **Sisa notasi LaTeX** seperti `$\frac{1}{3}$` dan `$\ge$` di 26 pasal KUHP — dikonversi ke teks biasa yang terbaca (`1/3`, `≥`).
- **Judul bab KUHAP tidak konsisten** — field `bab` sumbernya dalam huruf kapital semua dan ada 2 varian judul berbeda untuk Bab V dan Bab XVII (mis. "BAB V PENANGKAPAN, PENAHANAN, ..." vs "BAB V PENAHANAN, ..." untuk bab yang sama). Sekarang digabung jadi satu grup per nomor bab dan ditulis dalam kapitalisasi normal.

Semua perbaikan ini ada di `src/data/normalize.js` — kalau Anda update `dataKUHP.js`/`dataKUHAP.js` sumber di kemudian hari, cek dulu apakah pola-pola ini masih relevan.

## Soal gambar (Unsplash/feather-icon)

- **Ikon**: pakai `react-feather` (sesuai permintaan) untuk semua ikon UI (search, chevron, panah, sun/moon, dsb).
- **Foto/ilustrasi**: saya sengaja **tidak** menempelkan URL foto Unsplash acak, karena sandbox saya tidak punya akses browsing untuk memastikan URL-nya masih hidup — daripada Anda dapat gambar patah (404) di tempat yang penting, saya fokuskan identitas visual pada elemen yang saya buat sendiri dan pasti tampil (glow gradient, kartu "punggung buku" dua warna, ikon "§" custom). Kalau Anda tetap ingin foto hero (mis. di `Home.jsx` sebelum blok `.shelf`), tinggal cari fotonya sendiri di unsplash.com lalu taruh sebagai `<img>` atau `background-image` — palet yang cocok: foto bertema perpustakaan/law book dengan nuansa gelap agar senada dengan tema navy+brass.

## Ikon PWA

Ikon app (`public/icons/`) di-generate dari kode (simbol "§", section sign — simbol asli yang dipakai untuk menandai pasal), bukan aset tempelan, supaya konsisten dengan identitas visual dan tidak bergantung pada sumber gambar eksternal.
