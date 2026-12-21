import { useState } from 'react'
const IC = {
  search: <><circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" /></>,
  cart: <><path d="M3 4h2l2.4 11h10l2-8H6" /><circle cx="9" cy="19.5" r="1.3" /><circle cx="17" cy="19.5" r="1.3" /></>,
  play: <path d="M8 5l11 7-11 7z" fill="currentColor" />,
  arrow: <path d="M5 12h14m-5-5l5 5-5 5" />,
  bag: <path d="M5 8h14l-1 12H6zM9 8a3 3 0 016 0" />,
  pin: <><path d="M12 21s7-6 7-11a7 7 0 10-14 0c0 5 7 11 7 11z" /><circle cx="12" cy="10" r="2.5" /></>,
  chat: <path d="M4 5h16v11H9l-5 4z" />,
  lock: <><rect x="5" y="11" width="14" height="9" rx="2" /><path d="M8 11V8a4 4 0 018 0v3" /></>,
  clock: <><circle cx="12" cy="12" r="8" /><path d="M12 8v4l3 2" /></>,
  phone: <path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a1 1 0 01-1 1A16 16 0 014 5a1 1 0 011-1z" />,
  chev: <path d="M6 9l6 6 6-6" />,
  check: <path d="M5 13l4 4L19 7" />,
  gps: <><circle cx="12" cy="12" r="3" /><circle cx="12" cy="12" r="8" /><path d="M12 2v3M12 19v3M2 12h3M19 12h3" /></>,
  route: <><circle cx="6" cy="18" r="2" /><circle cx="18" cy="6" r="2" /><path d="M8 18h6a3 3 0 000-6h-4a3 3 0 010-6h6" /></>,
  back: <path d="M19 12H5m5-5l-5 5 5 5" />,
}
export const Icon = ({ n, s = 20 }) => (
  <svg className="i" width={s} height={s} viewBox="0 0 24 24">{IC[n]}</svg>
)
// Gambar dengan placeholder otomatis kalau src kosong atau gagal dimuat
export function Img({ src, alt, className = '', children }) {
  const [bad, setBad] = useState(!src)
  if (bad) return <div className={'ph ' + className}>{children || alt}</div>
  return <img className={className} src={src} alt={alt} onError={() => setBad(true)} />
}
export const CilorArt = () => (
  <svg viewBox="0 0 430 520" preserveAspectRatio="xMidYMax slice" className="cilorart">
    <defs><radialGradient id="ba" cx=".35" cy=".3"><stop offset="0" stopColor="#FFE3B0" /><stop offset=".6" stopColor="#E9A95B" /><stop offset="1" stopColor="#C77A2E" /></radialGradient></defs>
    <g stroke="#7A4A22" strokeWidth="5" strokeLinecap="round"><path d="M120 520L175 150M215 520V120M310 520L255 160" /></g>
    <g fill="url(#ba)">{[[165,190],[172,262],[180,334],[215,150],[215,222],[215,294],[262,200],[256,272],[250,344]].map(([x,y],k)=><circle key={k} cx={x} cy={y} r="34" />)}</g>
    <g stroke="#9B1C1C" strokeWidth="7" strokeLinecap="round" fill="none" opacity=".85"><path d="M150 180q15 14 32 4M158 252q15 14 32 4M166 324q15 14 32 4M200 140q15 14 32 4M200 212q15 14 32 4M200 284q15 14 32 4M248 190q15 14 32 4M242 262q15 14 32 4M236 334q15 14 32 4" /></g>
    <ellipse cx="215" cy="480" rx="150" ry="50" fill="#8E1414" opacity=".45" />
  </svg>
)
