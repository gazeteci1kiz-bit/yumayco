export default function Hero() {
  return (<section className="hero wrap">
    <div><h1>Fikrini anlat.<br />Dijital çözümünü birlikte oluşturalım.</h1>
      <p>YUMAY CO., kişilerin ve işletmelerin ihtiyaçlarına özel web uygulamaları ve dijital çözümler geliştirir. Her proje bir fikirle başlar, birlikte gerçeğe dönüşür.</p>
      <div className="row"><a className="btn" href="#iletisim">Projeni Anlat</a><a className="btn ghost" href="#hizmetler">Hizmetlerimizi Keşfet</a></div></div>
    <div className="collage" role="img" aria-label="Takvim, görev listesi, bütçe kartı ve gösterge panelinden oluşan örnek uygulama arayüzleri">
      <div className="ui cal"><b>Takvim</b><div className="days">{Array.from({ length: 28 }, (_, i) => <i key={i} className={[4, 11, 17].includes(i) ? 'on' : ''}>{i + 1}</i>)}</div></div>
      <div className="ui todo"><b>Bugün</b><span className="done">Taslağı gönder</span><span>Randevuyu onayla</span><span>Siparişi hazırla</span></div>
      <div className="ui money"><b>Aylık bütçe</b><strong>%64</strong><div className="meter"><i /></div></div>
      <div className="ui dash"><b>Haftalık özet</b><div className="chart">{[40, 65, 50, 85, 60, 100].map((h, i) => <i key={i} style={{ height: h + '%' }} />)}</div></div>
    </div></section>)
}
