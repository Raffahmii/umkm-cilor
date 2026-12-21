import { useEffect, useState } from 'react'
import { SITE } from '../data/site'
import { Icon } from '../components/ui'

// Tampilan kerangka dashboard (belum ada data). Isi tiap menu didefinisikan sebagai data di bawah.
const TABS = [
  { id: 'ringkasan', t: 'Ringkasan' }, { id: 'catat', t: 'Catat penjualan' }, { id: 'input', t: 'Input akuntansi' },
  { id: 'laporan', t: 'Laporan akuntansi' }, { id: 'data', t: 'Data penjualan' },
]
const KPI = ['Penjualan periode ini', 'Laba bersih', 'Kas tersedia', 'Status kesehatan bisnis']
const FORM = {
  catat: { judul: 'Catat penjualan langsung', sub: 'Isi setelah pesanan pembeli yang datang langsung selesai dan dibayar.', grup: [['Penjualan', ['Menu', 'Jumlah', 'Metode bayar']]] },
  input: { judul: 'Input akuntansi', sub: 'Isi data terbaru, laporan dihitung otomatis.', grup: [['Laba rugi', ['Pendapatan', 'COGS / biaya langsung', 'Beban operasional']], ['Neraca', ['Kas', 'Piutang', 'Stok', 'Utang lancar', 'Ekuitas']], ['Biaya', ['Biaya tetap per bulan', 'Biaya variabel per porsi', 'Harga jual rata-rata']]] },
}
const LAPORAN = [['Laba rugi', ['Revenue', 'COGS', 'Gross profit', 'Beban operasional', 'Net profit']], ['Neraca', ['Aset', 'Liabilitas', 'Ekuitas']], ['Arus kas', ['Kas masuk', 'Kas keluar', 'Saldo kas']], ['Rasio dan titik impas', ['Current ratio', 'Quick ratio', 'Gross / net margin', 'BEP (porsi per bulan)']]]

export default function Owner() {
  const [tab, setTab] = useState('ringkasan'), [rentang, setRentang] = useState('Hari')
  const ok = (() => { try { return !!sessionStorage.getItem('owner_ok') } catch { return false } })()
  useEffect(() => { if (!ok) location.hash = '#/' }, [ok])
  if (!ok) return null
  const keluar = () => { try { sessionStorage.removeItem('owner_ok') } catch {} ; location.hash = '#/' }
  const Form = FORM[tab]
  return (
    <div className="shell">
      <aside className="side">
        <div className="logo"><span className="mk">M</span><span><b>{SITE.nama}</b><small>Dashboard pemilik</small></span></div>
        {TABS.map((x) => <button key={x.id} className={tab === x.id ? 'on' : ''} onClick={() => setTab(x.id)}>{x.t}</button>)}
        <button className="exit" onClick={keluar}><Icon n="back" s={16} />Keluar</button>
      </aside>
      <main className="dmain" key={tab}>
        <h2>{Form ? Form.judul : TABS.find((x) => x.id === tab).t}</h2>
        {Form && <p className="sub">{Form.sub}</p>}
        {(tab === 'ringkasan' || tab === 'data') && (<>
          {tab === 'data' && <div className="tabs">{['Hari', 'Minggu', 'Bulan'].map((r) => <button key={r} className={rentang === r ? 'on' : ''} onClick={() => setRentang(r)}>{r}</button>)}</div>}
          <div className="kpis">{(tab === 'data' ? ['Total pesanan', 'Pendapatan', 'Menu terlaris', 'Website vs langsung'] : KPI).map((k) => <div className="card kpi" key={k}><div className="v">—</div><div className="l">{k}</div></div>)}</div>
          <div className="chart">Grafik {tab === 'data' ? 'tren penjualan' : 'penjualan'}</div>
          {tab === 'data' && <div className="card" style={{ marginTop: 16 }}>{['Waktu', 'Sumber', 'Pesanan', 'Total'].map((h) => <span className="th" key={h}>{h}</span>)}{[0, 1, 2].map((r) => <div className="tr" key={r}>{[0, 1, 2, 3].map((c) => <i key={c} />)}</div>)}</div>}
        </>)}
        {Form && (<><div className="fgrid">{Form.grup.map(([g, fs]) => <div className="card" key={g}><h3>{g}</h3>{fs.map((f) => <label className="f" key={f}>{f}<input inputMode="numeric" /></label>)}</div>)}</div><button className="btn" style={{ marginTop: 18 }}>{tab === 'catat' ? 'Simpan penjualan' : 'Hitung dan buat laporan'}</button></>)}
        {tab === 'laporan' && <div className="fgrid">{LAPORAN.map(([g, rs]) => <div className="card" key={g}><h3>{g}</h3>{rs.map((r, k) => <div className={'sr' + (k === rs.length - 1 ? ' t' : '')} key={r}><span>{r}</span><span>—</span></div>)}</div>)}</div>}
      </main>
    </div>
  )
}
