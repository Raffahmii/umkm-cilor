import { useState } from 'react'
import { SITE } from '../data/site'

// Logo dari public/images/logo.jpeg. Kalau file belum ada, tampil huruf M sebagai cadangan.
export default function Logo({ size = 40 }) {
  const [bad, setBad] = useState(false)
  if (bad) return <span className="mk" style={{ width: size, height: size }}>M</span>
  return <img className="logoimg" src={SITE.logo} alt="Logo Mang Cilor" width={size} height={size} onError={() => setBad(true)} />
}