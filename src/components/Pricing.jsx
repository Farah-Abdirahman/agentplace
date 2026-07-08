import styles from './Pricing.module.css'

const plans = [
  {
    name: 'Starter',
    price: '$49',
    per: '/mo',
    desc: 'For small teams testing the waters.',
    features: ['1 AI agent', '500 tasks / month', 'Email + chat support', 'Shopify integration', 'Basic analytics'],
    cta: 'Get started',
    featured: false,
  },
  {
    name: 'Growth',
    price: '$199',
    per: '/mo',
    desc: 'For teams ready to automate seriously.',
    features: ['5 AI agents', 'Unlimited tasks', 'Custom workflows', 'All integrations', 'Priority support'],
    cta: 'Start free trial',
    featured: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    per: '',
    desc: 'For teams that need it all.',
    features: ['Unlimited agents', 'SLA guarantees', 'Dedicated infra', 'White-label option', 'Onboarding support'],
    cta: 'Talk to us',
    featured: false,
  },
]

export default function Pricing() {
  return (
    <section id="pricing" className={styles.section}>
      <p className={styles.tag}>Simple pricing</p>
      <h2 className={styles.h2}>Start free, grow as you go</h2>
      <p className={styles.sub}>No hidden fees. No per-seat charges. Just one simple price for your whole team.</p>
      <div className={styles.grid}>
        {plans.map(p => (
          <div key={p.name} className={`${styles.card} ${p.featured ? styles.featured : ''}`}>
            {p.featured && <div className={styles.badge}>Most popular</div>}
            <p className={styles.planName}>{p.name}</p>
            <div className={styles.priceRow}>
              <span className={styles.price}>{p.price}</span>
              {p.per && <span className={styles.per}>{p.per}</span>}
            </div>
            <p className={styles.planDesc}>{p.desc}</p>
            <ul className={styles.features}>
              {p.features.map(f => <li key={f}>{f}</li>)}
            </ul>
            <a href="#demo" className={p.featured ? styles.btnPrimary : styles.btnOutline}>{p.cta}</a>
          </div>
        ))}
      </div>
    </section>
  )
}
