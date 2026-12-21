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

// Progress scroll dengan easing: nilai --p mengejar posisi scroll secara halus (bukan loncat).
export function useScrollProgress() {
  useEffect(() => {
    const root = document.documentElement
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let cur = 0, target = 0, raf = 0
    const read = () => {
      const max = root.scrollHeight - window.innerHeight
      target = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0
    }
    const tick = () => {
      cur += (target - cur) * (reduce ? 1 : 0.12)
      if (Math.abs(target - cur) < 0.0004) cur = target
      root.style.setProperty('--p', cur.toFixed(4))
      raf = cur !== target ? requestAnimationFrame(tick) : 0
    }
    const update = () => { read(); if (!raf) raf = requestAnimationFrame(tick) }
    root.classList.add('has-progress')
    read(); cur = target; root.style.setProperty('--p', cur.toFixed(4))
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    const ro = new ResizeObserver(update); ro.observe(document.body)
    return () => {
      window.removeEventListener('scroll', update); window.removeEventListener('resize', update)
      ro.disconnect(); cancelAnimationFrame(raf); root.classList.remove('has-progress'); root.style.removeProperty('--p')
    }
  }, [])
}