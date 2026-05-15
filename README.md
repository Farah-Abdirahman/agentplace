# AgentPlace 🤖

> AI agent marketplace for customer support and back-office ops — built as a full-stack portfolio project.

**Live demo:** [your-app.vercel.app] ← update after deploy

---

## What this is

A production-grade landing page + working prototype for an AI agent marketplace concept. Built to demonstrate:

- Full React + Vite app architecture (components, pages, hooks, CSS modules)
- Working AI chat demo with smart mock responses (drop-in real API when ready)
- Drag-and-drop task dashboard (native HTML5 DnD API)
- Responsive design, scroll effects, CSS animations
- Ready to deploy on Vercel in one click

---

## Tech stack

| Tool | Purpose |
|------|---------|
| React 18 | UI framework |
| Vite 5 | Build tool |
| React Router 6 | Client-side routing |
| CSS Modules | Scoped component styles |
| Vercel | Hosting + CI/CD |

No heavy UI libraries. No Tailwind. Pure CSS with a design system built from scratch.

---

## Getting started

```bash
# 1. Clone
git clone https://github.com/YOUR_USERNAME/agentplace.git
cd agentplace

# 2. Install
npm install

# 3. Run locally
npm run dev
# → http://localhost:5173
```

---

## Deploy to Vercel (5 minutes)

1. Push this repo to GitHub
2. Go to [vercel.com](https://vercel.com) → **New Project**
3. Import your GitHub repo
4. Click **Deploy** — Vercel auto-detects Vite, zero config needed

Done. Your site is live.

---

## Add real AI (optional)

The chat currently uses smart mock responses. To add real Claude AI:

1. Get an API key at [console.anthropic.com](https://console.anthropic.com)
2. Add it to Vercel: **Project Settings → Environment Variables**
   ```
   VITE_ANTHROPIC_API_KEY=sk-ant-...
   ```
3. In `src/hooks/useChat.js`, uncomment the `getAIResponse` function and swap it in `ChatDemo.jsx`

> **Note:** For production, always proxy API calls through a backend (Next.js API routes, Express, etc.) so your key isn't exposed client-side.

---

## Project structure

```
agentplace/
├── src/
│   ├── components/     # Reusable UI components
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── Features.jsx
│   │   ├── ChatDemo.jsx      ← AI chat prototype
│   │   ├── TaskDashboard.jsx ← Drag & drop ops board
│   │   ├── DemoSection.jsx
│   │   ├── Pricing.jsx
│   │   └── Footer.jsx
│   ├── pages/
│   │   └── Home.jsx
│   ├── hooks/
│   │   └── useChat.js   ← Mock AI + real API stub
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css        ← Design system / CSS variables
├── index.html
├── vite.config.js
├── vercel.json
└── package.json
```

---

## Built by

Made as a portfolio project to demonstrate full product thinking — from market research to working prototype.
