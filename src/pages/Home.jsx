import Navbar from '../components/Navbar.jsx'
import Hero from '../components/Hero.jsx'
import Features from '../components/Features.jsx'
import DemoSection from '../components/DemoSection.jsx'
import Pricing from '../components/Pricing.jsx'
import Footer from '../components/Footer.jsx'
import styles from './Home.module.css'

const LOGOS = ['Bloomfield Co.', 'Maren Studio', 'Vestry & Co', 'Halfpoint', 'Oatly Supply']

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />

      <div className={styles.logos}>
        <div className={styles.logosInner}>
          <span className={styles.logoLabel}>Trusted by growing businesses</span>
          {LOGOS.map(l => <span key={l} className={styles.logoItem}>{l}</span>)}
        </div>
      </div>

      <Features />
      <DemoSection />
      <Pricing />
      <Footer />
    </>
  )
}
