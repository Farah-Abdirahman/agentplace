import styles from './Features.module.css'

const features = [
  { icon: '💬', bg: '#FEF3E2', title: 'Customer Support Agent', desc: 'Handles tickets, FAQs, order tracking, and returns — 24/7. Escalates to your team only when it truly matters.' },
  { icon: '📋', bg: '#EBF2FB', title: 'Back-Office Ops Agent', desc: 'Processes invoices, handles HR onboarding checklists, reconciles reports, and schedules follow-ups automatically.' },
  { icon: '🔗', bg: '#E8F4EE', title: 'Instant Integrations', desc: 'Connects to Shopify, Zendesk, Gmail, Slack, and QuickBooks. No code required — just authenticate and go.' },
  { icon: '📊', bg: '#FEE2E2', title: 'Live Dashboard', desc: 'See exactly what your agents are doing in real-time. Full audit trail, task history, and performance metrics.' },
  { icon: '🛡️', bg: '#F2E8D9', title: 'Human-in-the-Loop', desc: 'Set confidence thresholds. Anything the agent isn\'t sure about gets flagged for human review instantly.' },
  { icon: '⚙️', bg: '#F3E8FF', title: 'No Lock-in', desc: 'Month-to-month pricing. Pause or cancel any agent anytime. Your data is always yours — export it freely.' },
]

export default function Features() {
  return (
    <section id="features" className={styles.section}>
      <p className={styles.tag}>Why AgentPlace</p>
      <h2 className={styles.h2}>Like hiring a team,<br />without the overhead</h2>
      <p className={styles.sub}>Every agent is pre-trained, pre-tested, and ready to plug into your existing tools in minutes.</p>
      <div className={styles.grid}>
        {features.map(f => (
          <div key={f.title} className={styles.card}>
            <div className={styles.icon} style={{ background: f.bg }}>{f.icon}</div>
            <h3 className={styles.cardTitle}>{f.title}</h3>
            <p className={styles.cardDesc}>{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
