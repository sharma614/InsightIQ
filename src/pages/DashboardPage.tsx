import { useState, useEffect, useCallback } from 'react'
import { useAuth } from '@/context/AuthContext'
import { supabase } from '@/lib/supabase'
import { generateInsights } from '@/lib/gemini'
import { KPICards } from '@/components/KPICards'
import { UserLineChart, RevenueBarChart, SessionsAreaChart, ConversionPieChart } from '@/components/Charts'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import {
  aggregateByDate, calculateKPIs, serializeForAI,
  type DateRange
} from '@/utils/analytics'
import {
  Sparkles, RefreshCw, Lock, TrendingUp, Zap,
  BarChart3, ArrowUpRight, Calendar, Activity, Database
} from 'lucide-react'
import { Link } from 'react-router-dom'

const DATE_RANGES: { label: string; value: DateRange; icon: string }[] = [
  { label: '7D', value: '7d', icon: '⚡' },
  { label: '30D', value: '30d', icon: '📅' },
  { label: '90D', value: '90d', icon: '📊' },
]

export default function DashboardPage() {
  const { user, isPro } = useAuth()
  const [dateRange, setDateRange] = useState<DateRange>('30d')
  const [chartData, setChartData] = useState<ReturnType<typeof aggregateByDate>>([])
  const [kpis, setKpis] = useState<ReturnType<typeof calculateKPIs>>([])
  const [loading, setLoading] = useState(true)

  const [aiInsight, setAiInsight] = useState<string | null>(null)
  const [aiLoading, setAiLoading] = useState(false)
  const [aiError, setAiError] = useState<string | null>(null)

  const fetchData = useCallback(async () => {
    setLoading(true)
    setAiInsight(null)
    try {
      const days = dateRange === '7d' ? 7 : dateRange === '30d' ? 30 : 90
      const fromDate = new Date()
      fromDate.setDate(fromDate.getDate() - days)

      const { data, error } = await supabase
        .from('analytics_data')
        .select('*')
        .eq('user_id', user?.id)
        .gte('date', fromDate.toISOString().split('T')[0])
        .order('date', { ascending: true })

      const rows = (data && !error) ? data : []
      const aggregated = rows.length > 0 ? aggregateByDate(rows) : []
      setChartData(aggregated)
      setKpis(calculateKPIs(aggregated))
    } catch (err) {
      console.error('Fetch error:', err)
    } finally {
      setLoading(false)
    }
  }, [user, dateRange])

  useEffect(() => { fetchData() }, [fetchData])

  const handleGetInsights = async () => {
    if (!isPro) return
    setAiLoading(true)
    setAiError(null)
    try {
      const summary = serializeForAI(kpis, chartData)
      const insight = await generateInsights(summary)
      setAiInsight(insight)
    } catch (err) {
      setAiError('Failed to generate insights. Please check your Gemini API key.')
    } finally {
      setAiLoading(false)
    }
  }

  return (
    <div className="p-5 sm:p-6 space-y-6 min-h-full bg-mesh-dark page-transition">

      {/* ─── Page Header ──────────────────────────────── */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 animate-fade-in">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <div className="p-1.5 rounded-lg bg-violet-600/20 border border-violet-500/30">
              <BarChart3 className="h-4 w-4 text-violet-400" />
            </div>
            <span className="text-xs font-semibold text-violet-400 uppercase tracking-wider">Analytics</span>
          </div>
          <h1 className="text-2xl font-black text-white">
            Analytics Dashboard
          </h1>
          <p className="text-slate-400 text-sm mt-1">
            Monitor your key metrics and performance trends in real-time.
          </p>
        </div>

        {/* Right controls */}
        <div className="flex items-center gap-2">
          {/* Refresh button */}
          <Button
            id="refresh-data"
            variant="ghost"
            size="sm"
            onClick={fetchData}
            disabled={loading}
            className="text-slate-400 hover:text-white hover:bg-slate-800/70 rounded-xl border border-slate-700/40 transition-all"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
          </Button>

          {/* Date range filter */}
          <div className="flex items-center gap-1 bg-slate-900/80 border border-slate-700/50 rounded-xl p-1">
            {DATE_RANGES.map(({ label, value, icon }) => (
              <button
                key={value}
                id={`date-range-${value}`}
                onClick={() => setDateRange(value)}
                className={`
                  flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200
                  ${dateRange === value
                    ? 'bg-violet-600 text-white shadow-glow-violet'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                  }
                `}
              >
                <span className="text-xs">{icon}</span>
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ─── Status Bar ───────────────────────────────── */}
      <div className="flex items-center gap-4 px-4 py-2.5 rounded-xl bg-slate-900/60 border border-slate-800/40 animate-fade-in delay-100">
        <div className="flex items-center gap-2 text-xs text-slate-400">
          <div className="status-dot-online" />
          <span>Live data</span>
        </div>
        <div className="h-3 w-px bg-slate-700/60" />
        <div className="flex items-center gap-1.5 text-xs text-slate-400">
          <Database className="h-3 w-3" />
          <span>Supabase</span>
        </div>
        <div className="h-3 w-px bg-slate-700/60" />
        <div className="flex items-center gap-1.5 text-xs text-slate-400">
          <Activity className="h-3 w-3" />
          <span>
            Range: {dateRange === '7d' ? '7 days' : dateRange === '30d' ? '30 days' : '90 days'}
          </span>
        </div>
        <div className="flex-1" />
        <span className="text-[10px] text-slate-600">
          Updated just now
        </span>
      </div>

      {/* ─── KPI Cards ────────────────────────────────── */}
      <div className="animate-fade-in delay-150">
        <KPICards kpis={kpis} loading={loading} />
      </div>

      {/* ─── Charts ───────────────────────────────────── */}
      {!loading && chartData.length === 0 ? (
        /* Empty state */
        <div className="relative overflow-hidden rounded-2xl border border-slate-800/60 border-dashed bg-slate-900/40 animate-fade-in delay-200">
          <div className="absolute inset-0 bg-gradient-to-br from-violet-600/3 to-cyan-500/3" />
          <div className="flex flex-col items-center justify-center py-16 text-center px-6">
            <div className="relative mb-6">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700/60 flex items-center justify-center">
                <RefreshCw className="h-8 w-8 text-slate-500" />
              </div>
              <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-violet-600/30 border border-violet-500/40 flex items-center justify-center">
                <span className="text-xs">?</span>
              </div>
            </div>
            <h3 className="text-white font-bold text-lg mb-2">No Data Found</h3>
            <p className="text-slate-400 text-sm max-w-sm leading-relaxed">
              Connect a data source or insert records into the{' '}
              <code className="px-1.5 py-0.5 rounded bg-slate-800/80 border border-slate-700/60 text-violet-400 font-mono text-xs">
                analytics_data
              </code>{' '}
              table to see your metrics.
            </p>
            <div className="flex gap-3 mt-6">
              <Button
                variant="outline"
                size="sm"
                className="border-slate-700 text-slate-300 hover:bg-slate-800 rounded-xl"
                onClick={fetchData}
              >
                <RefreshCw className="h-3.5 w-3.5 mr-1.5" />
                Retry
              </Button>
              <Button
                asChild
                size="sm"
                className="bg-violet-600 hover:bg-violet-700 text-white rounded-xl btn-glow"
              >
                <Link to="/settings">Go to Settings</Link>
              </Button>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 animate-fade-in delay-200">
          <UserLineChart data={chartData} loading={loading} />
          <RevenueBarChart data={chartData} loading={loading} />
          <SessionsAreaChart data={chartData} loading={loading} />
          <ConversionPieChart data={chartData} loading={loading} />
        </div>
      )}

      {/* ─── AI Insights Widget ───────────────────────── */}
      <div className="relative overflow-hidden rounded-2xl border border-slate-800/60 bg-slate-900/80 backdrop-blur-sm animate-fade-in delay-300">
        {/* Animated gradient top border */}
        <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-violet-500 via-cyan-400 to-violet-500 animate-gradient bg-[length:200%_100%]" />

        {/* Background glow */}
        <div className="absolute -top-10 right-10 w-40 h-40 bg-violet-600/8 rounded-full blur-3xl" />
        <div className="absolute -bottom-10 left-10 w-40 h-40 bg-cyan-500/5 rounded-full blur-3xl" />

        <div className="relative p-5">
          {/* Header */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="p-2 rounded-xl bg-gradient-to-br from-violet-600/30 to-violet-800/20 border border-violet-500/30">
                  <Sparkles className="h-4 w-4 text-violet-400" />
                </div>
                <div className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-violet-500 rounded-full border border-slate-900 animate-ping" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-white">AI Insights</span>
                  {!isPro ? (
                    <span className="badge-pro">PRO</span>
                  ) : (
                    <span className="badge-beta">GEMINI</span>
                  )}
                </div>
                <p className="text-[10px] text-slate-500 mt-0.5">Powered by Google Gemini</p>
              </div>
            </div>

            {isPro && (
              <Button
                id="generate-insights"
                size="sm"
                onClick={handleGetInsights}
                disabled={aiLoading || loading}
                className="bg-gradient-to-r from-violet-600 to-violet-700 hover:from-violet-500 hover:to-violet-600 text-white gap-2 rounded-xl btn-glow shadow-glow-violet transition-all duration-200"
              >
                {aiLoading ? (
                  <>
                    <RefreshCw className="h-3.5 w-3.5 animate-spin" />
                    <span>Analyzing...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>Generate Insights</span>
                  </>
                )}
              </Button>
            )}
          </div>

          {/* Content */}
          {!isPro ? (
            <div className="flex flex-col sm:flex-row items-center gap-6 py-6">
              <div className="flex flex-col items-center text-center sm:text-left sm:items-start gap-3 flex-1">
                <div className="flex items-center gap-2">
                  <div className="p-2.5 rounded-xl bg-violet-600/15 border border-violet-500/25">
                    <Lock className="h-5 w-5 text-violet-400" />
                  </div>
                  <div>
                    <p className="text-white font-bold">Unlock AI-Powered Insights</p>
                    <p className="text-slate-400 text-xs mt-0.5">
                      Get AI-generated analysis of your data trends
                    </p>
                  </div>
                </div>
                <ul className="space-y-1.5 text-xs text-slate-400">
                  {['Smart trend detection', 'Revenue forecasting', 'User behavior analysis', 'Actionable recommendations'].map(f => (
                    <li key={f} className="flex items-center gap-2">
                      <div className="w-4 h-4 rounded-full bg-violet-600/20 border border-violet-500/30 flex items-center justify-center flex-shrink-0">
                        <TrendingUp className="h-2.5 w-2.5 text-violet-400" />
                      </div>
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
              <Button
                asChild
                className="bg-gradient-to-r from-violet-600 to-violet-700 hover:from-violet-500 hover:to-violet-600 text-white rounded-xl btn-glow shadow-glow-violet px-6 flex-shrink-0"
              >
                <Link to="/billing" className="flex items-center gap-2">
                  <Zap className="h-4 w-4" />
                  Upgrade to Pro — $9/mo
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </Button>
            </div>
          ) : aiLoading ? (
            <div className="space-y-3 py-2">
              <div className="flex items-center gap-2 text-xs text-violet-400 mb-3">
                <RefreshCw className="h-3 w-3 animate-spin" />
                <span>Gemini is analyzing your data...</span>
              </div>
              {[1, 0.9, 0.75, 0.85, 0.6].map((w, i) => (
                <Skeleton
                  key={i}
                  className="h-3 bg-slate-800/80 rounded"
                  style={{ width: `${w * 100}%` }}
                />
              ))}
            </div>
          ) : aiError ? (
            <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/25 text-red-400 text-sm">
              <p className="font-medium mb-1">⚠️ Error</p>
              <p className="text-xs">{aiError}</p>
            </div>
          ) : aiInsight ? (
            <div className="relative">
              <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-gradient-to-b from-violet-500 to-cyan-500 rounded-full" />
              <div className="pl-4">
                <p className="text-slate-300 text-sm leading-relaxed">{aiInsight}</p>
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-3 py-4 text-slate-500 text-sm">
              <div className="p-2 rounded-lg bg-slate-800/60 border border-slate-700/40">
                <Sparkles className="h-4 w-4" />
              </div>
              <div>
                <p className="text-slate-400">Ready to analyze your data</p>
                <p className="text-xs text-slate-600 mt-0.5">Click "Generate Insights" to get an AI-powered analysis</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ─── Quick Actions Footer ─────────────────────── */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 animate-fade-in delay-400">
        {[
          { icon: '📋', label: 'View Full Reports', desc: 'Deep-dive analysis', to: '/reports', color: 'violet' },
          { icon: '🎤', label: 'Voice Notes', desc: 'Record & transcribe', to: '/voice-notes', color: 'cyan' },
          { icon: '⚙️', label: 'Settings', desc: 'Manage your account', to: '/settings', color: 'slate' },
        ].map(action => (
          <Link
            key={action.to}
            to={action.to}
            className="group flex items-center gap-3 p-4 rounded-xl border border-slate-800/60 bg-slate-900/60 hover:bg-slate-800/60 hover:border-slate-700/60 transition-all duration-200 card-lift"
          >
            <div className="w-9 h-9 rounded-xl bg-slate-800/80 border border-slate-700/40 flex items-center justify-center text-base group-hover:scale-110 transition-transform duration-200">
              {action.icon}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-white group-hover:text-violet-300 transition-colors">{action.label}</p>
              <p className="text-[11px] text-slate-500 mt-0.5">{action.desc}</p>
            </div>
            <ArrowUpRight className="h-4 w-4 text-slate-600 group-hover:text-violet-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200" />
          </Link>
        ))}
      </div>
    </div>
  )
}
