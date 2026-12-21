import { useState } from 'react'
import { SITE } from '../data/site'
import { MENU } from '../data/menu'
import { Icon, Img } from '../components/ui'
import Logo from '../components/Logo'
import Nav from '../components/Nav'
import KodeModal from '../components/KodeModal'
import OrderSection from '../components/OrderSection'
import { rp } from '../utils'
import { gulir, useReveal, useScrollSpy, useVisible, useScrollProgress } from '../hooks'

const TICK = ['Pesan lewat website', 'Antar atau ambil sendiri', 'Ongkir dihitung lewat peta', 'Langsung ke WhatsApp', 'Cilor hangat setiap hari']

export default function Landing({ cart, ubah }) {
  const [buka, setBuka] = useState(-1), [kode, setKode] = useState(false)
  const lihatPesan = useVisible('pesan'), lihatSum = useVisible('ringkasan')
  const kurang = Math.max(0, SITE.minPesan - Object.values(cart).reduce((a, b) => a + b, 0))
  const jumlah = Object.values(cart).reduce((a, b) => a + b, 0)
  const total = MENU.reduce((a, m) => a + m.harga * (cart[m.id] || 0), 0)
  const aktif = useScrollSpy(['home', 'menu', 'pesan', 'faq', 'kontak'])
  useReveal()
  useScrollProgress()

  return (
    <>
      <header className="hero" id="home">
        <Nav jumlah={jumlah} aktif={aktif} />
        <svg className="wave" viewBox="0 0 1440 400" preserveAspectRatio="none" aria-hidden="true">
          <defs><linearGradient id="wf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F3D6D1" stopOpacity=".7" /><stop offset="1" stopColor="#FBF8F7" stopOpacity="0" /></linearGradient></defs>
          <path d="M0,260 C180,150 330,90 520,140 C760,205 900,170 1100,120 C1250,85 1360,110 1440,130 L1440,400 L0,400 Z" fill="url(#wf)" />
          <path d="M0,260 C180,150 330,90 520,140 C760,205 900,170 1100,120 C1250,85 1360,110 1440,130" fill="none" stroke="#E8C4BF" strokeWidth="3" vectorEffect="non-scaling-stroke" />
        </svg>
        <div className="hero-c">
          <span className="badge"><i />Buka setiap hari, {SITE.jamPendek}</span>
          <h1>Pesan <em>Cilor Hangat</em> Tanpa Ribet.</h1>
          <p>Pilih menu favoritmu, tentukan <b>diantar</b> atau <b>ambil sendiri</b>, lalu kirim pesanan dengan satu tombol. Melayani {SITE.kecamatan.slice(0, -1).join(', ')}, dan {SITE.kecamatan[SITE.kecamatan.length - 1]}.</p>
          <div className="bt">
            <button className="btn" onClick={() => gulir('menu')}>Mulai Pesan <Icon n="arrow" /></button>
            <button className="btn g" onClick={() => gulir('cara')}><Icon n="bag" s={18} />Cara Pesan</button>
          </div>
          <div className="stats">
            <div className="stc s1"><span className="c"><Icon n="clock" /></span><div><small>Jam buka</small><b>{SITE.jamPendek}</b></div></div>
            <div className="stc s2"><span className="c"><Icon n="route" /></span><div><small>Ongkir</small><b>{rp(SITE.ongkirPerKm)} / km</b></div></div>
            <div className="stc s3"><span className="c"><Icon n="bag" /></span><div><small>Minimal pesan</small><b>{SITE.minPesan} item</b></div></div>
            <div className="stc s4"><span className="c"><Icon n="pin" /></span><div><small>Area layanan</small><b>{SITE.kecamatan.length} kecamatan</b></div></div>
          </div>
        </div>
      </header>

      <div className="ticker" aria-hidden="true"><div className="tk">{[0, 1].map((k) => <div className="tkg" key={k}>{TICK.map((t) => <span key={t + k}><i />{t}</span>)}</div>)}</div></div>

      <section className="band" id="cara"><div className="w steps">
        {SITE.langkah.map((s, k) => (
          <div className="stp rv" style={{ '--dl': k * 0.1 + 's' }} key={s.judul}><div className="ic"><Icon n={s.ikon} /></div><div><b>{s.judul}</b><span>{s.teks}</span></div></div>
        ))}
      </div></section>

      <section className="w sec" id="menu">
        <div className="hd rv"><h2>Menu {SITE.nama}</h2><p>Pilih favoritmu, lalu atur jumlahnya.</p></div>
        <div className="menu">
          {MENU.map((m, k) => (
            <div className="mc rv" style={{ '--dl': k * 0.07 + 's' }} key={m.id}>
              <div className="mw"><Img src={m.gambar} alt={m.nama} className="mimg">foto menu</Img></div>
              <small>{m.kategori}</small><b>{m.nama}</b><div className="p">{rp(m.harga)}</div>
              {cart[m.id] ? (
                <div className="qty"><button onClick={() => ubah(m.id, -1)} aria-label="Kurangi">−</button><span key={cart[m.id]} className="bump">{cart[m.id]}</span><button onClick={() => ubah(m.id, 1)} aria-label="Tambah">+</button></div>
              ) : (
                <button className="a" onClick={() => ubah(m.id, 1)}><Icon n="cart" s={16} />Tambah</button>
              )}
            </div>
          ))}
        </div>
      </section>

      <OrderSection cart={cart} ubah={ubah} />

      <section className="w sec why">
        <div className="rv"><h2>Lebih mudah untuk kamu yang memesan</h2><p>Tidak perlu bertanya satu-satu. Semua terisi sekali, langsung terkirim.</p><button className="btn" onClick={() => gulir('menu')}>Mulai pesan</button></div>
        <div className="cards">
          {SITE.alasan.map((a, k) => (
            <div className={'cd rv' + (a.gelap ? ' dk' : '')} style={{ '--dl': k * 0.08 + 's' }} key={a.judul}><div className="ic"><Icon n={a.ikon} /></div><b>{a.judul}</b><span>{a.teks}</span></div>
          ))}
        </div>
      </section>

      <section className="w sec" id="faq">
        <div className="hd rv"><h2>Pertanyaan yang sering muncul</h2></div>
        <div className="faq">
          {SITE.faq.map((f, k) => (
            <div className={'q rv' + (buka === k ? ' open' : '')} style={{ '--dl': k * 0.05 + 's' }} key={f.q}>
              <button onClick={() => setBuka(buka === k ? -1 : k)} aria-expanded={buka === k}>{f.q}<span><Icon n="chev" /></span></button>
              <div className="ans"><div><p>{f.a}</p></div></div>
            </div>
          ))}
        </div>
      </section>

      <footer className="ft" id="kontak"><div className="w">
        <div className="fg">
          <div><div className="logo"><Logo size={46} /><span><b>{SITE.nama}</b><small>{SITE.lokasiNama}</small></span></div><p>Cilor hangat yang pesanannya rapi, dari website langsung ke WhatsApp.</p><a href={`https://wa.me/${SITE.wa}`} className="btn w2"><Icon n="chat" />Chat WhatsApp</a></div>
          <div><h4>Jelajahi</h4><ul><li><button onClick={() => gulir('menu')}>Menu</button></li><li><button onClick={() => gulir('pesan')}>Pesan</button></li><li><button onClick={() => gulir('faq')}>Pertanyaan umum</button></li></ul></div>
          <div><h4>Hubungi kami</h4>
            <div className="ci"><Icon n="pin" />{SITE.wilayah}</div>
            <div className="ci"><Icon n="phone" />{SITE.waTampil}</div>
            <div className="ci"><Icon n="clock" />{SITE.jamBuka}</div></div>
        </div>
        <div className="fb"><span>© 2026 {SITE.nama}. Semua hak dilindungi.</span><button className="lk" onClick={() => setKode(true)}><Icon n="lock" s={16} />Khusus pemilik</button></div>
      </div></footer>

      <div className={'cartbar' + (jumlah > 0 && !lihatSum ? ' show' : '')}>
        <div><b>{jumlah} item</b><small>{kurang ? `Minimal ${SITE.minPesan}, kurang ${kurang} lagi` : total ? rp(total) : 'Siap dipesan'}</small></div>
        {kurang
          ? <button className="btn" onClick={() => gulir('menu')}>Tambah menu</button>
          : <button className="btn" onClick={() => gulir(lihatPesan ? 'ringkasan' : 'pesan')}>{lihatPesan ? 'Ke ringkasan' : 'Lanjut pesan'} <Icon n="arrow" /></button>}
      </div>
      {kode && <KodeModal onTutup={() => setKode(false)} />}
    </>
  )
}