// Semua teks, kontak, dan pengaturan website ada di sini. Edit saja, tidak perlu menyentuh kode lain.
export const SITE = {
  nama: 'Mang Cilor',
  lokasiNama: 'SMPN 1 Banjar',
  wa: '6289530046420',            // nomor WhatsApp tanpa +
  waTampil: '0895-3004-6420',
  jamBuka: 'Senin–Minggu, 08.00–21.00',
  jamPendek: '08.00 – 21.00',
  logo: '/images/logo.jpeg',      // taruh file di public/images/logo.jpeg (juga dipakai sebagai favicon)
  ongkirPerKm: 500,               // Rp per kilometer (dibulatkan ke atas)
  heroGambar: '',                 // contoh: '/images/hero.jpg' (taruh file di public/images)
  // Titik A tetap: depan SMPN 1 Banjar (Jl. BKR No. 1, Hegarsari, Pataruman). Cek ulang koordinat di Google Maps.
  penjual: { lat: -7.3695, lng: 108.5428, nama: 'SMPN 1 Banjar', alamat: 'Jl. BKR No. 1, Hegarsari, Kec. Pataruman, Kota Banjar' },
  minPesan: 5,                    // minimal total item per pesanan
  // Area layanan: 4 kecamatan resmi Kota Banjar (Banjar Patroman) + Cisaga (Kab. Ciamis, tetangga utara).
  kecamatan: ['Banjar', 'Pataruman', 'Langensari', 'Purwaharja', 'Cisaga'],
  cekWilayah: true,
  batasPeta: [[-7.47, 108.38], [-7.22, 108.68]],
  wilayah: 'Banjar Patroman, Jawa Barat',
  langkah: [
    { ikon: 'bag', judul: 'Pilih menu', teks: 'Atur jumlah sesukamu' },
    { ikon: 'pin', judul: 'Antar atau ambil', teks: 'Ongkir dihitung lewat peta' },
    { ikon: 'chat', judul: 'Kirim ke WhatsApp', teks: 'Pesanan tersusun otomatis' },
  ],
  alasan: [
    { ikon: 'check', judul: 'Pesanan rapi', teks: 'Menu, jumlah, dan catatan jelas.' },
    { ikon: 'pin', judul: 'Lacak lewat peta', teks: 'Pilih dari mana dan ke mana di peta.' },
    { ikon: 'route', judul: 'Ongkir otomatis', teks: 'Jarak dan total langsung terlihat.' },
    { ikon: 'chat', judul: 'Langsung ke WA', teks: 'Tanpa tanya-jawab bolak-balik.', gelap: true },
  ],
  faq: [
    { q: 'Bagaimana cara memesan?', a: 'Pilih menu, isi data, lalu tekan kirim ke WhatsApp.' },
    { q: 'Apakah bisa diantar?', a: 'Bisa, di Kecamatan Banjar, Pataruman, Langensari, Purwaharja, dan Cisaga. Ongkir sekitar Rp 500 per kilometer.' },
    { q: 'Bagaimana cara membayar?', a: 'Pembayaran diatur langsung lewat WhatsApp.' },
    { q: 'Jam buka Mang Cilor?', a: 'Jam buka senin-minggu, kecuali jumat libur karna istirahat.' },
    { q: 'Apakah pesanan bisa diubah?', a: 'Hubungi Mang Cilor lewat WhatsApp sebelum diproses.' },
    { q: 'Bisa pesan banyak sekaligus?', a: 'Bisa, atur jumlah di halaman pesan.' },
  ],
}
