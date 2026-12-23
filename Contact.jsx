import { useState } from 'react'
import { config } from '../config.js'
import { Social } from './Layout.jsx'
const Select = ({ label, name, options, ...p }) => <label>{label}<select name={name} required {...p}><option value="">Seç</option>{options.map(o => <option key={o}>{o}</option>)}</select></label>
export default function Contact({ butce, setButce }) {
  const [durum, setDurum] = useState('')
  async function gonder(e) {
    e.preventDefault()
    const form = e.currentTarget
    setDurum('gonderiliyor')
    try {
      if (import.meta.env.DEV) throw new Error('yerel')
      const res = await fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams(new FormData(form)).toString() })
      if (!res.ok) throw new Error(res.status)
      form.reset(); setButce(''); setDurum('tamam')
    } catch (err) { setDurum(err.message === 'yerel' ? 'yerel' : 'hata') }
  }
  const mesaj = { tamam: 'Talebin gönderildi. Teşekkürler!', hata: 'Talep gönderilemedi. Bağlantını kontrol edip tekrar dene; yazdıkların formda duruyor.', yerel: 'Form yalnızca Netlify üzerinde yayınlanınca çalışır. Talep gönderilmedi.' }[durum]
  return (<section id="iletisim" className="band"><div className="wrap split">
    <div><h2>Aklındaki projeyi birlikte hayata geçirelim.</h2><p>Fikrini anlat, gerisini birlikte tasarlayalım.</p><Social /></div>
    <form name="proje-talebi" onSubmit={gonder}>
      <input type="hidden" name="form-name" value="proje-talebi" />
      <p hidden><input name="bot-field" tabIndex="-1" /></p>
      <label>Ad soyad<input name="adsoyad" autoComplete="name" required /></label>
      <label>E-posta<input name="eposta" type="email" autoComplete="email" required /></label>
      <label>Telefon (isteğe bağlı)<input name="telefon" type="tel" autoComplete="tel" /></label>
      <Select label="Proje türü" name="proje-turu" options={['Kişisel uygulama', 'İşletme uygulaması', 'Özel dijital proje']} />
      <label className="full">Proje hakkında kısa açıklama<textarea name="aciklama" rows="4" required /></label>
      <Select label="Tahmini bütçe" name="butce" value={butce} onChange={e => setButce(e.target.value)} options={['PERSONAL (4.000 TL)', 'PROFESSIONAL (8.000 TL)', 'PREMIUM (12.000 TL)', 'Özel teklif', 'Emin değilim']} />
      <Select label="İletişim tercihi" name="iletisim-tercihi" options={['E-posta', 'Telefon', 'Çevrim içi görüşme']} />
      <label className="full check"><input type="checkbox" name="kvkk-okundu" required /><span><a href="/kvkk.html" target="_blank">KVKK Aydınlatma Metni</a>’ni okudum.</span></label>
      {config.acikRizaMetni && <label className="full check"><input type="checkbox" name="acik-riza" /><span>{config.acikRizaMetni}</span></label>}
      <button className="btn full" disabled={durum === 'gonderiliyor'}>{durum === 'gonderiliyor' ? 'Gönderiliyor…' : 'Talebi gönder'}</button>
      <p className="full" role="status">{mesaj}</p>
    </form></div></section>)
}
