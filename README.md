# InsightIQ 🚀

InsightIQ is a premium, production-ready Analytics Dashboard SaaS platform built with React, Supabase, and Stripe. It features AI-powered data insights using Google Gemini, beautiful interactive charts, and a robust subscription-based billing system.

![InsightIQ Dashboard](src/assets/hero.png)

## ✨ Features
- **📊 Interactive Analytics**: Real-time charts (Line, Bar, Area, Pie) powered by Recharts.
- **🤖 AI Insights**: Automated data analysis and recommendations using Google Gemini API (Gated for Pro users).
- **🔐 Secure Authentication**: Full authentication flow via Supabase Auth.
- **💳 Subscription Management**: Stripe integration for Pro plan upgrades and automated recurring billing.
- **🌓 Theme Support**: Persistent Dark and Light modes with a sleek glassmorphism design.
- **📱 Responsive Layout**: Fully optimized for Desktop, Tablet, and Mobile.

## 🛠 Tech Stack
- **Frontend**: React 18, Vite, TypeScript
- **Styling**: Tailwind CSS, shadcn/ui
- **Database/Backend**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **AI**: Google Gemini API
- **Payments**: Stripe
- **Hosting**: Firebase Hosting

## 🚀 Getting Started

### Prerequisites
You'll need account keys for the following services:
- **Supabase**: URL and Anon Key.
- **Stripe**: Publishable Key, Secret Key, and a Price ID for your Pro Plan.
- **Google AI Studio**: Gemini API Key.

### Installation
1.  **Clone the Repo**:
    ```bash
    git clone https://github.com/sharma614/InsightIQ.git
    cd InsightIQ
    ```

2.  **Install Dependencies**:
    ```bash
    npm install
    ```

3.  **Environment Setup**:
    Copy `.env.example` to `.env` and fill in your keys:
    ```bash
    cp .env.example .env
    ```

4.  **Database Migration**:
    Run the SQL migration in `supabase/migrations/001_initial_schema.sql` within your Supabase SQL Editor.

5.  **Run Locally**:
    ```bash
    npm run dev
    ```

## 📦 Deployment

### Firebase Hosting
```bash
npm run build
firebase deploy
```

### Supabase Edge Functions (Stripe Webhooks)
```bash
supabase functions deploy create-checkout-session
supabase functions deploy stripe-webhook
```

## 📂 Project Structure
```text
src/
├── components/   # Reusable UI components (Shadcn + Custom)
├── context/      # Auth and Theme React contexts
├── lib/          # API clients (Supabase, Stripe, Gemini)
├── pages/        # Route-level page components
├── utils/        # Analytics logic and formatting helpers
└── assets/       # Static images and icons
supabase/
└── migrations/   # SQL schema and RLS policies
```

## 📄 License
Distributed under the **MIT License**. See `LICENSE` for more information.

---
Built with ❤️ by [Pulkit Sharma](https://github.com/sharma614)
