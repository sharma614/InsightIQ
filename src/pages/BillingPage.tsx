import { useState } from 'react'
import { useAuth } from '@/context/AuthContext'
import { redirectToCheckout } from '@/lib/stripe'
import { Button } from '@/components/ui/button'
import {
  Check, Crown, Zap, Loader2, Sparkles, ArrowRight,
  Shield, Star, TrendingUp, Lock, CreditCard, Clock
} from 'lucide-react'
import { useSearchParams } from 'react-router-dom'
import { cn } from '@/lib/utils'

const FREE_FEATURES = [
  { label: 'Up to 3 analytics charts', available: true },
  { label: 'Last 7 days data only', available: true },
  { label: 'Basic KPI cards', available: true },
  { label: 'Email support', available: true },
  { label: 'AI-powered insights', available: false },
  { label: 'Custom date ranges', available: false },
]

const PRO_FEATURES = [
  { label: 'Unlimited analytics charts', icon: TrendingUp },
  { label: 'Last 90 days of data', icon: Clock },
  { label: 'AI insights (Gemini)', icon: Sparkles },
  { label: 'Custom date ranges', icon: Star },
  { label: 'Priority support', icon: Shield },
  { label: 'Stripe billing portal', icon: CreditCard },
]

const TESTIMONIALS = [
  { name: 'Sarah K.', role: 'Product Manager', text: 'InsightIQ Pro transformed how we understand our metrics.', avatar: 'S' },
  { name: 'Mike R.', role: 'Startup Founder', text: 'The AI insights alone are worth 10x the price.', avatar: 'M' },
  { name: 'Lisa T.', role: 'Data Analyst', text: 'Switched from a $500/mo tool to InsightIQ Pro. No regrets.', avatar: 'L' },
]

export default function BillingPage() {
  const { user, subscription, isPro } = useAuth()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [searchParams] = useSearchParams()

  const successMessage = searchParams.get('success') === 'true'
    ? '🎉 Payment successful! Your Pro plan is now active.'
    : null
  const cancelMessage = searchParams.get('canceled') === 'true'
    ? 'Checkout was canceled. You can try again whenever you\'re ready.'
    : null

  const handleUpgrade = async () => {
    if (!user) return
    setLoading(true)
    setError(null)
    try {
      await redirectToCheckout(user.id, user.email ?? '')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to start checkout.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="p-5 sm:p-6 space-y-6 min-h-full bg-mesh-dark page-transition">

      {/* ─── Header ───────────────────────────────── */}
      <div className="animate-fade-in">
        <div className="flex items-center gap-2 mb-1">
          <div className="p-1.5 rounded-lg bg-amber-600/20 border border-amber-500/30">
            <CreditCard className="h-4 w-4 text-amber-400" />
          </div>
          <span className="text-xs font-semibold text-amber-400 uppercase tracking-wider">Billing</span>
        </div>
        <h1 className="text-2xl font-black text-white">Billing & Plans</h1>
        <p className="text-slate-400 text-sm mt-1">Manage your subscription and unlock premium features.</p>
      </div>

      {/* ─── Alert messages ───────────────────────── */}
      {successMessage && (
        <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 flex items-center gap-3 animate-scale-in">
          <div className="w-8 h-8 rounded-full bg-emerald-500/20 flex items-center justify-center">
            <Check className="h-4 w-4" />
          </div>
          {successMessage}
        </div>
      )}
      {cancelMessage && (
        <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/25 text-amber-400 animate-fade-in">
          {cancelMessage}
        </div>
      )}

      {/* ─── Current Plan Badge ────────────────────── */}
      <div className="relative overflow-hidden rounded-2xl border border-slate-800/60 bg-slate-900/80 p-5 animate-fade-in delay-100">
        <div className={cn(
          'absolute inset-0',
          isPro ? 'bg-gradient-to-r from-violet-900/20 to-amber-900/10' : 'bg-gradient-to-r from-slate-900/0 to-slate-900/0'
        )} />
        <div className="relative flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Current Plan</p>
            <div className="flex items-center gap-2.5">
              {isPro ? (
                <div className="p-1.5 rounded-lg bg-amber-500/20 border border-amber-500/30">
                  <Crown className="h-4 w-4 text-amber-400" />
                </div>
              ) : (
                <div className="p-1.5 rounded-lg bg-slate-700/60 border border-slate-600/30">
                  <Zap className="h-4 w-4 text-slate-400" />
                </div>
              )}
              <span className="text-2xl font-black text-white">{isPro ? 'Pro' : 'Free'}</span>
              <span className={cn(
                'text-xs px-2 py-0.5 rounded-full font-semibold',
                subscription?.status === 'active'
                  ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                  : 'bg-slate-700 text-slate-400 border border-slate-600'
              )}>
                {subscription?.status ?? 'active'}
              </span>
            </div>
          </div>
          {isPro && (
            <div className="text-right">
              <p className="text-2xl font-black text-white">$9</p>
              <p className="text-xs text-slate-500">per month</p>
            </div>
          )}
        </div>
      </div>

      {/* ─── Plan comparison ─────────────────────── */}
      <div className="grid md:grid-cols-2 gap-4 animate-fade-in delay-150">

        {/* Free Plan */}
        <div className={cn(
          'relative overflow-hidden rounded-2xl border bg-slate-900/80 transition-all duration-300',
          !isPro ? 'border-slate-600/60 ring-1 ring-slate-600/40' : 'border-slate-800/60'
        )}>
          <div className="p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 rounded-xl bg-slate-800/80 border border-slate-700/40">
                <Zap className="h-5 w-5 text-slate-400" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">Free</h3>
                <p className="text-xs text-slate-500">Get started</p>
              </div>
            </div>
            <div className="mb-6">
              <span className="text-4xl font-black text-white">$0</span>
              <span className="text-slate-400 text-sm ml-1">/ month</span>
            </div>
            <ul className="space-y-2.5 mb-6">
              {FREE_FEATURES.map(f => (
                <li key={f.label} className="flex items-center gap-2.5 text-sm">
                  <div className={cn(
                    'w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0',
                    f.available
                      ? 'bg-emerald-500/20 border border-emerald-500/30'
                      : 'bg-slate-800/80 border border-slate-700/30'
                  )}>
                    {f.available ? (
                      <Check className="h-2.5 w-2.5 text-emerald-400" />
                    ) : (
                      <Lock className="h-2.5 w-2.5 text-slate-600" />
                    )}
                  </div>
                  <span className={f.available ? 'text-slate-300' : 'text-slate-600'}>{f.label}</span>
                </li>
              ))}
            </ul>
            {!isPro ? (
              <Button disabled className="w-full bg-slate-700/60 text-slate-400 cursor-default rounded-xl border border-slate-600/40">
                Current Plan
              </Button>
            ) : null}
          </div>
        </div>

        {/* Pro Plan */}
        <div className={cn(
          'relative overflow-hidden rounded-2xl border transition-all duration-300',
          'bg-gradient-to-b from-violet-950/40 to-slate-900/80',
          isPro
            ? 'border-violet-500/50 ring-1 ring-violet-500/30 shadow-glow-violet'
            : 'border-violet-600/30 hover:border-violet-500/50'
        )}>
          {/* Glow effect */}
          <div className="absolute inset-0 bg-gradient-to-br from-violet-600/5 to-transparent pointer-events-none" />
          <div className="absolute -top-20 -right-20 w-40 h-40 bg-violet-600/10 rounded-full blur-3xl pointer-events-none" />

          {/* Recommended sticker */}
          {!isPro && (
            <div className="absolute top-4 right-4">
              <span className="badge-pro flex items-center gap-1">
                <Star className="h-2.5 w-2.5" />
                RECOMMENDED
              </span>
            </div>
          )}

          <div className="relative p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 rounded-xl bg-gradient-to-br from-amber-500/20 to-amber-600/10 border border-amber-500/30">
                <Crown className="h-5 w-5 text-amber-400" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">Pro</h3>
                <p className="text-xs text-violet-400">Full access</p>
              </div>
            </div>
            <div className="mb-6">
              <span className="text-4xl font-black text-white">$9</span>
              <span className="text-slate-400 text-sm ml-1">/ month</span>
              <p className="text-[11px] text-slate-500 mt-1">≈ $0.30/day • Cancel anytime</p>
            </div>
            <ul className="space-y-2.5 mb-6">
              {PRO_FEATURES.map(({ label, icon: Icon }) => (
                <li key={label} className="flex items-center gap-2.5 text-sm">
                  <div className="w-4 h-4 rounded-full bg-violet-600/20 border border-violet-500/30 flex items-center justify-center flex-shrink-0">
                    <Check className="h-2.5 w-2.5 text-violet-400" />
                  </div>
                  <span className="text-slate-300">{label}</span>
                </li>
              ))}
            </ul>

            {error && (
              <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/25 text-red-400 text-xs mb-4 animate-fade-in">
                ⚠ {error}
              </div>
            )}

            {isPro ? (
              <Button
                id="manage-billing"
                variant="outline"
                className="w-full border-violet-500/40 text-violet-300 hover:bg-violet-600/20 hover:border-violet-500/60 rounded-xl transition-all"
                onClick={() => window.open('https://billing.stripe.com/p/login/test_example', '_blank')}
              >
                <CreditCard className="mr-2 h-4 w-4" />
                Manage Billing
              </Button>
            ) : (
              <Button
                id="upgrade-to-pro"
                onClick={handleUpgrade}
                disabled={loading}
                className="w-full bg-gradient-to-r from-violet-600 to-violet-700 hover:from-violet-500 hover:to-violet-600 text-white rounded-xl btn-glow shadow-glow-violet transition-all group h-12 text-sm font-bold"
              >
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Redirecting to Stripe...
                  </>
                ) : (
                  <>
                    <Sparkles className="mr-2 h-4 w-4" />
                    Upgrade to Pro
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* ─── Testimonials ─────────────────────────── */}
      {!isPro && (
        <div className="animate-fade-in delay-200">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">What Pro users say</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {TESTIMONIALS.map(({ name, role, text, avatar }) => (
              <div key={name} className="p-4 rounded-xl border border-slate-800/60 bg-slate-900/60 card-lift">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-violet-700 flex items-center justify-center text-white text-sm font-bold">
                    {avatar}
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-white">{name}</p>
                    <p className="text-[10px] text-slate-500">{role}</p>
                  </div>
                  <div className="ml-auto flex gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-2.5 w-2.5 text-amber-400 fill-amber-400" />
                    ))}
                  </div>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed italic">"{text}"</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ─── FAQ / Trust Strip ────────────────────── */}
      <div className="flex flex-wrap items-center justify-center gap-6 p-4 rounded-xl border border-slate-800/40 bg-slate-900/40 animate-fade-in delay-300">
        {[
          { icon: Shield, text: 'SOC 2 Compliant' },
          { icon: Lock, text: 'Secure Payments' },
          { icon: CreditCard, text: 'Cancel Anytime' },
          { icon: Star, text: '4.9/5 Rating' },
        ].map(({ icon: Icon, text }) => (
          <div key={text} className="flex items-center gap-2 text-xs text-slate-500">
            <Icon className="h-3.5 w-3.5 text-slate-600" />
            {text}
          </div>
        ))}
      </div>
    </div>
  )
}
