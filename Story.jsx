import { config, podcast } from '../config.js'
export const About = () => (<section id="hakkimizda" className="wrap split">
  <div className="photo">{config.kurucuFoto ? <img src={config.kurucuFoto} alt="YUMAY CO. kurucusu Dilek Çakır Durak" loading="lazy" width="600" height="750" /> : <span>Kurucu fotoğrafı yakında</span>}</div>
  <div><h2>Teknolojiyi anlamak, insanı anlamakla başlar.</h2>
    <p>YUMAY CO., fikirleri ve ihtiyaçları işlevsel dijital çözümlere dönüştürmek amacıyla kuruldu.</p>
    <p>Ege Üniversitesi İletişim Fakültesi mezunu olan kurucumuz <strong>Dilek Çakır Durak</strong>; gazetecilik, web editörlüğü ve sosyal medya alanlarında edindiği deneyimi dijital üretimle bir araya getiriyor.</p>
    <p>Bir projeye yalnızca teknik açıdan değil, iletişim ve kullanıcı deneyimi açısından da yaklaşıyoruz. Çünkü bize göre iyi bir dijital ürün, önce doğru ihtiyacı anlamakla başlar.</p>
    <p>Her fikrin kendine özgü olduğuna inanıyor, her projeye bu anlayışla yaklaşıyoruz.</p></div></section>)
export const Podcast = () => (<section id="podcast" className="band dark"><div className="wrap"><h2>Biraz ilham, biraz cesaret.</h2>
  <p>Dijital dünyada üretmek, yeni başlangıçlar yapmak, kendine yatırım yapmak ve kendi yolunu çizmek üzerine kısa ses kayıtları.</p>
  <ul className="episodes">{podcast.map(b => <li key={b.ad}><h3>{b.ad}</h3>{b.spotify ? <a href={b.spotify} target="_blank" rel="noreferrer">Spotify'da dinle</a> : <span>Kayıt yakında</span>}</li>)}</ul></div></section>)
const sorular = [
  ['Bana özel bir uygulama geliştirebilir misiniz?', 'Evet. İlk görüşmede ihtiyacını dinliyor, uygulanabilirliğini ve kapsamını birlikte netleştiriyoruz.'],
  ['Uygulamamı telefonumdan kullanabilir miyim?', 'Web uygulamaları telefon tarayıcısında kullanılabilecek şekilde tasarlanabilir. Mağazada yayınlanan bir mobil uygulama gerekiyorsa bu ayrıca değerlendirilir.'],
  ['Verilerim nerede saklanacak?', 'Proje türüne göre değişir: veriler yalnızca cihazında ya da seçilen bir sunucu veya veritabanı hizmetinde tutulabilir. Saklama yeri, güvenlik önlemleri ve yedekleme planlama aşamasında projene özel belirlenir.'],
  ['Uygulamayı teslim aldıktan sonra destek alabilir miyim?', 'Evet. Paketlerde 3 ay destek ve her ay paketine göre 1, 2 veya 3 adet 30 dakikalık görüşme bulunur. Kullanılmayan görüşmeler sonraki döneme aktarılmaz.'],
  ['Paketler dışında özel teklif alabilir miyim?', 'Evet. Formdan projeni anlat; kapsamına göre ayrı bir teklif hazırlayalım.'],
  ['Alan adı ve hosting ücretleri pakete dahil mi?', 'Hayır. Alan adı, barındırma ve üçüncü taraf servis ücretleri ayrıca tekliflendirilir.'],
]
export const Faq = () => (<section id="sss" className="wrap narrow"><h2>Sıkça sorulan sorular</h2>
  {sorular.map(([s, c]) => <details key={s}><summary>{s}</summary><p>{c}</p></details>)}</section>)
