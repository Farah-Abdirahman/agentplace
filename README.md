# AgentPlace 🤖

> AI agent marketplace for customer support and back-office ops — built as a full-stack portfolio project.

**Live demo:** [your-app.vercel.app] ← update after deploy

---

## What this is

A production-grade landing page + working prototype for an AI agent marketplace concept. Built to demonstrate:

- Full React + Vite app architecture (components, pages, hooks, CSS modules)
- Live AI chat powered by **Claude on AWS Bedrock** via a secure serverless proxy
- AWS Signature V4 signing implemented from scratch (no SDK — pure Web Crypto API)
- Drag-and-drop task dashboard (native HTML5 DnD API)
- Responsive design, scroll effects, CSS animations
- Deployed on Vercel with Edge Functions

---

## Tech stack

| Tool | Purpose |
|------|---------|
| React 18 | UI framework |
| Vite 5 | Build tool |
| React Router 6 | Client-side routing |
| CSS Modules | Scoped component styles |
| AWS Bedrock | Claude AI model inference |
| Vercel Edge Functions | Secure API proxy |
| Web Crypto API | AWS SigV4 signing (no SDK) |

---

## Architecture

```
Browser → POST /api/chat → Vercel Edge Function → AWS Bedrock (Claude)
                                 ↑
               AWS credentials stored securely in Vercel env vars
               AWS SigV4 request signing happens server-side
               Credentials never exposed to the browser
```

---

## AWS Setup (one-time)

### 1. Enable Claude on Bedrock
- Go to [AWS Console → Bedrock → Model Access](https://console.aws.amazon.com/bedrock/home?region=us-east-1#/modelaccess)
- Request access to **Claude Sonnet** (usually approved instantly)

### 2. Create an IAM user with Bedrock access
- Go to IAM → Users → Create user
- Attach policy: `AmazonBedrockFullAccess` (or a custom policy with `bedrock:InvokeModel`)
- Create access key → save `AWS_ACCESS_KEY_ID` and `AWS_SECRET_ACCESS_KEY`

---

## Getting started locally

```bash
# 1. Clone and install
git clone https://github.com/YOUR_USERNAME/agentplace.git
cd agentplace
npm install

# 2. Install Vercel CLI
npm install -g vercel

# 3. Add AWS credentials to local env
cat > .env.local << EOF
AWS_ACCESS_KEY_ID=AKIA...
AWS_SECRET_ACCESS_KEY=your-secret-key
EOF

# 4. Run with Vercel dev (runs React + Edge Functions together)
vercel dev
# → http://localhost:3000
```

> Use `vercel dev` not `npm run dev` — it runs the `/api/chat` Edge Function alongside the React app.

---

## Deploy to Vercel

```bash
git init
git add .
git commit -m "feat: AgentPlace with AWS Bedrock AI chat"
git remote add origin https://github.com/YOUR_USERNAME/agentplace.git
git push -u origin main
```

Then on Vercel:
1. **New Project** → Import your repo
2. **Project Settings → Environment Variables** → add:
   ```
   AWS_ACCESS_KEY_ID       = AKIA...
   AWS_SECRET_ACCESS_KEY   = your-secret-key
   AWS_SESSION_TOKEN       = (optional, only for temporary credentials)
   ```
3. **Deploy**

---

## Project structure

```
agentplace/
├── api/
│   ├── chat.js        ← Vercel Edge Function (Bedrock proxy)
│   └── sigv4.js       ← AWS SigV4 signing (pure Web Crypto, no SDK)
├── src/
│   ├── components/    ← UI components (each with CSS module)
│   │   ├── ChatDemo.jsx      ← Live AI chat
│   │   ├── TaskDashboard.jsx ← Drag & drop ops board
│   │   └── ...
│   ├── hooks/
│   │   └── useChat.js ← API client for /api/chat
│   ├── pages/Home.jsx
│   └── index.css      ← Design system / CSS variables
├── index.html
├── vite.config.js
├── vercel.json        ← SPA routing config
└── package.json
```

---

## Built by

Made as a portfolio project to demonstrate full product thinking — market research, UX, and production engineering — from idea to deployed app.
