import { useState } from 'react'
import { config } from '../config.js'
const links = [['hizmetler','Hizmetler'],['ornekler','Örnekler'],['surec','Süreç'],['paketler','Paketler'],['hakkimizda','Hakkımızda'],['podcast','Podcast'],['sss','SSS']]
export const Logo = () => <a href="#top" className="logo">YUMAY CO.<small>DIGITAL CREATIVE STUDIO</small></a>
export function Header() {
  const [open, setOpen] = useState(false)
  return (<header id="top"><div className="wrap bar"><Logo />
    <button className="menu" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>{open ? 'Kapat' : 'Menü'}</button>
    <nav id="nav" className={open ? 'open' : ''} aria-label="Ana menü" onClick={() => setOpen(false)}>
      {links.map(([id, ad]) => <a key={id} href={'#' + id}>{ad}</a>)}
      <a className="btn" href="#iletisim">Projeni Anlat</a></nav></div></header>)
}
export function Social() {
  const dolu = Object.entries(config.sosyal).filter(([, u]) => u)
  return dolu.length ? <ul>{dolu.map(([ad, u]) => <li key={ad}><a href={u} target="_blank" rel="noreferrer">{ad}</a></li>)}</ul> : <p>Sosyal medya hesaplarımız yakında.</p>
}
export function Footer() {
  return (<footer><div className="wrap cols">
    <div><Logo /><p>Her fikre özel bir dijital çözüm.</p></div>
    <ul>{links.map(([id, ad]) => <li key={id}><a href={'#' + id}>{ad}</a></li>)}</ul>
    <div>{config.email ? <p><a href={'mailto:' + config.email}>{config.email}</a></p> : <p><a href="#iletisim">Bize formdan ulaş</a></p>}
      {config.telefon && <p><a href={'tel:' + config.telefon.replace(/\s/g, '')}>{config.telefon}</a></p>}<Social /></div>
    <ul><li><a href="/gizlilik.html">Gizlilik</a></li><li><a href="/kvkk.html">KVKK</a></li></ul>
  </div><p className="wrap copy">© 2026 YUMAY CO. Tüm hakları saklıdır.</p></footer>)
}
