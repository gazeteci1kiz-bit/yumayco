import { useState } from 'react'
const hizmetler = [
  ['Kişisel Dijital Uygulamalar', 'Öğrenciler, bireysel kullanıcılar ve kişisel projeler için takip, planlama, bütçe, alışkanlık ve organizasyon uygulamaları.', 'Örnek: ALES ve YDS çalışma takibi, alışkanlık takibi, ders planlayıcı, harcama takibi.', 'M12 12a4 4 0 100-8 4 4 0 000 8zM4 21c1-5 15-5 16 0'],
  ['İşletmelere Özel Uygulamalar', 'Küçük işletmeler, serbest çalışanlar ve girişimciler için müşteri, sipariş, randevu ve iş takip sistemleri.', 'Örnek: randevu defteri, sipariş panosu, müşteri listesi.', 'M4 9h16v11H4zM9 9V5h6v4M4 14h16'],
  ['Özel Dijital Projeler', 'Standart çözümlerin yeterli olmadığı durumlarda, ihtiyaca göre sıfırdan tasarlanan web uygulamaları ve dijital araçlar.', 'Kapsamı ilk görüşmede birlikte çıkarır, ayrıca tekliflendiririz.', 'M12 3v18M3 12h18M6 6l12 12M18 6L6 18'],
]
export function Services() {
  const [acik, setAcik] = useState(null)
  return (<section id="hizmetler" className="wrap"><h2>İhtiyacına özel, sana ait dijital çözümler.</h2>
    <div className="grid three">{hizmetler.map(([ad, metin, detay, yol], i) => <article className="card" key={ad}>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d={yol} /></svg><h3>{ad}</h3><p>{metin}</p>
      {acik === i && <p id={'detay' + i}>{detay}</p>}
      <button className="link" aria-expanded={acik === i} aria-controls={'detay' + i} onClick={() => setAcik(acik === i ? null : i)}>{acik === i ? 'Detayları Gizle' : 'Detayları Gör'}</button></article>)}</div></section>)
}
const adimlar = [
  ['Tanışalım', 'İhtiyacını dinliyor, fikrini ve beklentilerini anlamak için bir saatlik çevrim içi görüşme gerçekleştiriyoruz.'],
  ['Planlayalım', 'Projenin kapsamını, özelliklerini, teslim sürecini ve fiyatını birlikte netleştiriyoruz.'],
  ['Geliştirelim', 'Uygulamanı geliştiriyor, belirlenen revizyon hakları kapsamında geri bildirimlerini değerlendiriyoruz.'],
  ['Teslim Edelim', 'Projenin teslimini yapıyor, belirlenen üç aylık destek süresince uygulamanın kullanımına ve ihtiyaç duyulan güncellemelere yardımcı oluyoruz.'],
]
export const Process = () => (<section id="surec" className="band"><div className="wrap"><h2>Bir fikirden çalışan bir ürüne.</h2>
  <ol className="steps">{adimlar.map(([ad, m], i) => <li key={ad}><span>0{i + 1}</span><h3>{ad}</h3><p>{m}</p></li>)}</ol></div></section>)
const paketler = [['PERSONAL', '4.000', 3, 1], ['PROFESSIONAL', '8.000', 6, 2], ['PREMIUM', '12.000', 10, 3]]
export const Pricing = ({ onSelect }) => (<section id="paketler" className="wrap"><h2>İhtiyacına uygun paketi seç.</h2>
  <div className="grid three">{paketler.map(([ad, fiyat, rev, ay]) => <article key={ad} className={'card' + (ay === 2 ? ' featured' : '')}>
    <h3>{ad}</h3>{ay === 2 && <em>Öne çıkan paket</em>}<p className="price">{fiyat} TL</p>
    <ul><li>1 saatlik ilk çevrim içi ihtiyaç görüşmesi</li><li>Geliştirme sürecinde {rev} revizyon görüşmesi</li><li>3 ay teslim sonrası destek</li><li>Her ay {ay} adet 30 dakikalık destek/güncelleme görüşmesi</li><li>Toplam {ay * 3} teslim sonrası görüşme</li></ul>
    <a className="btn" href="#iletisim" onClick={() => onSelect(`${ad} (${fiyat} TL)`)}>{ad} paketini seç</a></article>)}</div>
  <p className="note">Revizyon görüşmeleri geliştirme aşamasına, destek görüşmeleri ise teslim sonrası üç aylık döneme aittir. Bu iki hak birbirinden ayrıdır. Yeni özellikler, kapsam dışı modüller, alan adı, barındırma ve üçüncü taraf servis ücretleri ayrıca tekliflendirilir. Kullanılmayan görüşmeler sonraki döneme aktarılmaz.</p>
  <div className="row ask"><p>Hangi paketin sana uygun olduğunu bilmiyor musun? Birlikte belirleyelim.</p><a className="btn ghost" href="#iletisim" onClick={() => onSelect('Emin değilim')}>İletişime geç</a></div></section>)
