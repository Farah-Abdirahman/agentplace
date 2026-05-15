// Smart mock responses — replace with real API call when you have a key
// To use real AI: set VITE_ANTHROPIC_API_KEY in your .env and update this hook

const MOCK_RESPONSES = [
  {
    triggers: ['order', 'where', 'track', 'shipping', 'delivery', 'shipment'],
    responses: [
      "I found your order! It shipped yesterday via UPS and is estimated to arrive **Thursday by 8pm**. I've sent the tracking link to your email — want me to also send an SMS update?",
      "Your order is currently in transit 📦 Last scan shows it's at the Denver sorting facility, on track for delivery tomorrow. Tracking number is 1Z999AA10123456784.",
      "Great news — your order was delivered today at 2:14pm and left at the front door. If you didn't receive it, I can file a missing package claim right now!"
    ]
  },
  {
    triggers: ['refund', 'return', 'money back', 'cancel', 'cancellation'],
    responses: [
      "I can process that refund for you right now! For orders within 30 days, we do a full refund to your original payment method. It typically appears in **3–5 business days**. Shall I go ahead?",
      "Absolutely — I've initiated the return request. You'll get a prepaid label via email within the hour. Once we receive the item, your refund processes in 2–3 days 🙌",
      "I've flagged your cancellation request. Since your order hasn't shipped yet, I can cancel it immediately and issue a full refund. Confirm and I'll process it now!"
    ]
  },
  {
    triggers: ['help', 'support', 'problem', 'issue', 'broken', 'wrong'],
    responses: [
      "I'm so sorry you're running into this — let me help sort it out. Can you share your order number or email address so I can pull up your account?",
      "That sounds frustrating, and I want to make it right! I'm looking into this now. Could you describe what happened so I can find the best solution for you?",
      "I've got you covered. Let me check on this — give me just a moment to look at your account history and find out exactly what went wrong."
    ]
  },
  {
    triggers: ['invoice', 'receipt', 'billing', 'charge', 'payment'],
    responses: [
      "I've resent your invoice to the email on file — it should arrive within a few minutes. If you need it in a different format (PDF, CSV), just let me know!",
      "I can see that payment of $147.99 was processed on Nov 12th. I've emailed you a detailed receipt. Is there anything specific you need it for?",
      "Your billing history is all clear — no duplicate charges or anomalies. I've attached a full statement to your email for your records!"
    ]
  },
  {
    triggers: ['hi', 'hello', 'hey', 'good morning', 'good afternoon'],
    responses: [
      "Hey there! 👋 I'm Aria, your AgentPlace support assistant. I can help with orders, refunds, shipping, billing — you name it. What can I do for you today?",
      "Hello! Great to meet you 😊 I'm here to make your experience as smooth as possible. What's on your mind?",
      "Hi! Welcome to AgentPlace support. I'm Aria and I'm here to help. What can I assist you with today?"
    ]
  },
]

const FALLBACK = [
  "Let me look into that for you! Can you share a bit more detail so I can give you the most accurate answer? 😊",
  "Great question — I'm checking on this now. In the meantime, is there anything else I can help you with?",
  "I'm on it! For the fastest resolution, could you also share your order number or account email?",
  "Absolutely, happy to help with that. Give me just a moment to pull up the right information for you!",
]

function pickResponse(text, pool) {
  return pool[Math.floor(Math.random() * pool.length)]
}

function formatBold(text) {
  // Returns text with **bold** markers — components render this
  return text
}

export async function getMockResponse(userMessage) {
  // Simulate network delay (600–1400ms)
  const delay = 600 + Math.random() * 800
  await new Promise(r => setTimeout(r, delay))

  const lower = userMessage.toLowerCase()
  for (const entry of MOCK_RESPONSES) {
    if (entry.triggers.some(t => lower.includes(t))) {
      return pickResponse(lower, entry.responses)
    }
  }
  return pickResponse(lower, FALLBACK)
}

// ── Real API version (uncomment when you have a key) ──
// export async function getAIResponse(userMessage, history) {
//   const res = await fetch('https://api.anthropic.com/v1/messages', {
//     method: 'POST',
//     headers: { 'Content-Type': 'application/json' },
//     body: JSON.stringify({
//       model: 'claude-sonnet-4-20250514',
//       max_tokens: 1000,
//       system: `You are Aria, a warm and efficient AI customer support agent.
//                Keep replies concise (2-3 sentences), friendly, and action-oriented.`,
//       messages: history,
//     })
//   })
//   const data = await res.json()
//   return data.content[0].text
// }
