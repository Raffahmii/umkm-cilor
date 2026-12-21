# Mang Cilor

Website pemesanan untuk pedagang cilor **Mang Cilor** (SMPN 1 Banjar, Kota Banjar, Jawa Barat). Pelanggan memilih menu, menentukan antar atau ambil sendiri, menunjuk lokasi tujuan di peta, lalu pesanan terkirim rapi ke WhatsApp penjual.

> **Status proyek: dalam pengembangan.**
> Landing page dan alur pemesanan sudah berfungsi. Fitur **akuntansi** dan **data analyst** untuk pemilik **masih berupa kerangka tampilan dan belum selesai** (belum ada perhitungan, penyimpanan, maupun laporan). Lihat bagian [Status pengembangan](#status-pengembangan).

---

## Latar belakang dan masalah

Proyek ini lahir dari pengamatan terhadap UMKM kecil seperti pedagang cilor di sekitar sekolah:

- **Pesanan lewat WhatsApp ribet dan muter-muter.** Pelanggan bertanya menu, jumlah, alamat, dan ongkir satu per satu. Penjual membuang waktu mengecek dan mencatat ulang.
- **Belum punya website.** Pelanggan tidak punya satu tempat yang jelas untuk melihat menu dan memesan.
- **Pemilik sulit membaca bahasa bisnis.** Banyak pelaku UMKM berjualan sekadar untuk bertahan hidup, tanpa tahu apakah usahanya sehat: berapa laba bersih, kapan balik modal, berapa titik impasnya.
- **Data penjualan tidak terkumpul.** Tanpa data, sulit tahu menu terlaris atau tren harian dan mingguan.

Proyek ini juga latihan **menggabungkan tiga keterampilan** (coding, akuntansi, data analyst) untuk memudahkan satu UMKM nyata.

## Solusi

| Masalah | Solusi |
|---|---|
| Order lewat chat ribet | Pemesanan lewat website, hasilnya dikirim sebagai satu pesan WhatsApp yang terstruktur |
| Ongkir dan alamat membingungkan | Peta asli (OpenStreetMap), titik asal tetap di SMPN 1 Banjar, pelanggan menunjuk tujuan, jarak dan ongkir dihitung otomatis |
| Bisnis sehat atau tidak? | Modul akuntansi sederhana untuk pemilik *(dalam pengembangan)* |
| Data penjualan berserakan | Modul data analyst: rekap harian, mingguan, bulanan *(dalam pengembangan)* |

## Alur pemesanan

1. Pelanggan membuka website dan memilih menu (minimal **5 item** per pesanan).
2. Mengisi nama dan nomor WhatsApp, lalu memilih **ambil sendiri** atau **diantar**.
3. Jika diantar: titik **A** tetap di depan SMPN 1 Banjar, pelanggan menentukan titik **B** lewat tap peta, pencarian alamat, atau GPS. Titik harus berada di area layanan.
4. Sistem menghitung jarak dan ongkir (default Rp 500 per kilometer, dibulatkan ke atas), serta mengambil alamat lengkap otomatis.
5. Tombol kirim membuka WhatsApp ke nomor penjual dengan pesan seperti:

```
Pesanan baru dari Budi
No. WA: 08xxxxxxxxxx

2 x Menu 1
3 x Menu 2
Total item: 5

Cara terima: Diantar

Dari: SMPN 1 Banjar (Jl. BKR No. 1, Hegarsari, Kec. Pataruman, Kota Banjar)
Link: https://www.google.com/maps?q=...

Ke: (alamat lengkap hasil peta)
Patokan: pagar hijau
Link: https://www.google.com/maps?q=...

Jarak: 2.3 km (sekitar 7 menit)
Ongkir: Rp 1.500

Total: Rp ...
```

## Fitur dan status

| Fitur | Status |
|---|---|
| Landing page responsif, mobile first, hero 100svh | Selesai |
| Navbar sticky, progress bar scroll, animasi muncul saat scroll | Selesai |
| Daftar menu berbasis data (nama, harga, gambar mudah diganti) | Selesai |
| Keranjang, minimal pesanan, ringkasan, pratinjau pesan WhatsApp | Selesai |
| Peta, pencarian alamat, GPS, rute, jarak, ongkir otomatis | Selesai (perlu uji lapangan) |
| Pembatasan area layanan (Banjar, Pataruman, Langensari, Purwaharja, Cisaga) | Selesai (perlu uji lapangan) |
| FAQ, footer, logo, favicon | Selesai |
| Gerbang kode akses pemilik (tombol di footer) | Selesai (belum aman, lihat keterbatasan) |
| Dashboard pemilik: tampilan kerangka 5 menu | Kerangka saja |
| **Akuntansi otomatis** (laba rugi, neraca, arus kas, rasio, BEP) | **Belum selesai** |
| **Data analyst** (catat penjualan langsung, rekap, grafik, menu terlaris) | **Belum selesai** |
| Penyimpanan data penjualan dan akuntansi | **Belum ada** |

## Status pengembangan

### Akuntansi (belum selesai)
Saat ini hanya ada **tampilan kerangka** di dashboard pemilik: form input dan kartu laporan dengan nilai kosong. **Belum ada logika perhitungan** dan data tidak tersimpan. Rencana isi:

- Input data: pendapatan, COGS, beban operasional, kas, piutang, stok, utang, ekuitas, biaya tetap dan variabel.
- Laporan: laba rugi, neraca, arus kas.
- Rasio: current ratio, quick ratio, gross margin, net margin.
- Titik impas (BEP) dan peringatan risiko kas.
- Tahap lanjut: unit economics (CAC, LTV, payback) dan kalkulator skenario.

### Data analyst (belum selesai)
Belum ada pencatatan maupun rekap. Rencana isi:

- Pencatatan penjualan langsung (pembeli yang datang ke lapak) oleh pemilik.
- Rekap per hari, minggu, bulan.
- Menu terlaris, perbandingan penjualan website vs langsung, grafik tren.

### Keputusan yang belum diambil
- **Penyimpanan data**: belum ditentukan (localStorage, Google Sheets, atau database SQL dengan backend). Diusahakan tanpa SQL bila memungkinkan.
- **Autentikasi pemilik**: saat ini hanya kode akses di sisi browser.

## Teknologi

- React 18 + Vite
- Leaflet + OpenStreetMap (peta), Nominatim (pencarian dan alamat), OSRM (rute dan jarak)
- CSS biasa (tanpa framework), font DM Sans dan Plus Jakarta Sans
- Palet warna: `#7D0A0A` dan `#BF3131`

## Struktur project

```
src/
  App.jsx                  routing hash dan state keranjang
  pages/
    Landing.jsx            halaman utama (semua section)
    Owner.jsx              dashboard pemilik (kerangka)
  components/
    Nav.jsx  Logo.jsx  ui.jsx
    OrderSection.jsx       form pesanan, ringkasan, pesan WhatsApp
    MapPicker.jsx          peta, GPS, pencarian, validasi area
    KodeModal.jsx          modal kode akses pemilik
  data/
    menu.js                daftar menu
    site.js                pengaturan website
  config/
    kode.js                sumber kode akses (env, akses.js, atau bawaan)
    akses.example.js       contoh kode akses (salin ke akses.js)
  hooks.js  utils.js  styles.css
public/images/             logo.jpeg dan foto menu
```

## Menjalankan di komputer

Butuh Node.js 18 atau lebih baru.

```bash
git clone <url-repo-ini>
cd mang-cilor
npm install
cp src/config/akses.example.js src/config/akses.js   # lalu ganti kodenya
npm run dev
```

Buka alamat yang tampil (biasanya `http://localhost:5173`). Build produksi: `npm run build`.

## Deploy ke Vercel

1. Import repo GitHub ke Vercel (framework terdeteksi Vite, build `npm run build`, output `dist`).
2. Di **Settings, Environment Variables**, tambahkan `VITE_KODE_AKSES` berisi kode akses pemilik, lalu **Redeploy**.
3. Tanpa variabel itu, website tetap berhasil di-build dan kode akses memakai nilai bawaan `ganti-kode-ini`, jadi segera ganti.

Catatan: nilai berawalan `VITE_` ikut tertanam di hasil build sehingga bisa terlihat dari browser. Ini batasan yang sama dengan kode akses lokal (lihat Keterbatasan).

## Konfigurasi

- **Menu**: edit `src/data/menu.js` (nama, kategori, harga, gambar). Taruh foto di `public/images/` lalu tulis `'/images/nama-file.jpg'`. Gambar kosong menampilkan placeholder.
- **Pengaturan**: edit `src/data/site.js`: nomor WhatsApp, jam buka, ongkir per km, minimal pesanan, titik A (koordinat penjual), daftar kecamatan, batas peta, FAQ.
- **Logo dan favicon**: letakkan `public/images/logo.jpeg`.
- **Kode akses pemilik**: lokal lewat `src/config/akses.js` (salinan dari `akses.example.js`, tidak ikut GitHub), atau di hosting lewat variabel lingkungan `VITE_KODE_AKSES`. Prioritas dibaca di `src/config/kode.js`. Buka lewat tombol "Khusus pemilik" di footer.

## Area layanan

Kota Banjar ("Banjar Patroman") memiliki empat kecamatan: Banjar, Pataruman, Langensari, dan Purwaharja. Cisaga (Kabupaten Ciamis, tetangga utara) ditambahkan sebagai area layanan. Daftar ini ada di `kecamatan` pada `site.js`. Titik tujuan dicek lewat reverse geocoding; matikan dengan `cekWilayah: false`.

## Keterbatasan yang diketahui

- **Kode akses tidak aman.** Kode berada di sisi browser dan bisa dilihat dari source. Cukup untuk prototype, belum untuk data bisnis sungguhan. Perlu backend dan autentikasi.
- **Server peta publik.** Nominatim dan OSRM versi publik gratis tetapi punya batas pemakaian wajar. Cukup untuk lapak kecil, perlu diganti jika trafik naik.
- Koordinat titik A diambil dari data sekolah dan perlu diverifikasi di lapangan. Batas peta berupa kotak perkiraan.
- Harga, nama, dan foto menu masih placeholder sampai diisi pemilik.
- Progress bar scroll memakai CSS `animation-timeline`, didukung Chrome dan Edge terbaru. Browser lain hanya tidak menampilkan bar, fitur lain tetap normal.

## Lisensi

Belum ditentukan.