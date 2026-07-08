import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import ChatDemo from '../components/ChatDemo.jsx'
import styles from './ChatPage.module.css'

const CAPABILITIES = [
  { icon: '📦', label: 'Order tracking', desc: 'Real-time status on any order' },
  { icon: '💸', label: 'Refunds & returns', desc: 'Initiates and processes instantly' },
  { icon: '🚚', label: 'Shipping questions', desc: 'Carriers, delays, delivery windows' },
  { icon: '🧾', label: 'Billing & invoices', desc: 'Resends receipts, checks charges' },
]

export default function ChatPage() {
  // Live-feeling stats that tick up while you're on the page
  const [tasksToday, setTasksToday] = useState(1247)
  const [avgResponse, setAvgResponse] = useState(2.1)
  const [sessionMsgs, setSessionMsgs] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      // Simulate marketplace-wide activity
      if (Math.random() > 0.55) setTasksToday(t => t + Math.floor(Math.random() * 3) + 1)
      setAvgResponse(a => +(Math.max(1.6, Math.min(2.8, a + (Math.random() - 0.5) * 0.2))).toFixed(1))
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  // Count messages sent in this session by observing DOM changes would be hacky —
  // instead ChatDemo could accept an onMessage callback. Simple approach:
  useEffect(() => {
    const handler = () => setSessionMsgs(m => m + 1)
    window.addEventListener('agentplace:message', handler)
    return () => window.removeEventListener('agentplace:message', handler)
  }, [])

  return (
    <div className={styles.page}>
      <header className={styles.topBar}>
        <Link to="/" className={styles.logo}>Agent<span>Place</span></Link>
        <div className={styles.topBarRight}>
          <span className={styles.liveBadge}><span className={styles.liveDot} /> Live demo</span>
          <Link to="/" className={styles.backLink}>← Back to home</Link>
        </div>
      </header>

      <div className={styles.layout}>
        {/* SIDEBAR */}
        <aside className={styles.sidebar}>
          <div className={styles.agentProfile}>
            <div className={styles.bigAvatar}>🤖</div>
            <h2>Aria</h2>
            <p className={styles.role}>Customer Support Agent</p>
            <span className={styles.statusPill}>● Online now</span>
          </div>

          <div className={styles.statsGrid}>
            <div className={styles.statCard}>
              <div className={styles.statVal}>{tasksToday.toLocaleString()}</div>
              <div className={styles.statLabel}>Tickets handled today</div>
            </div>
            <div className={styles.statCard}>
              <div className={styles.statVal}>{avgResponse}s</div>
              <div className={styles.statLabel}>Avg response time</div>
            </div>
            <div className={styles.statCard}>
              <div className={styles.statVal}>94%</div>
              <div className={styles.statLabel}>Resolved without human</div>
            </div>
            <div className={styles.statCard}>
              <div className={styles.statVal}>4.9★</div>
              <div className={styles.statLabel}>Customer rating</div>
            </div>
          </div>

          <div className={styles.capsSection}>
            <h3 className={styles.capsTitle}>What Aria can do</h3>
            {CAPABILITIES.map(c => (
              <div key={c.label} className={styles.capRow}>
                <span className={styles.capIcon}>{c.icon}</span>
                <div>
                  <div className={styles.capLabel}>{c.label}</div>
                  <div className={styles.capDesc}>{c.desc}</div>
                </div>
              </div>
            ))}
          </div>

          <div className={styles.ctaBox}>
            <p>Want an agent like Aria for your business?</p>
            <Link to="/#pricing" className={styles.ctaBtn}>See pricing →</Link>
          </div>
        </aside>

        {/* CHAT */}
        <main className={styles.chatArea}>
          <div className={styles.chatIntro}>
            <h1>Test drive a real AI support agent</h1>
            <p>Ask Aria anything a customer would — order status, refunds, shipping. This is live AI, not scripted.</p>
          </div>
          <ChatDemo fullHeight />
        </main>
      </div>
    </div>
  )
}
