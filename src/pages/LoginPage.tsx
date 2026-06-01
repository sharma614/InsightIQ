import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '@/context/AuthContext'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { BarChart3, Loader2, Eye, EyeOff, ArrowRight, Zap } from 'lucide-react'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const { signIn } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setLoading(true)
    const { error } = await signIn(email, password)
    if (error) {
      setError(error.message)
    } else {
      navigate('/dashboard')
    }
    setLoading(false)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-mesh-dark relative overflow-hidden p-4">

      {/* Animated background orbs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-32 -right-32 w-96 h-96 bg-violet-600/12 rounded-full blur-3xl animate-float" />
        <div className="absolute -bottom-32 -left-32 w-80 h-80 bg-cyan-500/8 rounded-full blur-3xl animate-float" style={{ animationDelay: '1.5s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-violet-800/5 rounded-full blur-3xl" />

        {/* Floating particles */}
        {['✦', '◆', '●', '✧', '○'].map((char, i) => (
          <div
            key={i}
            className="absolute text-violet-500/20 text-xs animate-float"
            style={{
              left: `${15 + i * 17}%`,
              top: `${20 + (i % 3) * 25}%`,
              animationDelay: `${i * 0.7}s`,
              fontSize: `${10 + i * 2}px`,
            }}
          >
            {char}
          </div>
        ))}
      </div>

      {/* Grid pattern */}
      <div className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(rgba(139,92,246,0.06) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />

      {/* Login card */}
      <div className="w-full max-w-md animate-scale-in relative z-10">
        {/* Glass card */}
        <div className="glass-dark rounded-2xl border border-white/[0.08] shadow-[0_32px_64px_rgba(0,0,0,0.6)] overflow-hidden">

          {/* Top accent bar */}
          <div className="h-0.5 bg-gradient-to-r from-violet-600 via-cyan-400 to-violet-600 animate-gradient bg-[length:200%_100%]" />

          <div className="p-8">
            {/* Logo */}
            <div className="flex flex-col items-center gap-3 mb-8">
              <div className="relative">
                <div className="p-3 rounded-2xl bg-gradient-to-br from-violet-600 to-violet-800 shadow-glow-violet">
                  <BarChart3 className="h-7 w-7 text-white" />
                </div>
                <div className="absolute -top-1 -right-1">
                  <span className="badge-new text-[9px] px-1.5 py-0.5">LIVE</span>
                </div>
              </div>
              <div className="text-center">
                <h1 className="text-2xl font-black text-white tracking-tight">InsightIQ</h1>
                <p className="text-slate-400 text-sm mt-1">Analytics Intelligence Platform</p>
              </div>
            </div>

            {/* Heading */}
            <div className="mb-6 text-center">
              <h2 className="text-xl font-bold text-white">Welcome back 👋</h2>
              <p className="text-slate-500 text-sm mt-1">Sign in to your dashboard</p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Email */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Email</label>
                <div className="relative group">
                  <Input
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    required
                    className="bg-slate-800/60 border-slate-700/60 text-white placeholder-slate-500 focus:border-violet-500 focus:ring-violet-500/20 rounded-xl h-11 pr-4 transition-all duration-200 hover:border-slate-600 group-hover:border-slate-600"
                  />
                  <div className="absolute inset-0 rounded-xl ring-0 focus-within:ring-2 focus-within:ring-violet-500/20 pointer-events-none transition-all" />
                </div>
              </div>

              {/* Password */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Password</label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="••••••••"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    required
                    className="bg-slate-800/60 border-slate-700/60 text-white placeholder-slate-500 focus:border-violet-500 focus:ring-violet-500/20 rounded-xl h-11 pr-10 transition-all duration-200"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(v => !v)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              {/* Error */}
              {error && (
                <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/25 text-red-400 text-sm flex items-start gap-2 animate-fade-in">
                  <span className="text-red-400 mt-0.5">⚠</span>
                  <span>{error}</span>
                </div>
              )}

              {/* Submit */}
              <Button
                id="login-submit"
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-violet-600 to-violet-700 hover:from-violet-500 hover:to-violet-600 text-white font-semibold h-11 rounded-xl btn-glow shadow-glow-violet transition-all duration-200 group"
              >
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Signing in...
                  </>
                ) : (
                  <>
                    Sign In
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </Button>
            </form>

            {/* Divider */}
            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-slate-800" />
              </div>
              <div className="relative flex justify-center text-xs text-slate-600">
                <span className="px-3 bg-transparent">or</span>
              </div>
            </div>

            {/* Sign up link */}
            <div className="text-center">
              <p className="text-sm text-slate-400">
                Don't have an account?{' '}
                <Link
                  to="/signup"
                  className="text-violet-400 hover:text-violet-300 font-semibold transition-colors hover:underline underline-offset-2"
                >
                  Create one free →
                </Link>
              </p>
            </div>
          </div>

          {/* Bottom features strip */}
          <div className="border-t border-slate-800/60 bg-slate-900/40 px-8 py-4">
            <div className="flex items-center justify-center gap-6">
              {['Real-time analytics', 'AI insights', 'Secure'].map((f, i) => (
                <div key={i} className="flex items-center gap-1.5 text-[11px] text-slate-500">
                  <Zap className="h-3 w-3 text-violet-500" />
                  {f}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer text */}
        <p className="text-center text-xs text-slate-600 mt-4">
          Protected by enterprise-grade security
        </p>
      </div>
    </div>
  )
}
