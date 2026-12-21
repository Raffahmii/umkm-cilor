// Sumber kode akses pemilik, urutan prioritas:
// 1) variabel lingkungan VITE_KODE_AKSES (untuk Vercel / hosting)
// 2) file lokal src/config/akses.js (tidak ikut GitHub, lihat akses.example.js)
// 3) nilai bawaan 'ganti-kode-ini'
// Build tetap berhasil walaupun akses.js tidak ada.
const lokal = import.meta.glob('./akses.js', { eager: true })
const dariFile = Object.values(lokal)[0]?.KODE_AKSES
export const KODE_AKSES = import.meta.env.VITE_KODE_AKSES || dariFile || '123456'