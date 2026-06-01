import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '@/context/AuthContext'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { BarChart3, Loader2, Check, Eye, EyeOff, ArrowRight, Sparkles, TrendingUp, Shield, Zap } from 'lucide-react'

const FEATURES = [
  { icon: TrendingUp, label: 'Unlimited analytics charts', color: 'text-violet-400' },
  { icon: Sparkles, label: 'AI-powered insights (Gemini)', color: 'text-cyan-400' },
  { icon: Shield, label: 'Enterprise-grade security', color: 'text-emerald-400' },
  { icon: Zap, label: 'Real-time data processing', color: 'text-amber-400' },
]

const STATS = [
  { value: '10K+', label: 'Teams' },
  { value: '99.9%', label: 'Uptime' },
  { value: '< 1s', label: 'Response' },
]

export default function SignupPage() {
  const [displayName, setDisplayName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const { signUp } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    if (password.length < 6) {
      setError('Password must be at least 6 characters.')
      return
    }
    setLoading(true)
    const { error } = await signUp(email, password, displayName)
    if (error) {
      setError(error.message)
    } else {
      setSuccess(true)
      setTimeout(() => navigate('/dashboard'), 2000)
    }
    setLoading(false)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-mesh-dark relative overflow-hidden p-4">

      {/* Animated background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 -left-40 w-80 h-80 bg-violet-600/10 rounded-full blur-3xl animate-float" />
        <div className="absolute -bottom-40 -right-40 w-80 h-80 bg-cyan-500/8 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />
        <div className="absolute top-1/3 right-1/4 w-40 h-40 bg-emerald-500/5 rounded-full blur-2xl animate-float" style={{ animationDelay: '1s' }} />
      </div>

      {/* Grid dots */}
      <div className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(rgba(139,92,246,0.05) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />

      <div className="w-full max-w-5xl grid lg:grid-cols-2 gap-8 items-center relative z-10 animate-fade-in">

        {/* ─── Left column: Value Proposition ─── */}
        <div className="hidden lg:block space-y-8">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="relative p-2.5 rounded-xl bg-gradient-to-br from-violet-600 to-violet-800 shadow-glow-violet">
              <BarChart3 className="h-6 w-6 text-white" />
            </div>
            <div>
              <span className="text-2xl font-black text-white tracking-tight">InsightIQ</span>
              <div className="flex items-center gap-1.5 mt-0.5">
                <div className="status-dot-online" />
                <span className="text-[10px] text-emerald-400 font-medium">System Online</span>
              </div>
            </div>
          </div>

          {/* Headline */}
          <div className="space-y-3">
            <h2 className="text-4xl font-black text-white leading-tight">
              Turn data into{' '}
              <span className="text-gradient-violet">actionable</span>
              {' '}insights
            </h2>
            <p className="text-slate-400 text-lg leading-relaxed">
              Join thousands of teams using InsightIQ to understand their data and grow faster with AI.
            </p>
          </div>

          {/* Features */}
          <ul className="space-y-3">
            {FEATURES.map(({ icon: Icon, label, color }, i) => (
              <li
                key={label}
                className="flex items-center gap-3 animate-fade-in-left"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <div className={`flex-shrink-0 w-8 h-8 rounded-xl bg-slate-800/80 border border-slate-700/40 flex items-center justify-center`}>
                  <Icon className={`h-4 w-4 ${color}`} />
                </div>
                <span className="text-slate-300 text-sm font-medium">{label}</span>
                <Check className="h-4 w-4 text-emerald-400 ml-auto flex-shrink-0" />
              </li>
            ))}
          </ul>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 pt-2">
            {STATS.map(({ value, label }) => (
              <div key={label} className="text-center p-4 rounded-xl bg-slate-900/60 border border-slate-800/60">
                <div className="text-2xl font-black text-gradient-violet">{value}</div>
                <div className="text-xs text-slate-500 mt-1">{label}</div>
              </div>
            ))}
          </div>

          {/* Trust badge */}
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <Shield className="h-3.5 w-3.5 text-emerald-400" />
            <span>SOC 2 compliant · End-to-end encrypted · GDPR ready</span>
          </div>
        </div>

        {/* ─── Right column: Signup form ─── */}
        <div className="w-full">
          <div className="glass-dark rounded-2xl border border-white/[0.08] shadow-[0_32px_64px_rgba(0,0,0,0.6)] overflow-hidden">

            {/* Top bar */}
            <div className="h-0.5 bg-gradient-to-r from-violet-600 via-cyan-400 to-violet-600 animate-gradient bg-[length:200%_100%]" />

            <div className="p-8">
              {/* Mobile logo */}
              <div className="flex items-center gap-2 mb-6 lg:hidden">
                <div className="p-2 rounded-xl bg-gradient-to-br from-violet-600 to-violet-800">
                  <BarChart3 className="h-5 w-5 text-white" />
                </div>
                <span className="text-xl font-black text-white">InsightIQ</span>
              </div>

              {/* Heading */}
              <div className="mb-6">
                <h3 className="text-xl font-bold text-white">Create your account</h3>
                <p className="text-slate-400 text-sm mt-1">
                  Free forever.{' '}
                  <span className="text-emerald-400 font-medium">No credit card required.</span>
                </p>
              </div>

              {success ? (
                /* Success State */
                <div className="text-center py-8 space-y-4 animate-scale-in">
                  <div className="relative w-20 h-20 mx-auto">
                    <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-emerald-500/20 to-emerald-600/10 border border-emerald-500/30 flex items-center justify-center">
                      <Check className="h-10 w-10 text-emerald-400" />
                    </div>
                    <div className="absolute inset-0 rounded-2xl border border-emerald-500/40 animate-ping-once" />
                  </div>
                  <div>
                    <p className="text-white font-bold text-lg">Account created! 🎉</p>
                    <p className="text-slate-400 text-sm mt-1">Redirecting to your dashboard...</p>
                  </div>
                  <div className="flex justify-center gap-1">
                    {[0, 1, 2].map(i => (
                      <div key={i} className="w-2 h-2 rounded-full bg-violet-500 animate-bounce" style={{ animationDelay: `${i * 0.15}s` }} />
                    ))}
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Display Name */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Display Name</label>
                    <Input
                      id="displayName"
                      type="text"
                      placeholder="Jane Doe"
                      value={displayName}
                      onChange={e => setDisplayName(e.target.value)}
                      required
                      className="bg-slate-800/60 border-slate-700/60 text-white placeholder-slate-500 focus:border-violet-500 rounded-xl h-11 transition-all"
                    />
                  </div>

                  {/* Email */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Email</label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="you@example.com"
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      required
                      className="bg-slate-800/60 border-slate-700/60 text-white placeholder-slate-500 focus:border-violet-500 rounded-xl h-11 transition-all"
                    />
                  </div>

                  {/* Password */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Password</label>
                    <div className="relative">
                      <Input
                        id="password"
                        type={showPassword ? 'text' : 'password'}
                        placeholder="Min. 6 characters"
                        value={password}
                        onChange={e => setPassword(e.target.value)}
                        required
                        className="bg-slate-800/60 border-slate-700/60 text-white placeholder-slate-500 focus:border-violet-500 rounded-xl h-11 pr-10 transition-all"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(v => !v)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors"
                      >
                        {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                    {/* Password strength indicator */}
                    {password.length > 0 && (
                      <div className="flex gap-1 mt-1.5">
                        {[0, 1, 2, 3].map(i => (
                          <div
                            key={i}
                            className={`h-1 flex-1 rounded-full transition-all duration-300 ${
                              password.length >= (i + 1) * 3
                                ? i < 2 ? 'bg-red-500' : i === 2 ? 'bg-amber-500' : 'bg-emerald-500'
                                : 'bg-slate-700'
                            }`}
                          />
                        ))}
                        <span className="text-[10px] text-slate-500 ml-1 self-center">
                          {password.length < 6 ? 'Weak' : password.length < 10 ? 'Good' : 'Strong'}
                        </span>
                      </div>
                    )}
                  </div>

                  {error && (
                    <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/25 text-red-400 text-sm flex items-start gap-2 animate-fade-in">
                      <span>⚠</span>
                      <span>{error}</span>
                    </div>
                  )}

                  <Button
                    id="signup-submit"
                    type="submit"
                    disabled={loading}
                    className="w-full bg-gradient-to-r from-violet-600 to-violet-700 hover:from-violet-500 hover:to-violet-600 text-white font-semibold h-11 rounded-xl btn-glow shadow-glow-violet transition-all duration-200 group"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Creating account...
                      </>
                    ) : (
                      <>
                        Get started free
                        <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                      </>
                    )}
                  </Button>

                  <p className="text-center text-[11px] text-slate-600">
                    By signing up, you agree to our{' '}
                    <span className="text-slate-500 hover:text-slate-400 cursor-pointer">Terms</span>{' '}
                    and{' '}
                    <span className="text-slate-500 hover:text-slate-400 cursor-pointer">Privacy Policy</span>
                  </p>
                </form>
              )}

              {/* Sign in link */}
              <div className="mt-6 text-center text-sm text-slate-400">
                Already have an account?{' '}
                <Link to="/login" className="text-violet-400 hover:text-violet-300 font-semibold transition-colors hover:underline underline-offset-2">
                  Sign in →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
