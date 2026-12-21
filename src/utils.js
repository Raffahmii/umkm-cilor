import { SITE } from './data/site'
export const rp = (n) => (n ? 'Rp ' + n.toLocaleString('id-ID') : 'Rp —')
export const inBounds = (lat, lng) => {
  const [[s, w], [n, e]] = SITE.batasPeta
  return lat >= s && lat <= n && lng >= w && lng <= e
}
