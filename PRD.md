# Product Requirements Document (PRD) — Inventaris Pribadi

## 1. Tujuan Produk
Membangun aplikasi web berbasis React untuk mencatat barang milik pribadi (misalnya barang di kamar kos), sehingga pengguna tahu barang apa saja yang dimiliki, berapa jumlahnya, bagaimana kondisinya, dan berapa total nilainya.

**Pengguna:** satu orang (pemilik barang), tanpa login.

**Di luar cakupan:** akun pengguna, sinkronisasi antar perangkat, dan unggah foto barang.

## 2. Pembagian Modul Fitur (Iteratif)
Setiap iterasi dikerjakan di feature branch sendiri dan masuk ke `main` lewat Pull Request.

### Iterasi 1: Kelola Barang — cabang `fitur/kelola-barang`
`src/components/FormBarang.jsx`
- Menerima prop: `onTambah(barangBaru)`.
- Input `nama` (wajib, maksimal 50 karakter).
- Dropdown `kategori`: `"Elektronik"`, `"Buku"`, `"Pakaian"`, `"Perabot"`, atau `"Lainnya"`.
- Input `jumlah` (bilangan bulat, minimal 1) dan `harga` satuan dalam rupiah (bilangan bulat, minimal 0).
- Dropdown `kondisi`: `"Baik"`, `"Rusak Ringan"`, atau `"Rusak Berat"`.
- Jika input tidak valid, tampilkan pesan galat dan data tidak ditambahkan. Jika valid, form dikosongkan kembali.

`src/components/DaftarBarang.jsx`
- Menerima props: `daftarBarang`, `onUbahJumlah(id, selisih)`, dan `onHapus(id)`.
- Menampilkan nama, kategori, badge kondisi (`Baik` hijau, `Rusak Ringan` kuning, `Rusak Berat` merah), harga satuan, dan subtotal (`jumlah × harga`).
- Tombol `−` dan `+` mengubah jumlah; tombol `−` nonaktif saat jumlah 1.
- Tombol `Hapus` menghapus barang.
- Menampilkan pesan informatif jika daftar kosong.

### Iterasi 2: Pencarian & Filter — cabang `fitur/pencarian-filter`
`src/components/FilterBarang.jsx`
- Menerima props: `kataKunci`, `onUbahKataKunci(nilai)`, `kategori`, dan `onUbahKategori(nilai)`.
- Pencarian berdasarkan `nama`, tidak membedakan huruf besar/kecil.
- Dropdown kategori dengan pilihan awal `"Semua"`; bisa digabung dengan pencarian.

### Iterasi 3: Ringkasan Inventaris — cabang `fitur/ringkasan-inventaris`
`src/components/RingkasanInventaris.jsx`
- Menerima prop: `daftarBarang` (data lengkap, bukan hasil filter).
- Menampilkan jumlah jenis barang, total unit, total nilai (`jumlah × harga` seluruh barang), dan jumlah jenis barang yang rusak (kondisi selain `"Baik"`).

## 3. Kontrak Struktur Data (WAJIB DIPATUHI AI & PENGEMBANG)
State array `daftarBarang` di `src/App.jsx` menyimpan objek dengan kunci persis berikut:
```json
{
  "id": 1734230000000,
  "nama": "Laptop ASUS",
  "kategori": "Elektronik",
  "jumlah": 1,
  "harga": 7500000,
  "kondisi": "Baik"
}
```
- `id`, `jumlah`, dan `harga` bertipe number; sisanya string.
- Pilihan `kategori` dan `kondisi` hanya boleh diambil dari `src/data/pilihan.js`.

## 4. Kriteria Penerimaan (Acceptance Criteria)
1. Pembaruan state array wajib immutable (`[...daftarBarang, barangBaru]`, `.map()`, `.filter()`).
2. Data tersimpan otomatis di `localStorage` dengan kunci `"inventaris-pribadi"` dan tetap ada setelah halaman dimuat ulang.
3. Pencarian dan filter hanya menyaring tampilan, tidak mengubah data dan tidak memengaruhi angka ringkasan.
4. Semua nominal ditampilkan dalam format rupiah (`Rp 7.500.000`).
5. Tampilan tetap rapi di layar ponsel (lebar 375px).
6. Proyek lolos `npm run lint` dan `npm run build` tanpa error maupun warning.
