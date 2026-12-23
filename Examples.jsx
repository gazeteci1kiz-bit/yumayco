const gunler = ['Pt', 'Sa', 'Ça', 'Pe', 'Cu', 'Ct', 'Pz']
export default function Examples() {
  return (<section id="ornekler" className="wrap narrow">
    <h2>Neler yapabiliriz?</h2>
    <p>Aşağıdakiler fikir vermesi için hazırlanmış örnek ekranlardır.</p>
    <div className="collage" role="img" aria-label="Örnek uygulamalar: ALES hazırlık takibi, YDS kelime çalışması, alışkanlık takibi ve randevu listesi">
      <div className="ui ales"><b>ALES takip</b><strong>%68</strong><span>Sayısal ve sözel konu ilerlemesi</span><div className="meter"><i /></div></div>
      <div className="ui yds"><b>YDS kelime</b><strong>improve</strong><span>geliştirmek</span><span>Bugün 18 / 25 kelime</span></div>
      <div className="ui habit"><b>Alışkanlık takibi</b>{['Su iç', '20 sayfa oku', 'Yürüyüş'].map((a, s) => <div className="hrow" key={a}><span>{a}</span>{gunler.map((g, i) => <i key={g} className={(i + s) % 3 !== 2 ? 'on' : ''}>{g}</i>)}</div>)}</div>
      <div className="ui randevu"><b>Randevular</b><span>10.00 Tanışma görüşmesi</span><span>14.30 Sipariş teslimi</span></div>
    </div>
  </section>)
}
