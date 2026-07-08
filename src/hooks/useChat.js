/**
 * Calls /api/chat — a Vercel Edge Function that securely proxies
 * the Anthropic API. Your API key never touches the browser.
 *
 * To enable locally:
 *   1. npm install -g vercel
 *   2. Create .env.local with: ANTHROPIC_API_KEY=sk-ant-...
 *   3. Run: vercel dev   (instead of npm run dev)
 *
 * On Vercel (production):
 *   Project Settings → Environment Variables → ANTHROPIC_API_KEY
 */

export async function getAIResponse(messages) {
  const res = await fetch('/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ messages }),
  })

  if (!res.ok) {
    const err = await res.json().catch(() => ({}))
    throw new Error(err.error || `Request failed: ${res.status}`)
  }

  const data = await res.json()
  return data.reply
}
