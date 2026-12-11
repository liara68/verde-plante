# VERDÉ PLANTÉ – Plant & Living Store
Website e-commerce toko tanaman hias (HTML + CSS + JavaScript) untuk tugas Pemrograman Web.

## Cara Menjalankan
1. Ekstrak ZIP.
2. Buka `index.html` dengan Google Chrome (klik dua kali). Selesai.
   - Butuh internet untuk memuat font (Google Fonts), ikon (Font Awesome), dan grafik (Chart.js).
   - Opsional: buka folder di VS Code lalu pakai ekstensi **Live Server**.

## Akun Demo
| Peran | Email | Password |
|---|---|---|
| Admin | admin@verde.com | admin123 |
| Customer | sari@mail.com | password123 |
| Customer | budi@mail.com | password123 |
| Customer | dewi@mail.com | password123 |

## Cara Kerja Data
Tidak ada server/database. Semua data (produk, user, pesanan, keranjang, pesan) disimpan di **localStorage** browser dan terisi otomatis dengan data dummy saat pertama dibuka.
- Data hanya ada di browser & komputer yang sama (bukan data bersama antar pengguna).
- Reset data: tekan F12 → Console → ketik `VP.resetAll()` lalu refresh halaman.
- Password di-hash dengan fungsi sederhana (simulasi), bukan keamanan tingkat produksi.
- Pembayaran hanya simulasi.

## Struktur Folder
```
verde-plante/
├── index.html  shop.html  product-detail.html  cart.html  checkout.html
├── about.html  plant-care.html  contact.html  login.html  register.html
├── customer/   dashboard.html  profile.html  orders.html  order-detail.html
├── admin/      dashboard.html  products.html  categories.html  orders.html
│               customers.html  messages.html  reports.html
├── css/        style.css (customer)  admin.css (admin)
├── js/         db.js (data & logika)  layout.js (navbar/footer/kartu)  admin.js (sidebar admin)
└── assets/img/ gambar produk & hero (SVG)
```

## Fitur
**Customer:** katalog + cari/filter/urut/pagination, detail produk & produk terkait, keranjang (tambah/kurang/hapus), checkout (Transfer Bank/QRIS/COD simulasi) dengan validasi, register/login/logout, dashboard, edit profil & password, riwayat & detail pesanan dengan timeline status, batalkan pesanan Pending, form kontak.
**Admin:** statistik + grafik penjualan 30 hari, CRUD produk (upload gambar tervalidasi), CRUD kategori, kelola pesanan (ubah status, detail, batalkan, hapus yang dibatalkan), data pelanggan, pesan masuk, laporan (filter tanggal/bulan, cetak).

## Aturan Bisnis
- Stok berkurang saat pesanan dibuat dan dikembalikan saat dibatalkan.
- Kategori yang masih punya produk tidak bisa dihapus.
- Produk yang pernah dipesan tidak bisa dihapus (atur stok ke 0).
- Hanya pesanan berstatus Dibatalkan yang bisa dihapus permanen.
- Halaman admin menolak customer dan pengunjung; halaman customer menolak pengunjung.

## Mengganti Gambar Produk
Gambar bawaan berupa ilustrasi SVG. Untuk foto asli: login admin → Produk → Edit → upload gambar (JPG/PNG/WEBP, maks. 500 KB), atau ganti file di `assets/img/`.

## Tips Presentasi
1. Tunjukkan alur customer: Shop → Detail → Cart → Login → Checkout → Detail pesanan.
2. Login admin di jendela Incognito lain tidak akan berbagi data; gunakan satu jendela biasa dan logout/login bergantian.
3. Ubah status pesanan di admin, lalu tunjukkan timeline berubah di akun customer.
4. Tunjukkan laporan + tombol cetak, dan responsif (F12 → ikon device).
5. Jelaskan bahwa localStorage dipakai sebagai pengganti database untuk versi front-end.
