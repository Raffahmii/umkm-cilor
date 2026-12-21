import { useEffect, useState } from 'react'
import { SITE } from '../data/site'
import { MENU } from '../data/menu'
import MapPicker from './MapPicker'
import { Icon, Img } from './ui'
import { rp } from '../utils'
import { gulir } from '../hooks'

const gm = (p) => `https://www.google.com/maps?q=${p.lat},${p.lng}`
const A = SITE.penjual

export default function OrderSection({ cart, ubah }) {
  const [nama, setNama] = useState(''), [hp, setHp] = useState(''), [cat, setCat] = useState(''), [patokan, setPatokan] = useState('')
  const [cara, setCara] = useState('ambil'), [ke, setKe] = useState(null)
  const [rute, setRute] = useState(null), [info, setInfo] = useState(''), [salah, setSalah] = useState('')

  useEffect(() => {
    setRute(null)
    if (cara !== 'antar' || !ke) { setInfo(''); return }
    const ac = new AbortController()
    setInfo('Menghitung rute...')
    fetch(`https://router.project-osrm.org/route/v1/driving/${A.lng},${A.lat};${ke.lng},${ke.lat}?overview=full&geometries=geojson`, { signal: ac.signal })
      .then((r) => r.json()).then((d) => {
        const r = d.routes?.[0]
        if (!r) { setInfo('Rute tidak ditemukan. Coba titik lain.'); return }
        setRute({ km: r.distance / 1000, menit: Math.round(r.duration / 60), coords: r.geometry.coordinates.map(([x, y]) => [y, x]) }); setInfo('')
      }).catch((e) => e.name !== 'AbortError' && setInfo('Gagal menghitung rute. Coba lagi.'))
    return () => ac.abort()
  }, [cara, ke])

  const items = MENU.filter((m) => cart[m.id] > 0)
  const jumlah = items.reduce((a, m) => a + cart[m.id], 0)
  const kurang = Math.max(0, SITE.minPesan - jumlah)
  const sub = items.reduce((a, m) => a + m.harga * cart[m.id], 0)
  const ongkir = cara === 'antar' && rute ? Math.ceil(rute.km) * SITE.ongkirPerKm : 0
  const total = sub + ongkir

  const susun = () => {
    const L = [`Pesanan baru dari ${nama.trim() || '[Nama]'}`]
    if (hp.trim()) L.push(`No. WA: ${hp.trim()}`)
    L.push('')
    if (items.length) { items.forEach((m) => L.push(`${cart[m.id]} x ${m.nama}`)); L.push(`Total item: ${jumlah}`) } else L.push('[Jumlah] x [Menu]')
    if (cat.trim()) L.push(`Catatan: ${cat.trim()}`)
    L.push('', `Cara terima: ${cara === 'antar' ? 'Diantar' : 'Ambil sendiri'}`)
    if (cara === 'antar') {
      L.push('', `Dari: ${A.nama} (${A.alamat})`, `Link: ${gm(A)}`)
      L.push('', `Ke: ${ke ? ke.alamat : '[alamat lengkap]'}`)
      if (patokan.trim()) L.push(`Patokan: ${patokan.trim()}`)
      L.push(`Link: ${ke ? gm(ke) : '[link maps]'}`)
      if (rute) L.push('', `Jarak: ${rute.km.toFixed(1)} km (sekitar ${rute.menit} menit)`, `Ongkir: ${rp(ongkir)}`)
    }
    L.push('', `Total: ${rp(total)}`)
    return L.join('\n')
  }
  const kirim = () => {
    if (kurang) return setSalah(`Minimal pesanan ${SITE.minPesan} item. Tambah ${kurang} lagi.`)
    if (!nama.trim()) return setSalah('Isi nama dulu.')
    if (cara === 'antar' && !rute) return setSalah('Tentukan titik tujuan (B) di peta dulu.')
    setSalah('')
    window.open(`https://wa.me/${SITE.wa}?text=${encodeURIComponent(susun())}`, '_blank')
  }
  const langkah = [['Pilih menu', !kurang && jumlah > 0], ['Isi data', !!nama.trim()], [cara === 'antar' ? 'Tentukan lokasi' : 'Siap kirim', cara === 'antar' ? !!rute : !kurang && !!nama.trim()]]

  return (
    <section className="w sec" id="pesan">
      <div className="hd rv"><h2>Pesanan kamu</h2><p>Tiga langkah, lalu langsung terkirim ke WhatsApp Mang Cilor.</p></div>
      <ol className="chips rv">{langkah.map(([t, ok], k) => <li key={t} className={ok ? 'done' : ''}><span>{ok ? <Icon n="check" s={14} /> : k + 1}</span>{t}</li>)}</ol>
      <div className="pgrid">
        <div className="pcol">
          <div className="card rv">
            <div className="chd"><h3>Isi pesanan</h3><span className={'cnt' + (kurang ? '' : ' ok')}>{jumlah}/{SITE.minPesan} item</span></div>
            <div className="bar"><i style={{ width: Math.min(100, (jumlah / SITE.minPesan) * 100) + '%' }} /></div>
            <p className="note">{kurang ? `Minimal pesanan ${SITE.minPesan} item, tambah ${kurang} lagi.` : 'Minimal pesanan terpenuhi.'}</p>
            {items.length === 0 ? (
              <div className="empty"><Icon n="bag" s={34} /><p>Belum ada menu dipilih.</p><button className="btn" onClick={() => gulir('menu')}>Pilih menu</button></div>
            ) : items.map((m) => (
              <div className="row" key={m.id}>
                <Img src={m.gambar} alt={m.nama} className="thumb" />
                <div className="grow"><b>{m.nama}</b><small>{rp(m.harga)}</small></div>
                <div className="qty"><button onClick={() => ubah(m.id, -1)} aria-label="Kurangi">−</button><span>{cart[m.id]}</span><button onClick={() => ubah(m.id, 1)} aria-label="Tambah">+</button></div>
              </div>
            ))}
            <label className="f" htmlFor="cat">Catatan pesanan</label><textarea id="cat" rows="2" value={cat} onChange={(e) => setCat(e.target.value)} placeholder="Contoh: tanpa saus" />
          </div>

          <div className="card rv">
            <h3>Data pemesan</h3>
            <label className="f" htmlFor="nm">Nama</label><input id="nm" value={nama} onChange={(e) => setNama(e.target.value)} autoComplete="name" />
            <label className="f" htmlFor="hp">Nomor WhatsApp kamu</label><input id="hp" inputMode="tel" value={hp} onChange={(e) => setHp(e.target.value)} placeholder="08xx" autoComplete="tel" />
            <label className="f">Cara terima</label>
            <div className="seg"><button type="button" className={cara === 'ambil' ? 'on' : ''} onClick={() => setCara('ambil')}>Ambil sendiri</button><button type="button" className={cara === 'antar' ? 'on' : ''} onClick={() => setCara('antar')}>Diantar</button></div>
            {cara === 'ambil' && <p className="note">Ambil di {A.nama}, {A.alamat}.</p>}
            {cara === 'antar' && (
              <div className="mapwrap">
                <div className="ab"><span className="dot da">A</span><div><b>Dari: {A.nama}</b><small>{A.alamat}</small></div></div>
                <div className="ab"><span className="dot db">B</span><div><b>Ke: tujuan antar</b><small>{ke ? ke.alamat : 'Belum dipilih. Pilih di peta di bawah.'}</small></div></div>
                <MapPicker ke={ke} rute={rute} onPick={setKe} />
                {info && <p className="note">{info}</p>}
                {rute && <p className="rt"><Icon n="route" />{rute.km.toFixed(1)} km, sekitar {rute.menit} menit</p>}
                <label className="f" htmlFor="pt">Patokan atau detail alamat (opsional)</label><input id="pt" value={patokan} onChange={(e) => setPatokan(e.target.value)} placeholder="Contoh: rumah pagar hijau, depan warung" />
              </div>
            )}
          </div>
        </div>

        <div className="sumcol">
          <div className="card sum rv" id="ringkasan">
            <h3>Ringkasan</h3>
            <div className="sr"><span>Subtotal</span><span>{rp(sub)}</span></div>
            <div className="sr"><span>Ongkir{rute ? ` (${Math.ceil(rute.km)} km)` : ''}</span><span>{cara === 'antar' ? (rute ? rp(ongkir) : '—') : 'Gratis'}</span></div>
            <div className="sr t"><span>Total</span><span key={total} className="bump">{rp(total)}</span></div>
            {(salah || kurang > 0) && <p className="err">{salah || `Minimal pesanan ${SITE.minPesan} item, kurang ${kurang} lagi.`}</p>}
            <button className="btn full" onClick={kirim} disabled={kurang > 0}><Icon n="chat" />Kirim pesanan ke WhatsApp</button>
            <p className="note c">Tujuan: {SITE.waTampil}</p>
          </div>
          <div className="chat rv"><div className="h"><i />Pratinjau pesan di WhatsApp</div><div className="bb">{susun()}</div></div>
        </div>
      </div>
    </section>
  )
}
