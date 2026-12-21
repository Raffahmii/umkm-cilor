import { useEffect, useState } from 'react'
import { SITE } from '../data/site'
import { MENU } from '../data/menu'
import MapPicker from '../components/MapPicker'
import { Icon, Img } from '../components/ui'
import { rp } from '../utils'

export default function Pesan({ cart, ubah }) {
  const [nama, setNama] = useState(''), [hp, setHp] = useState(''), [cat, setCat] = useState('')
  const [cara, setCara] = useState('ambil'), [mode, setMode] = useState('ke')
  const [dari, setDari] = useState(SITE.penjual), [ke, setKe] = useState(null)
  const [rute, setRute] = useState(null), [info, setInfo] = useState(''), [salah, setSalah] = useState('')

  useEffect(() => {
    setRute(null)
    if (cara !== 'antar' || !dari || !ke) return
    const ac = new AbortController()
    setInfo('Menghitung rute...')
    const u = `https://router.project-osrm.org/route/v1/driving/${dari.lng},${dari.lat};${ke.lng},${ke.lat}?overview=full&geometries=geojson`
    fetch(u, { signal: ac.signal }).then((r) => r.json()).then((d) => {
      const r = d.routes?.[0]
      if (!r) { setInfo('Rute tidak ditemukan. Coba titik lain.'); return }
      setRute({ km: r.distance / 1000, menit: Math.round(r.duration / 60), coords: r.geometry.coordinates.map(([x, y]) => [y, x]) }); setInfo('')
    }).catch((e) => e.name !== 'AbortError' && setInfo('Gagal menghitung rute. Coba lagi.'))
    return () => ac.abort()
  }, [cara, dari, ke])

  const items = MENU.filter((m) => cart[m.id] > 0)
  const sub = items.reduce((a, m) => a + m.harga * cart[m.id], 0)
  const ongkir = cara === 'antar' && rute ? Math.ceil(rute.km) * SITE.ongkirPerKm : 0
  const total = sub + ongkir

  const kirim = () => {
    if (!items.length) return setSalah('Pilih minimal satu menu.')
    if (!nama.trim()) return setSalah('Isi nama dulu.')
    if (cara === 'antar' && !rute) return setSalah('Pilih titik tujuan di peta dulu.')
    setSalah('')
    const g = (p) => `https://www.google.com/maps?q=${p.lat},${p.lng}`
    const baris = [`Pesanan baru dari ${nama}`, hp && `No. WA: ${hp}`, '', ...items.map((m) => `${cart[m.id]} x ${m.nama}`), cat && `Catatan: ${cat}`, '',
      `Cara terima: ${cara === 'antar' ? 'Diantar' : 'Ambil sendiri'}`,
      cara === 'antar' && `Dari: ${g(dari)}`, cara === 'antar' && `Ke: ${g(ke)}`,
      cara === 'antar' && `Jarak: ${rute.km.toFixed(1)} km (${rute.menit} menit)`, cara === 'antar' && `Ongkir: ${rp(ongkir)}`,
      `Total: ${rp(total)}`].filter((x) => x !== false && x !== '' || x === '')
    window.open(`https://wa.me/${SITE.wa}?text=${encodeURIComponent(baris.filter((x) => x !== false).join('\n'))}`, '_blank')
  }

  return (
    <div className="pg">
      <header className="ph2"><a href="#/" className="bk"><Icon n="back" />Kembali</a><b>Pesan</b><span /></header>
      <div className="w pc">
        <section className="card">
          <h3>Pilih menu</h3>
          {MENU.map((m) => (
            <div className="row" key={m.id}>
              <Img src={m.gambar} alt={m.nama} className="thumb" />
              <div className="grow"><b>{m.nama}</b><small>{rp(m.harga)}</small></div>
              <div className="qty"><button onClick={() => ubah(m.id, -1)} aria-label="Kurangi">−</button><span>{cart[m.id] || 0}</span><button onClick={() => ubah(m.id, 1)} aria-label="Tambah">+</button></div>
            </div>
          ))}
          <label className="f" htmlFor="cat">Catatan pesanan</label><textarea id="cat" rows="2" value={cat} onChange={(e) => setCat(e.target.value)} placeholder="Contoh: tanpa saus" />
        </section>

        <section className="card">
          <h3>Data pemesan</h3>
          <label className="f" htmlFor="nm">Nama</label><input id="nm" value={nama} onChange={(e) => setNama(e.target.value)} />
          <label className="f" htmlFor="hp">Nomor WhatsApp</label><input id="hp" inputMode="tel" value={hp} onChange={(e) => setHp(e.target.value)} placeholder="08xx" />
          <label className="f">Cara terima</label>
          <div className="seg"><button type="button" className={cara === 'ambil' ? 'on' : ''} onClick={() => setCara('ambil')}>Ambil sendiri</button><button type="button" className={cara === 'antar' ? 'on' : ''} onClick={() => setCara('antar')}>Diantar</button></div>
          {cara === 'antar' && (
            <>
              <MapPicker dari={dari} ke={ke} rute={rute} mode={mode} setMode={setMode} onPick={(m, p) => (m === 'dari' ? setDari(p) : setKe(p))} />
              {info && <p className="note">{info}</p>}
              {rute && <p className="rt"><Icon n="route" />{rute.km.toFixed(1)} km, sekitar {rute.menit} menit</p>}
            </>
          )}
        </section>

        <section className="card sum">
          <h3>Ringkasan</h3>
          <div className="sr"><span>Subtotal</span><span>{rp(sub)}</span></div>
          <div className="sr"><span>Ongkir{rute ? ` (${Math.ceil(rute.km)} km)` : ''}</span><span>{cara === 'antar' ? (rute ? rp(ongkir) : '—') : 'Gratis'}</span></div>
          <div className="sr t"><span>Total</span><span>{rp(total)}</span></div>
          {salah && <p className="err">{salah}</p>}
          <button className="btn full" onClick={kirim}><Icon n="chat" />Kirim pesanan ke WhatsApp</button>
        </section>
      </div>
    </div>
  )
}
