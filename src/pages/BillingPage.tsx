import { useState } from 'react'
import { useAuth } from '@/context/AuthContext'
import { redirectToCheckout } from '@/lib/stripe'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Check, Crown, Zap, Loader2 } from 'lucide-react'
import { useSearchParams } from 'react-router-dom'

const FREE_FEATURES = [
  'Up to 3 analytics charts',
  'Last 7 days data only',
  'Basic KPI cards',
  'Email support',
]

const PRO_FEATURES = [
  'Unlimited analytics charts',
  'Last 90 days of data',
  'AI-powered insights (Gemini)',
  'Custom date ranges',
  'Priority support',
  'Stripe billing portal access',
]

export default function BillingPage() {
  const { user, subscription, isPro } = useAuth()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [searchParams] = useSearchParams()

  // Handle return from Stripe checkout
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
    <div className="p-6 space-y-6 min-h-full bg-slate-950">
      <div>
        <h1 className="text-2xl font-bold text-white">Billing & Plans</h1>
        <p className="text-slate-400 text-sm mt-1">Manage your subscription and billing.</p>
      </div>

      {successMessage && (
        <div className="p-4 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
          {successMessage}
        </div>
      )}
      {cancelMessage && (
        <div className="p-4 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-400">
          {cancelMessage}
        </div>
      )}

      {/* Current plan badge */}
      <Card className="border-slate-800 bg-slate-900">
        <CardContent className="p-6 flex items-center justify-between">
          <div>
            <p className="text-sm text-slate-400">Current Plan</p>
            <div className="flex items-center gap-2 mt-1">
              {isPro ? (
                <Crown className="h-5 w-5 text-amber-400" />
              ) : (
                <Zap className="h-5 w-5 text-slate-400" />
              )}
              <span className="text-xl font-bold text-white">
                {isPro ? 'Pro' : 'Free'}
              </span>
              <span className={`text-xs px-2 py-0.5 rounded-full ${
                subscription?.status === 'active'
                  ? 'bg-emerald-500/20 text-emerald-400'
                  : 'bg-slate-700 text-slate-400'
              }`}>
                {subscription?.status ?? 'active'}
              </span>
            </div>
          </div>
          {isPro && (
            <span className="text-sm text-slate-400">$9 / month</span>
          )}
        </CardContent>
      </Card>

      {/* Plan comparison */}
      <div className="grid md:grid-cols-2 gap-4">
        {/* Free Plan */}
        <Card className={`border-slate-800 bg-slate-900 ${!isPro ? 'ring-1 ring-slate-600' : ''}`}>
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <Zap className="h-5 w-5 text-slate-400" />
              Free
            </CardTitle>
            <CardDescription>
              <span className="text-3xl font-bold text-white">$0</span>
              <span className="text-slate-400"> / month</span>
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {FREE_FEATURES.map(f => (
              <div key={f} className="flex items-center gap-2 text-sm text-slate-300">
                <Check className="h-4 w-4 text-slate-500 flex-shrink-0" />
                {f}
              </div>
            ))}
            {!isPro && (
              <div className="pt-4">
                <Button disabled className="w-full bg-slate-700 text-slate-400 cursor-default">
                  Current Plan
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Pro Plan */}
        <Card className={`border-violet-600/40 bg-gradient-to-br from-slate-900 to-violet-950/30 ${isPro ? 'ring-1 ring-violet-500' : ''}`}>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-white flex items-center gap-2">
                <Crown className="h-5 w-5 text-amber-400" />
                Pro
              </CardTitle>
              <span className="text-xs bg-violet-600/30 text-violet-300 border border-violet-500/40 px-2 py-0.5 rounded-full">
                Recommended
              </span>
            </div>
            <CardDescription>
              <span className="text-3xl font-bold text-white">$9</span>
              <span className="text-slate-400"> / month</span>
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {PRO_FEATURES.map(f => (
              <div key={f} className="flex items-center gap-2 text-sm text-slate-300">
                <Check className="h-4 w-4 text-violet-400 flex-shrink-0" />
                {f}
              </div>
            ))}

            {error && <p className="text-red-400 text-sm">{error}</p>}

            <div className="pt-4">
              {isPro ? (
                <Button
                  id="manage-billing"
                  variant="outline"
                  className="w-full border-violet-500/40 text-violet-300 hover:bg-violet-600/20"
                  onClick={() => window.open('https://billing.stripe.com/p/login/test_example', '_blank')}
                >
                  Manage Billing
                </Button>
              ) : (
                <Button
                  id="upgrade-to-pro"
                  onClick={handleUpgrade}
                  disabled={loading}
                  className="w-full bg-violet-600 hover:bg-violet-700 text-white"
                >
                  {loading ? (
                    <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Redirecting...</>
                  ) : 'Upgrade to Pro'}
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
