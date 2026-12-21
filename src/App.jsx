import { useEffect, useRef, useState } from 'react'
import Landing from './pages/Landing'
import Owner from './pages/Owner'
import { MENU } from './data/menu'

const getRoute = () => location.hash.replace(/^#\/?/, '') || 'home'

export default function App() {
  const [route, setRoute] = useState(getRoute)
  const [cart, setCart] = useState({})
  const [toast, setToast] = useState('')
  const t = useRef()
  useEffect(() => {
    const f = () => { setRoute(getRoute()); window.scrollTo(0, 0) }
    window.addEventListener('hashchange', f)
    return () => window.removeEventListener('hashchange', f)
  }, [])
  const ubah = (id, d) => {
    setCart((c) => ({ ...c, [id]: Math.max(0, (c[id] || 0) + d) }))
    if (d > 0) { setToast(`${MENU.find((m) => m.id === id)?.nama} ditambahkan`); clearTimeout(t.current); t.current = setTimeout(() => setToast(''), 1800) }
  }
  if (route === 'owner') return <Owner />
  return (<><Landing cart={cart} ubah={ubah} /><div className={'toast' + (toast ? ' show' : '')} role="status">{toast}</div></>)
}
