import { useState, useRef, useEffect } from 'react'
import { getAIResponse } from '../hooks/useChat.js'
import styles from './ChatDemo.module.css'

const QUICK_REPLIES = ["Where's my order?", 'I need a refund', 'How do I cancel?', 'Track my shipment']

function renderBold(text) {
  const parts = text.split(/\*\*(.*?)\*\*/g)
  return parts.map((part, i) =>
    i % 2 === 1 ? <strong key={i}>{part}</strong> : part
  )
}

export default function ChatDemo({ fullHeight = false }) {
  const [messages, setMessages] = useState([
    { role: 'assistant', text: "Hi! I'm Aria, your AgentPlace support agent 👋 I can help with orders, refunds, shipping, and billing. What can I do for you?" }
  ])
  const [history, setHistory] = useState([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [showQuick, setShowQuick] = useState(true)
  const bottomRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, loading])

  async function send(text) {
    const msg = (text || input).trim()
    if (!msg || loading) return

    setInput('')
    setShowQuick(false)
    setError(null)

    const newHistory = [...history, { role: 'user', content: msg }]
    setHistory(newHistory)
    setMessages(prev => [...prev, { role: 'user', text: msg }])
    window.dispatchEvent(new Event('agentplace:message'))
    setLoading(true)

    try {
      const reply = await getAIResponse(newHistory)
      setHistory(prev => [...prev, { role: 'assistant', content: reply }])
      setMessages(prev => [...prev, { role: 'assistant', text: reply }])
    } catch (err) {
      console.error(err)
      setError(err.message.includes('API key not configured')
        ? 'API key not configured — add ANTHROPIC_API_KEY to Vercel environment variables.'
        : 'Something went wrong. Please try again.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className={`${styles.container} ${fullHeight ? styles.fullHeight : ''}`}>
      <div className={styles.header}>
        <div className={styles.avatar}>🤖</div>
        <div>
          <h4>Aria — Support Agent</h4>
          <p className={styles.online}>● Online · Powered by AgentPlace</p>
        </div>
        <div className={styles.poweredBy}>AWS Bedrock</div>
      </div>

      {showQuick && (
        <div className={styles.quickReplies}>
          {QUICK_REPLIES.map(q => (
            <button key={q} className={styles.quickBtn} onClick={() => send(q)}>{q}</button>
          ))}
        </div>
      )}

      <div className={styles.messages}>
        {messages.map((m, i) => (
          <div key={i} className={`${styles.msgRow} ${m.role === 'user' ? styles.userRow : ''}`}>
            <div className={`${styles.msgAvatar} ${m.role === 'user' ? styles.userAvatar : ''}`}>
              {m.role === 'user' ? '👤' : '🤖'}
            </div>
            <div className={`${styles.bubble} ${m.role === 'user' ? styles.userBubble : styles.agentBubble}`}>
              {renderBold(m.text)}
            </div>
          </div>
        ))}

        {loading && (
          <div className={styles.msgRow}>
            <div className={styles.msgAvatar}>🤖</div>
            <div className={`${styles.bubble} ${styles.agentBubble} ${styles.typingBubble}`}>
              <span /><span /><span />
            </div>
          </div>
        )}

        {error && (
          <div className={styles.errorBanner}>⚠️ {error}</div>
        )}

        <div ref={bottomRef} />
      </div>

      <div className={styles.inputRow}>
        <input
          className={styles.input}
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && !e.shiftKey && send()}
          placeholder="Ask anything..."
          disabled={loading}
        />
        <button className={styles.sendBtn} onClick={() => send()} disabled={loading || !input.trim()}>
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="22" y1="2" x2="11" y2="13"/>
            <polygon points="22 2 15 22 11 13 2 9 22 2" fill="#fff" stroke="none"/>
          </svg>
        </button>
      </div>
    </div>
  )
}
