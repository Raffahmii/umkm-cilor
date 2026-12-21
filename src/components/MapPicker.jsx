import { useEffect, useRef, useState } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { SITE } from '../data/site'
import { inBounds } from '../utils'
import { Icon } from './ui'

const pin = (c, t) => L.divIcon({ className: '', html: `<div class="pinm" style="background:${c}"><span>${t}</span></div>`, iconSize: [34, 34], iconAnchor: [17, 34] })
const NAMA = new RegExp('\\b(' + SITE.kecamatan.join('|') + ')\\b', 'i')
const NAMA_TXT = SITE.kecamatan.join(', ')

// Titik A tetap di depan SMPN 1 Banjar. Pelanggan hanya memilih titik B (tujuan).
export default function MapPicker({ ke, rute, onPick }) {
  const el = useRef(), map = useRef(), layer = useRef(), pickRef = useRef(onPick)
  pickRef.current = onPick
  const [q, setQ] = useState(''), [hasil, setHasil] = useState([]), [msg, setMsg] = useState(''), [busy, setBusy] = useState(false)

  const ambil = async (lat, lng) => {
    const luar = `Titik di luar area layanan (${NAMA_TXT}). Pilih titik lain.`
    if (!inBounds(lat, lng)) { setMsg(luar); return }
    setHasil([]); setMsg(''); setBusy(true)
    let alamat = ''
    try {
      const r = await (await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&zoom=18&addressdetails=1&accept-language=id&lat=${lat}&lon=${lng}`)).json()
      if (SITE.cekWilayah && r.address && !NAMA.test(Object.values(r.address).join(' '))) { setBusy(false); setMsg(luar); return }
      alamat = r.display_name || ''
    } catch { /* gagal cek: titik tetap diterima, alamat pakai koordinat */ }
    setBusy(false)
    pickRef.current({ lat, lng, alamat: alamat || `Koordinat ${lat.toFixed(5)}, ${lng.toFixed(5)}` })
  }

  useEffect(() => {
    const m = L.map(el.current, { maxBounds: SITE.batasPeta, maxBoundsViscosity: 1, minZoom: 11 }).setView([SITE.penjual.lat, SITE.penjual.lng], 14)
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { attribution: '© OpenStreetMap', maxZoom: 19 }).addTo(m)
    layer.current = L.layerGroup().addTo(m)
    m.on('click', (e) => ambil(e.latlng.lat, e.latlng.lng))
    map.current = m
    return () => m.remove()
  }, [])

  useEffect(() => {
    const g = layer.current; g.clearLayers()
    L.marker([SITE.penjual.lat, SITE.penjual.lng], { icon: pin('#7D0A0A', 'A') }).addTo(g)
    if (ke) L.marker([ke.lat, ke.lng], { icon: pin('#BF3131', 'B') }).addTo(g)
    if (rute?.coords) { const pl = L.polyline(rute.coords, { color: '#BF3131', weight: 5 }).addTo(g); map.current.fitBounds(pl.getBounds(), { padding: [30, 30] }) }
    else if (ke) map.current.flyTo([ke.lat, ke.lng], 16, { duration: 0.8 })
  }, [ke, rute])

  const cari = async () => {
    if (!q.trim()) return
    const [[s, w], [n, e]] = SITE.batasPeta
    try {
      const r = await (await fetch(`https://nominatim.openstreetmap.org/search?format=json&limit=5&countrycodes=id&bounded=1&accept-language=id&viewbox=${w},${n},${e},${s}&q=${encodeURIComponent(q)}`)).json()
      setHasil(r); setMsg(r.length ? '' : 'Alamat tidak ditemukan di area layanan.')
    } catch { setMsg('Pencarian gagal. Coba lagi atau tap langsung di peta.') }
  }
  const gps = () => {
    if (!navigator.geolocation) { setMsg('Perangkat tidak mendukung GPS.'); return }
    setBusy(true)
    navigator.geolocation.getCurrentPosition((p) => { setBusy(false); ambil(p.coords.latitude, p.coords.longitude) }, () => { setBusy(false); setMsg('Izin lokasi ditolak. Cari alamat atau tap di peta.') }, { enableHighAccuracy: true, timeout: 12000 })
  }

  return (
    <div className="mp">
      <div className="srow">
        <input value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), cari())} placeholder="Cari alamat tujuan" aria-label="Cari alamat tujuan" />
        <button type="button" className="ib" onClick={cari} aria-label="Cari"><Icon n="search" /></button>
        <button type="button" className={'ib' + (busy ? ' spin' : '')} onClick={gps} aria-label="Pakai lokasi saya"><Icon n="gps" /></button>
      </div>
      {hasil.length > 0 && <ul className="res">{hasil.map((h) => <li key={h.place_id} onClick={() => ambil(+h.lat, +h.lon)}>{h.display_name}</li>)}</ul>}
      {msg && <p className="err">{msg}</p>}
      <div ref={el} className="map" />
      <p className="note">Tap peta, cari alamat, atau pakai tombol GPS untuk menentukan titik B (tujuan). Area layanan: {NAMA_TXT}.</p>
    </div>
  )
}
