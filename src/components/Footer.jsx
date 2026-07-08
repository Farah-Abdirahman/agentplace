import { Link } from 'react-router-dom'
import styles from './Footer.module.css'

export default function Footer() {
  return (
    <>
      <div className={styles.cta}>
        <h2 className={styles.ctaH2}>Ready to hire your first AI agent?</h2>
        <p className={styles.ctaP}>Join hundreds of businesses already saving 20+ hours a week with AgentPlace.</p>
        <Link to="/chat" className={styles.ctaBtn}>Try the agent free →</Link>
      </div>
      <footer className={styles.footer}>
        <a href="#" className={styles.logo}>Agent<span>Place</span></a>
        <p>© 2025 AgentPlace · Built for growing businesses</p>
        <p className={styles.note}>Demo prototype</p>
      </footer>
    </>
  )
}
