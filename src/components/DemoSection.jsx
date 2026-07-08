import { useState } from 'react'
import ChatDemo from './ChatDemo.jsx'
import TaskDashboard from './TaskDashboard.jsx'
import { Link } from 'react-router-dom'
import styles from './DemoSection.module.css'

const TABS = [
  { key: 'chat', label: '💬 Support Agent' },
  { key: 'dashboard', label: '📋 Ops Dashboard' },
]

export default function DemoSection() {
  const [active, setActive] = useState('chat')

  return (
    <section id="demo" className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.header}>
          <p className={styles.tag}>Live prototype</p>
          <h2 className={styles.h2}>Try it yourself</h2>
          <p className={styles.sub}>This is a real working demo — not a mockup. Type anything, or <Link to="/chat" className={styles.fullLink}>open the full agent experience →</Link></p>
        </div>

        <div className={styles.tabBar}>
          {TABS.map(t => (
            <button
              key={t.key}
              className={`${styles.tab} ${active === t.key ? styles.activeTab : ''}`}
              onClick={() => setActive(t.key)}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className={styles.panel}>
          {active === 'chat' ? <ChatDemo /> : <TaskDashboard />}
        </div>
      </div>
    </section>
  )
}
