import { createRoot } from 'react-dom/client'
import { useState } from 'react'
import { Header, Footer } from './components/Layout.jsx'
import Hero from './components/Hero.jsx'
import { Services, Process, Pricing } from './components/Offer.jsx'
import { About, Podcast, Faq } from './components/Story.jsx'
import Examples from './components/Examples.jsx'
import Contact from './components/Contact.jsx'
import './styles.css'
function App() {
  const [butce, setButce] = useState('')
  return (<>
    <a className="skip" href="#icerik">İçeriğe geç</a>
    <Header />
    <main id="icerik"><Hero /><Services /><Examples /><Process /><Pricing onSelect={setButce} /><About /><Podcast /><Faq />
      <Contact butce={butce} setButce={setButce} /></main>
    <Footer />
  </>)
}
createRoot(document.getElementById('root')).render(<App />)
