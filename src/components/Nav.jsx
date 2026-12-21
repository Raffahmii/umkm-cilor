import { useState } from 'react'
import { SITE } from '../data/site'
import { Icon } from './ui'
import Logo from './Logo'
import { useScrolled, gulir } from '../hooks'

const LINK = [['home', 'Beranda'], ['menu', 'Menu'], ['pesan', 'Pesan'], ['faq', 'FAQ'], ['kontak', 'Kontak']]

export default function Nav({ jumlah, aktif }) {
  const sc = useScrolled(), [buka, setBuka] = useState(false)
  const pergi = (id) => { setBuka(false); gulir(id) }
  return (
    <nav className={'nav' + (sc ? ' sc' : '')}>
      <button className="logo" onClick={() => pergi('home')} aria-label="Ke atas"><Logo /><span><b>{SITE.nama}</b><small>{SITE.lokasiNama}</small></span></button>
      <ul className="links">{LINK.map(([id, t]) => <li key={id}><button className={aktif === id ? 'on' : ''} onClick={() => pergi(id)}>{t}</button></li>)}</ul>
      <button className="cart" onClick={() => pergi('pesan')} aria-label="Lihat pesanan"><Icon n="cart" /><i key={jumlah} className="bump">{jumlah}</i></button>
      <button className="btn nb" onClick={() => pergi('menu')}>Pesan sekarang</button>
      <button className={'cart burger' + (buka ? ' x' : '')} onClick={() => setBuka(!buka)} aria-label="Menu" aria-expanded={buka}><span /><span /><span /></button>
      <div className={'drawer' + (buka ? ' open' : '')}>{LINK.map(([id, t]) => <button key={id} className={aktif === id ? 'on' : ''} onClick={() => pergi(id)}>{t}</button>)}</div>
    </nav>
  )
}