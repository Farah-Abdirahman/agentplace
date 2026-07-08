import { signRequest } from './sigv4.js'

export const config = {
  runtime: 'edge',
}

const REGION      = 'us-east-1'
const MODEL_ID    = 'anthropic.claude-sonnet-4-5'
const API_VERSION = 'bedrock-2023-05-31'

const SYSTEM_PROMPT = `You are Aria, a warm and efficient AI customer support agent for an e-commerce business using AgentPlace.

You help customers with:
- Order status and tracking
- Refunds and returns  
- Shipping questions
- Billing and invoices
- General product questions

Keep replies concise (2-3 sentences max), friendly, and action-oriented. Use light emoji occasionally. If asked about a specific order number, make up a plausible realistic status. You are a live demo of AgentPlace — an AI agent marketplace for small businesses.`

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
}

export default async function handler(req) {
  if (req.method === 'OPTIONS') {
    return new Response(null, { status: 204, headers: CORS })
  }

  if (req.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'Method not allowed' }), {
      status: 405, headers: { ...CORS, 'Content-Type': 'application/json' },
    })
  }

  const accessKeyId     = process.env.AWS_ACCESS_KEY_ID
  const secretAccessKey = process.env.AWS_SECRET_ACCESS_KEY
  const sessionToken    = process.env.AWS_SESSION_TOKEN

  if (!accessKeyId || !secretAccessKey) {
    return new Response(JSON.stringify({
      error: 'AWS credentials not configured. Add AWS_ACCESS_KEY_ID and AWS_SECRET_ACCESS_KEY to Vercel environment variables.'
    }), { status: 500, headers: { ...CORS, 'Content-Type': 'application/json' } })
  }

  let messages
  try {
    const body = await req.json()
    messages = body.messages
    if (!messages || !Array.isArray(messages)) throw new Error('Invalid body')
  } catch {
    return new Response(JSON.stringify({ error: 'Invalid request body' }), {
      status: 400, headers: { ...CORS, 'Content-Type': 'application/json' },
    })
  }

  const url = `https://bedrock-runtime.${REGION}.amazonaws.com/model/${MODEL_ID}/invoke`

  const payload = JSON.stringify({
    anthropic_version: API_VERSION,
    max_tokens: 1000,
    system: SYSTEM_PROMPT,
    messages,
  })

  try {
    const signedHeaders = await signRequest({
      method: 'POST',
      url,
      region: REGION,
      service: 'bedrock',
      body: payload,
      accessKeyId,
      secretAccessKey,
      sessionToken,
    })

    const response = await fetch(url, {
      method: 'POST',
      headers: signedHeaders,
      body: payload,
    })

    if (!response.ok) {
      const errText = await response.text()
      let errMsg = `Bedrock error ${response.status}`
      try { const j = JSON.parse(errText); errMsg = j.message || j.Message || errMsg } catch {}
      console.error('Bedrock error:', errText)
      return new Response(JSON.stringify({ error: errMsg }), {
        status: response.status,
        headers: { ...CORS, 'Content-Type': 'application/json' },
      })
    }

    const data = await response.json()
    const reply = data?.content?.[0]?.text

    if (!reply) {
      return new Response(JSON.stringify({ error: 'Empty response from Bedrock' }), {
        status: 500, headers: { ...CORS, 'Content-Type': 'application/json' },
      })
    }

    return new Response(JSON.stringify({ reply }), {
      status: 200,
      headers: { ...CORS, 'Content-Type': 'application/json' },
    })

  } catch (err) {
    console.error('Chat handler error:', err)
    return new Response(JSON.stringify({ error: 'Internal server error' }), {
      status: 500, headers: { ...CORS, 'Content-Type': 'application/json' },
    })
  }
}
