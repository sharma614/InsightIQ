<div align="center">

# InsightIQ 🚀

### Premium Analytics Dashboard SaaS

[![MIT License](https://img.shields.io/badge/license-MIT-blue?style=flat-square)](LICENSE)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript)](https://www.typescriptlang.org)
[![Supabase](https://img.shields.io/badge/Supabase-Auth%20%2B%20DB-3ECF8E?style=flat-square&logo=supabase)](https://supabase.com)
[![Stripe](https://img.shields.io/badge/Stripe-Payments-635BFF?style=flat-square&logo=stripe)](https://stripe.com)
[![Groq](https://img.shields.io/badge/Groq-Llama%203.3-orange?style=flat-square)](https://groq.com)

A production-ready Analytics Dashboard SaaS with AI-powered insights, voice note summarisation, interactive charts, and Stripe subscription billing.

[**✨ Features**](#-features) · [**🚀 Quick Start**](#-getting-started) · [**📦 Deploy**](#-deployment) · [**📂 Structure**](#-project-structure)

</div>

---

![InsightIQ Dashboard](src/assets/hero.png)

---

## ✨ Features

| Feature | Plan | Description |
|---|---|---|
| 📊 **Interactive Analytics** | Free | Real-time Line, Bar, Area & Pie charts via Recharts |
| 🔐 **Secure Auth** | Free | Full signup/login/session flow via Supabase Auth |
| 🌓 **Dark / Light Mode** | Free | Persistent theme toggle across sessions |
| 📱 **Responsive Layout** | Free | Optimised for Desktop, Tablet & Mobile |
| 🤖 **AI Insights** | **Pro** | Gemini-powered data trend analysis & recommendations |
| 🎙️ **Voice Notes** | **Pro** | Record, transcribe & summarise voice notes with Groq AI |
| 💳 **Subscription Billing** | — | Stripe-powered Pro plan with automated recurring billing |

---

## 🎙️ Voice Notes (Pro Feature)

InsightIQ includes a built-in voice note tool powered by **Whisper-style AI summarisation**:

- 🎤 **Browser voice recording** via Web Speech API (Chrome/Edge)
- 〰️ **Animated live waveform** during recording
- 📝 **Real-time transcription** as you speak
- 🤖 **AI summarisation** via [Groq](https://groq.com) (`llama-3.3-70b-versatile` — free tier)
- 📋 **Structured output** — Gist · Key Points · Mood Tags · Next Action
- 💾 **Note history** — last 5 notes auto-saved to `localStorage`
- 🔑 **Privacy-first** — no audio leaves your device; only text reaches the API

<details>
<summary><b>How to use Voice Notes</b></summary>

1. Upgrade to Pro from the Billing page
2. Navigate to **Voice Notes** in the sidebar
3. Get a free Groq API key at [console.groq.com/keys](https://console.groq.com/keys)
4. Paste the key (`gsk_…`) and click **Save**
5. Tap the mic → speak → tap stop → click **✦ Summarise**

</details>

---

## 🛠 Tech Stack

| Layer | Technology |
|---|---|
| **Frontend** | React 19, Vite, TypeScript |
| **Styling** | Tailwind CSS, shadcn/ui |
| **Database** | Supabase (PostgreSQL + RLS) |
| **Authentication** | Supabase Auth |
| **AI Insights** | Google Gemini API (`gemini-1.5-flash`) |
| **AI Voice Notes** | Groq API (`llama-3.3-70b-versatile`) |
| **Payments** | Stripe (Checkout + Webhooks) |
| **Hosting** | Firebase Hosting |

---

## 🚀 Getting Started

### Prerequisites

You'll need accounts and API keys for:

| Service | Required for | Get it |
|---|---|---|
| **Supabase** | Auth + Database | [supabase.com](https://supabase.com) |
| **Stripe** | Billing | [stripe.com](https://stripe.com) |
| **Google AI Studio** | AI Insights (Pro) | [aistudio.google.com](https://aistudio.google.com/apikey) |
| **Groq** | Voice Notes (Pro) | [console.groq.com/keys](https://console.groq.com/keys) — free |

### Installation

**1. Clone the repo**
```bash
git clone https://github.com/sharma614/InsightIQ.git
cd InsightIQ
```

**2. Install dependencies**
```bash
npm install
```

**3. Set up environment variables**
```bash
cp .env.example .env
```
Then fill in `.env`:
```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
VITE_STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key
VITE_STRIPE_PRO_PRICE_ID=your_stripe_pro_plan_price_id
VITE_GEMINI_API_KEY=your_gemini_api_key
VITE_GROQ_API_KEY=your_groq_api_key        # Free at console.groq.com
STRIPE_SECRET_KEY=your_stripe_secret_key
STRIPE_WEBHOOK_SECRET=your_stripe_webhook_secret
```

**4. Run the database migration**

Execute `supabase/migrations/001_initial_schema.sql` in your Supabase SQL Editor.

**5. Start the dev server**
```bash
npm run dev
```

---

## 📦 Deployment

<details>
<summary><b>Firebase Hosting</b></summary>

```bash
npm run build
firebase deploy
```

</details>

<details>
<summary><b>Supabase Edge Functions (Stripe Webhooks)</b></summary>

```bash
supabase functions deploy create-checkout-session
supabase functions deploy stripe-webhook
```

</details>

---

## 📂 Project Structure

```
src/
├── components/
│   ├── ui/             # shadcn/ui base components
│   ├── Sidebar.tsx     # Navigation (Dashboard, Reports, Voice Notes, Settings, Billing)
│   ├── DashboardLayout.tsx
│   ├── Charts.tsx      # Recharts wrappers
│   └── KPICards.tsx
├── context/
│   ├── AuthContext.tsx # Supabase auth + profile + isPro
│   └── ThemeContext.tsx
├── lib/
│   ├── supabase.ts     # Supabase client
│   ├── gemini.ts       # Gemini AI insights
│   ├── groq.ts         # Groq voice note summarisation ← NEW
│   └── stripe.ts       # Stripe checkout
├── pages/
│   ├── DashboardPage.tsx
│   ├── ReportsPage.tsx
│   ├── VoiceNotesPage.tsx  ← NEW (Pro-gated)
│   ├── SettingsPage.tsx
│   ├── BillingPage.tsx
│   ├── LoginPage.tsx
│   └── SignupPage.tsx
└── utils/
    └── analytics.ts    # KPI calculation + data serialisation
supabase/
└── migrations/         # SQL schema and RLS policies
```

---

## 📄 License

Distributed under the **MIT License**. See [`LICENSE`](LICENSE) for more information.

---

<div align="center">
  Built with ❤️ by <a href="https://github.com/sharma614">Pulkit Sharma</a>
  <br/>
  Powered by <a href="https://supabase.com">Supabase</a> · <a href="https://groq.com">Groq</a> · <a href="https://stripe.com">Stripe</a>
</div>
