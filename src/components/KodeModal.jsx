import { useEffect, useRef, useState } from 'react'
import { KODE_AKSES } from '../config/akses'
import { Icon } from './ui'

export default function KodeModal({ onTutup }) {
  const [kode, setKode] = useState(''), [salah, setSalah] = useState(0), ref = useRef()
  useEffect(() => {
    ref.current?.focus()
    const f = (e) => e.key === 'Escape' && onTutup()
    window.addEventListener('keydown', f); document.body.style.overflow = 'hidden'
    return () => { window.removeEventListener('keydown', f); document.body.style.overflow = '' }
  }, [])
  const masuk = (e) => {
    e.preventDefault()
    if (kode === KODE_AKSES) { try { sessionStorage.setItem('owner_ok', '1') } catch {} ; onTutup(); location.hash = '#/owner' }
    else { setSalah((n) => n + 1); setKode('') }
  }
  return (
    <div className="mbg" onMouseDown={(e) => e.target === e.currentTarget && onTutup()}>
      <form className={'modal' + (salah ? ' shake' : '')} key={salah} onSubmit={masuk} role="dialog" aria-modal="true" aria-label="Kode akses pemilik">
        <button type="button" className="mx" onClick={onTutup} aria-label="Tutup">×</button>
        <span className="pl big"><Icon n="lock" s={26} /></span>
        <h3>Khusus pemilik</h3>
        <p className="sub">Masukkan kode untuk membuka akuntansi dan data penjualan.</p>
        <input ref={ref} type="password" value={kode} onChange={(e) => setKode(e.target.value)} placeholder="Kode akses" autoComplete="off" />
        {salah > 0 && <p className="err">Kode salah. Coba lagi.</p>}
        <button className="btn full" type="submit">Buka dashboard</button>
      </form>
    </div>
  )
}
