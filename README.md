# landing-page-ftl

Landing page GYM FTL: satu halaman statis (HTML, CSS, dan JS) tanpa build step.

## File

- `index.html`: isi dan struktur halaman
- `styles.css`: tampilan (warna utama ada di `--accent`)
- `script.js`: pengaturan nomor WhatsApp, link Maps, dan link Instagram

## Yang wajib diisi sebelum online

1. **`script.js` → `CONFIG`**: isi nomor WhatsApp, link Google Maps, dan link Instagram.
2. **`index.html`**: semua teks yang di-highlight **kotak putus-putus kuning** di browser adalah isian
   (class `isi`). Ganti dengan data asli, lalu hapus `class="isi"` dari elemennya.
   - Nama kota, jumlah member, jumlah coach, jam buka
   - Jenis kelas grup dan daftar fasilitas
   - Harga paket Harian, Bulanan, dan Personal Training
   - Testimoni: pakai testimoni **asli** member, dengan izin mereka
   - Jawaban FAQ (kebijakan freeze dan metode pembayaran)
   - Alamat
3. Cek lagi teks lain (misalnya "Coba Gratis 1 Hari") supaya sesuai dengan promo yang benar-benar berlaku.

Untuk mencari isian yang tersisa:

```bash
grep -n 'class="isi"' index.html
```

## Preview lokal

Buka `index.html` langsung di browser, atau jalankan:

```bash
python3 -m http.server 8000
```
