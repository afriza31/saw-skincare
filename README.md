# SPK Rekomendasi Skincare (Metode SAW)

Sistem pendukung keputusan berbasis web untuk merekomendasikan produk skincare dengan metode **Simple Additive Weighting (SAW)**.

## Fitur
- **Login dan signup** dengan dua peran: admin dan user.
- **Admin**: dashboard, kelola kriteria (bobot dan tipe benefit/cost), kelola alternatif produk, input penilaian, melihat matriks keputusan dan normalisasi, hasil rekomendasi, serta data user.
- **User**: beranda, input preferensi rekomendasi, dan melihat hasil rekomendasi.
- Contoh kriteria bawaan: Komposisi Bahan, Logo Halal, Daftar BPOM, dan Status Kandungan.
- Perhitungan SAW: normalisasi (benefit: x / max, cost: min / x), lalu dikalikan bobot dan dijumlahkan untuk mendapatkan peringkat.

## Teknologi
Next.js (App Router), React, TypeScript, Tailwind CSS, Zustand (data disimpan di localStorage browser).

## Cara menjalankan
```bash
npm install
npm run dev
```
Buka http://localhost:3000 di browser.

## Author
Muhammad Naufal Afriza, Informatika, Universitas Ahmad Dahlan
