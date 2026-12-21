import { useEffect, useState } from 'react'
export function useReveal() {
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.setAttribute('data-in','1'); io.unobserve(e.target) } }), { rootMargin: '0px 0px -6% 0px', threshold: 0.05 })
    document.querySelectorAll('.rv').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}
export function useScrollSpy(ids) {
  const [aktif, setAktif] = useState(ids[0])
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setAktif(e.target.id)), { rootMargin: '-45% 0px -50% 0px' })
    ids.forEach((i) => { const el = document.getElementById(i); el && io.observe(el) })
    return () => io.disconnect()
  }, [])
  return aktif
}
export function useScrolled(px = 24) {
  const [s, setS] = useState(false)
  useEffect(() => { const f = () => setS(window.scrollY > px); f(); window.addEventListener('scroll', f, { passive: true }); return () => window.removeEventListener('scroll', f) }, [])
  return s
}
export const gulir = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
export function useVisible(id) {
  const [v, setV] = useState(false)
  useEffect(() => {
    const el = document.getElementById(id); if (!el) return
    const io = new IntersectionObserver(([e]) => setV(e.isIntersecting), { threshold: 0.15 })
    io.observe(el); return () => io.disconnect()
  }, [])
  return v
}
