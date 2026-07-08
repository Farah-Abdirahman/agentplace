import { Link } from 'react-router-dom'
import styles from './Hero.module.css'

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.copy}>
        <div className={styles.badge}>
          <span className={styles.dot} />
          Now in early access
        </div>
        <h1 className={styles.h1}>
          AI agents that <em>actually</em> run your ops
        </h1>
        <p className={styles.sub}>
          Rent ready-made AI agents for customer support and back-office tasks.
          No engineers needed — just plug in and let them work.
        </p>
        <div className={styles.ctas}>
          <Link to="/chat" className={styles.btnPrimary}>Talk to a live agent →</Link>
          <a href="#pricing" className={styles.btnOutline}>View pricing</a>
        </div>
        <p className={styles.trust}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
          </svg>
          SOC 2 compliant · No setup fee · Cancel anytime
        </p>
      </div>

      <div className={styles.visual}>
        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <div className={styles.avatar}>🤖</div>
            <div>
              <h4>Support Agent</h4>
              <p className={styles.online}>● Online now</p>
            </div>
            <span className={styles.statusDot} />
          </div>
          <div className={styles.bubbleAgent}>Hi! I'm your AgentPlace assistant. How can I help? 👋</div>
          <div className={styles.bubbleUser}>Where's my order #4821?</div>
          <div className={styles.bubbleAgent}>
            Order #4821 shipped yesterday via UPS — arrives <strong>Thursday by 8pm</strong>. Want me to send tracking to your email?
          </div>
          <div className={styles.typing}>
            <span /><span /><span />
          </div>
        </div>
        <div className={`${styles.floatBadge} ${styles.topRight}`}>⚡ 2.1s avg response</div>
        <div className={`${styles.floatBadge} ${styles.bottomLeft}`}>✅ 94% resolved without human</div>
      </div>
    </section>
  )
}
