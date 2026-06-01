<div align="center">

<br/>

<img src="src/assets/hero.png" alt="InsightIQ Hero" width="100%"/>

<br/><br/>

# InsightIQ

**Premium Analytics Dashboard SaaS — AI Insights · Voice Notes · Stripe Billing**

<br/>

[![MIT License](https://img.shields.io/badge/license-MIT-8b5cf6?style=for-the-badge)](LICENSE)
[![React 19](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=white)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Supabase](https://img.shields.io/badge/Supabase-DB%20%2B%20Auth-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)](https://supabase.com)
[![Stripe](https://img.shields.io/badge/Stripe-Billing-635BFF?style=for-the-badge&logo=stripe&logoColor=white)](https://stripe.com)
[![Groq](https://img.shields.io/badge/Groq-Llama%203.3-FF6C00?style=for-the-badge)](https://groq.com)

<br/>

[**🚀 Quick Start**](#-getting-started) &nbsp;·&nbsp;
[**✨ Features**](#-features) &nbsp;·&nbsp;
[**🎨 UI Design**](#-ui--design-system) &nbsp;·&nbsp;
[**🎙️ Voice Notes**](#️-voice-notes-pro) &nbsp;·&nbsp;
[**📦 Deploy**](#-deployment)

<br/>

</div>

---

## 📸 Screenshots

<br/>

<table>
  <tr>
    <td width="50%" align="center">
      <img src="docs/screenshot-dashboard.png" alt="Analytics Dashboard" width="100%" style="border-radius:8px"/>
      <br/><sub><b>📊 Analytics Dashboard</b> — Animated KPI cards, 4 live charts, date range filters</sub>
    </td>
    <td width="50%" align="center">
      <img src="docs/screenshot-voice-notes.png" alt="Voice Notes" width="100%" style="border-radius:8px"/>
      <br/><sub><b>🎙️ Voice Notes</b> — Recorder, live waveform, real-time transcription</sub>
    </td>
  </tr>
  <tr><td colspan="2"><br/></td></tr>
  <tr>
    <td width="50%" align="center">
      <img src="docs/screenshot-ai-summary.png" alt="AI Summary" width="100%" style="border-radius:8px"/>
      <br/><sub><b>🤖 AI Summary</b> — Gist · Key Points · Mood Tags · Next Action</sub>
    </td>
    <td width="50%" align="center">
      <img src="docs/screenshot-pro-gate.png" alt="Pro Upgrade Gate" width="100%" style="border-radius:8px"/>
      <br/><sub><b>👑 Pro Gate</b> — Elegant upgrade prompt for free-tier users</sub>
    </td>
  </tr>
</table>

<br/>

---

## ✨ Features

<br/>

<table>
  <thead>
    <tr>
      <th>Feature</th>
      <th align="center">Free</th>
      <th align="center">Pro</th>
      <th>Description</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>📊 <b>Interactive Charts</b></td>
      <td align="center">✅</td>
      <td align="center">✅</td>
      <td>Line · Bar · Area · Pie charts via Recharts with gradient strokes &amp; glow</td>
    </tr>
    <tr>
      <td>🔐 <b>Auth &amp; Profiles</b></td>
      <td align="center">✅</td>
      <td align="center">✅</td>
      <td>Signup · Login · Session management via Supabase</td>
    </tr>
    <tr>
      <td>🌓 <b>Dark / Light Mode</b></td>
      <td align="center">✅</td>
      <td align="center">✅</td>
      <td>Persistent theme toggle, system-aware</td>
    </tr>
    <tr>
      <td>📱 <b>Fully Responsive</b></td>
      <td align="center">✅</td>
      <td align="center">✅</td>
      <td>Desktop · Tablet · Mobile optimised</td>
    </tr>
    <tr>
      <td>🎨 <b>Animated UI</b></td>
      <td align="center">✅</td>
      <td align="center">✅</td>
      <td>30+ keyframe animations · glassmorphism · micro-interactions</td>
    </tr>
    <tr>
      <td>🔢 <b>Animated KPI Counters</b></td>
      <td align="center">✅</td>
      <td align="center">✅</td>
      <td>EaseOutCubic count-up on mount, trend badges, progress dots</td>
    </tr>
    <tr>
      <td>🤖 <b>AI Insights</b></td>
      <td align="center">🔒</td>
      <td align="center">✅</td>
      <td>Gemini-powered trend analysis &amp; recommendations</td>
    </tr>
    <tr>
      <td>🎙️ <b>Voice Notes</b></td>
      <td align="center">🔒</td>
      <td align="center">✅</td>
      <td>Record → transcribe → AI summarise with Groq Llama 3.3</td>
    </tr>
    <tr>
      <td>💳 <b>Stripe Billing</b></td>
      <td align="center">—</td>
      <td align="center">✅</td>
      <td>Checkout · Webhooks · Pro plan management</td>
    </tr>
  </tbody>
</table>

<br/>

---

## 🎨 UI & Design System

> A complete premium frontend overhaul featuring glassmorphism, rich animations, and interactive widgets.

<br/>

### Design Tokens & Animations (`index.css`)

| Category | Details |
|---|---|
| **Fonts** | Inter (UI) · JetBrains Mono (code/numbers) via Google Fonts |
| **Keyframe animations** | `fadeInUp/Down/Left/Right`, `float`, `shimmer`, `pulse-glow`, `gradient-shift`, `spin-slow`, `border-glow`, `ripple`, `scaleIn` and more |
| **Glassmorphism** | `.glass-dark`, `.glass-card` — backdrop blur + transparency layers |
| **Glow shadows** | `.glow-violet`, `.glow-cyan`, `.glow-emerald`, `.glow-amber` |
| **Text gradients** | `.text-gradient-violet`, `.text-gradient-multi`, `.text-gradient-warm` |
| **Mesh backgrounds** | `.bg-mesh-dark` with radial gradient layers |
| **Status dots** | `.status-dot-online` pulsing indicator |
| **Scrollbar** | `.scrollbar-thin` — minimal violet-tinted scrollbar |

### Sticker / Badge System

```
.badge-new   →  violet→cyan gradient  +  pulse-glow animation
.badge-pro   →  amber→red  gradient   +  amber drop shadow
.badge-hot   →  red→pink   gradient
.badge-beta  →  emerald→teal gradient
```

### Component Highlights

| Component | What's New |
|---|---|
| **Sidebar** | Animated nav with stagger delays · Live status dot on logo · Quick stats strip · Notification bell with count badge · Gradient avatar with online ring |
| **DashboardLayout** | Premium topbar · Page emoji titles · ⌘K search shortcut · Notification ping animation |
| **KPICards** | **Animated number count-up** (easeOutCubic) · Shimmer skeletons · Trend pill badges · Mini progress dot indicators · Card lift hover |
| **Charts** | Gradient line strokes · SVG glow filter · Pie chart center overlay · Glassmorphism tooltips · Badge chips per chart |
| **Login / Signup** | Floating particle decorations · Animated ambient orbs · Glassmorphism card · Password show/hide · Password strength meter · Animated success state |
| **Settings** | **4-tab UI** (Profile · Security · Notifications · Preferences) · Animated toggle switches · Avatar hero card · Danger zone |
| **Billing** | Testimonials section · Trust badge strip · Lock icons on free features · Pro card glow ring · `RECOMMENDED` sticker badge |

<br/>

---

## 🎙️ Voice Notes *(Pro)*

> Record your thoughts — let AI distil them into clarity.

InsightIQ ships a full **Whisper-style voice note tool** built natively into the dashboard:

<br/>

| Step | What happens |
|------|-------------|
| 🎤 **Record** | Tap mic → speak → tap stop. Live animated waveform. |
| 📝 **Transcribe** | Browser Web Speech API transcribes in real time. |
| ✦ **Summarise** | Groq Llama 3.3 70B returns a structured JSON summary. |
| 📋 **Copy & Save** | One-click copy. Last 5 notes auto-saved locally. |

<br/>

**Summary output includes:**
- **Gist** — one-sentence distillation
- **Key Points** — 3–5 actionable bullets
- **Mood / Tone** — emotional context tags
- **Next Action** — one concrete next step

<details>
<summary><b>🔑 How to set up Voice Notes</b></summary>

<br/>

1. Upgrade to **Pro** from the Billing page
2. Go to **Voice Notes** in the sidebar
3. Get a free Groq API key at [console.groq.com/keys](https://console.groq.com/keys) (no credit card)
4. Paste the key (`gsk_…`) → click **Save**
5. Hit the mic → speak → **✦ Summarise**

> **Browser note:** Voice recording requires Chrome or Edge. Firefox/Safari users can type or paste transcripts manually.

</details>

<details>
<summary><b>⚡ Why Groq?</b></summary>

<br/>

| Provider | Free Tier | Speed |
|---|---|---|
| **Groq ✅** | ~14,400 req/day | Ultra-fast |
| Google Gemini | Regional limits | Moderate |
| Anthropic Claude | ❌ Paid only | Moderate |

</details>

<br/>

---

## 🛠 Tech Stack

<br/>

<table>
  <tr>
    <td><b>Frontend</b></td>
    <td>React 19 · Vite 8 · TypeScript 5</td>
  </tr>
  <tr>
    <td><b>Styling</b></td>
    <td>Tailwind CSS 3 · shadcn/ui · Custom animations · Glassmorphism</td>
  </tr>
  <tr>
    <td><b>Fonts</b></td>
    <td>Inter · JetBrains Mono (Google Fonts)</td>
  </tr>
  <tr>
    <td><b>Database</b></td>
    <td>Supabase (PostgreSQL + Row Level Security)</td>
  </tr>
  <tr>
    <td><b>Auth</b></td>
    <td>Supabase Auth</td>
  </tr>
  <tr>
    <td><b>Charts</b></td>
    <td>Recharts — gradient strokes, SVG glow filters, glassmorphism tooltips</td>
  </tr>
  <tr>
    <td><b>AI Insights</b></td>
    <td>Google Gemini (<code>gemini-1.5-flash</code>)</td>
  </tr>
  <tr>
    <td><b>AI Voice Notes</b></td>
    <td>Groq (<code>llama-3.3-70b-versatile</code>) — free tier</td>
  </tr>
  <tr>
    <td><b>Payments</b></td>
    <td>Stripe Checkout + Webhooks</td>
  </tr>
  <tr>
    <td><b>Hosting</b></td>
    <td>Firebase Hosting</td>
  </tr>
</table>

<br/>

---

## 🚀 Getting Started

### Prerequisites

<details>
<summary><b>Services &amp; API keys needed</b></summary>

<br/>

| Service | Purpose | Link |
|---|---|---|
| **Supabase** | Database + Auth | [supabase.com](https://supabase.com) |
| **Stripe** | Subscription billing | [stripe.com](https://stripe.com) |
| **Google AI Studio** | AI Insights (Pro) | [aistudio.google.com](https://aistudio.google.com/apikey) |
| **Groq** | Voice Notes (Pro) — free | [console.groq.com/keys](https://console.groq.com/keys) |

</details>

<br/>

### Installation

```bash
# 1. Clone
git clone https://github.com/sharma614/InsightIQ.git
cd InsightIQ

# 2. Install
npm install

# 3. Configure environment
cp .env.example .env
```

Fill in `.env`:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
VITE_STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key
VITE_STRIPE_PRO_PRICE_ID=your_stripe_pro_plan_price_id
VITE_GEMINI_API_KEY=your_gemini_api_key
VITE_GROQ_API_KEY=your_groq_api_key   # Free at console.groq.com
STRIPE_SECRET_KEY=your_stripe_secret_key
STRIPE_WEBHOOK_SECRET=your_stripe_webhook_secret
```

```bash
# 4. Run database migration
# Execute supabase/migrations/001_initial_schema.sql in Supabase SQL Editor

# 5. Start dev server
npm run dev
```

<br/>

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

<br/>

---

## 📂 Project Structure

```
InsightIQ/
├── src/
│   ├── components/
│   │   ├── ui/                  # shadcn/ui base components
│   │   ├── Sidebar.tsx          # Animated nav · status dots · quick stats · notification badge
│   │   ├── DashboardLayout.tsx  # Premium topbar · search shortcut · page titles
│   │   ├── Charts.tsx           # Recharts wrappers — gradient strokes, glow filters, glassmorphism tooltips
│   │   └── KPICards.tsx         # Animated count-up · trend badges · shimmer skeletons
│   ├── context/
│   │   ├── AuthContext.tsx      # Supabase auth · profile · isPro flag
│   │   └── ThemeContext.tsx
│   ├── lib/
│   │   ├── supabase.ts
│   │   ├── gemini.ts            # Gemini AI insights
│   │   ├── groq.ts              # Groq voice note summarisation
│   │   └── stripe.ts
│   ├── pages/
│   │   ├── DashboardPage.tsx    # Status bar · animated KPIs · AI insights · quick actions
│   │   ├── ReportsPage.tsx      # Export/Filter buttons · report summary cards
│   │   ├── VoiceNotesPage.tsx   # Voice Notes — Pro gated
│   │   ├── SettingsPage.tsx     # 4-tab UI · toggle switches · preferences · danger zone
│   │   ├── BillingPage.tsx      # Plan hero · testimonials · trust strip · Pro glow card
│   │   ├── LoginPage.tsx        # Floating particles · glassmorphism · password toggle
│   │   └── SignupPage.tsx       # Stats grid · strength meter · success animation
│   ├── index.css                # 30+ animations · glassmorphism · badge stickers · glow utilities
│   └── utils/
│       └── analytics.ts
├── supabase/
│   └── migrations/
├── tailwind.config.js           # Custom animations · glow shadows · font families
└── docs/                        # Screenshots
```

<br/>

---

## 📄 License

Distributed under the **MIT License** — see [`LICENSE`](LICENSE).

<br/>

---

<div align="center">

Built with ❤️ by [Pulkit Sharma](https://github.com/sharma614)

<br/>

[![Supabase](https://img.shields.io/badge/-Supabase-3ECF8E?style=flat-square&logo=supabase&logoColor=white)](https://supabase.com)
[![Groq](https://img.shields.io/badge/-Groq-FF6C00?style=flat-square)](https://groq.com)
[![Stripe](https://img.shields.io/badge/-Stripe-635BFF?style=flat-square&logo=stripe&logoColor=white)](https://stripe.com)
[![Firebase](https://img.shields.io/badge/-Firebase-FFCA28?style=flat-square&logo=firebase&logoColor=black)](https://firebase.google.com)

</div>
