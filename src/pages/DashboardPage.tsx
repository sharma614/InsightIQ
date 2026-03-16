import { useState, useEffect, useCallback } from 'react'
import { useAuth } from '@/context/AuthContext'
import { supabase } from '@/lib/supabase'
import { generateInsights } from '@/lib/gemini'
import { KPICards } from '@/components/KPICards'
import { UserLineChart, RevenueBarChart, SessionsAreaChart, ConversionPieChart } from '@/components/Charts'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
  aggregateByDate, calculateKPIs, serializeForAI,
  type DateRange
} from '@/utils/analytics'
import { Sparkles, RefreshCw, Lock } from 'lucide-react'
import { Link } from 'react-router-dom'

const DATE_RANGES: { label: string; value: DateRange }[] = [
  { label: 'Last 7 Days', value: '7d' },
  { label: 'Last 30 Days', value: '30d' },
  { label: 'Last 90 Days', value: '90d' },
]

export default function DashboardPage() {
  const { user, isPro } = useAuth()
  const [dateRange, setDateRange] = useState<DateRange>('30d')
  const [chartData, setChartData] = useState<ReturnType<typeof aggregateByDate>>([])
  const [kpis, setKpis] = useState<ReturnType<typeof calculateKPIs>>([])
  const [loading, setLoading] = useState(true)

  // AI insights state
  const [aiInsight, setAiInsight] = useState<string | null>(null)
  const [aiLoading, setAiLoading] = useState(false)
  const [aiError, setAiError] = useState<string | null>(null)

  // Fetch analytics data from Supabase, falling back to mock data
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

      // Use real data if available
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

  // Fetch AI insights from Google Gemini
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
    <div className="p-6 space-y-6 min-h-full bg-slate-950">
      {/* Page header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Analytics Dashboard</h1>
          <p className="text-slate-400 text-sm mt-1">Monitor your key metrics and performance trends.</p>
        </div>

        {/* Date range filter */}
        <div className="flex items-center gap-2 bg-slate-800 rounded-lg p-1">
          {DATE_RANGES.map(({ label, value }) => (
            <Button
              key={value}
              id={`date-range-${value}`}
              size="sm"
              variant="ghost"
              onClick={() => setDateRange(value)}
              className={
                dateRange === value
                  ? 'bg-violet-600 text-white hover:bg-violet-700 text-xs'
                  : 'text-slate-400 hover:text-white text-xs'
              }
            >
              {label}
            </Button>
          ))}
        </div>
      </div>

      {/* KPI Cards */}
      <KPICards kpis={kpis} loading={loading} />

      {/* Charts Grid */}
      {!loading && chartData.length === 0 ? (
        <Card className="border-slate-800 bg-slate-900 border-dashed">
          <CardContent className="flex flex-col items-center justify-center py-12 text-center">
            <div className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center mb-4">
              <RefreshCw className="h-6 w-6 text-slate-500" />
            </div>
            <p className="text-white font-medium">No Data Found</p>
            <p className="text-slate-400 text-sm mt-1 max-w-xs">
              Connect a data source or manually insert records into the <code className="bg-slate-800 px-1 rounded text-violet-400">analytics_data</code> table to see your metrics.
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <UserLineChart data={chartData} loading={loading} />
          <RevenueBarChart data={chartData} loading={loading} />
          <SessionsAreaChart data={chartData} loading={loading} />
          <ConversionPieChart data={chartData} loading={loading} />
        </div>
      )}

      {/* AI Insights Section */}
      <Card className="border-slate-800 bg-slate-900">
        <CardHeader className="flex flex-row items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-violet-400" />
            <CardTitle className="text-base text-white">AI Insights</CardTitle>
            {!isPro && (
              <span className="text-xs bg-amber-500/20 text-amber-400 border border-amber-500/30 px-2 py-0.5 rounded-full">
                Pro
              </span>
            )}
          </div>
          {isPro && (
            <Button
              id="generate-insights"
              size="sm"
              onClick={handleGetInsights}
              disabled={aiLoading || loading}
              className="bg-violet-600 hover:bg-violet-700 text-white gap-2"
            >
              {aiLoading ? (
                <><RefreshCw className="h-3 w-3 animate-spin" /> Analyzing...</>
              ) : (
                <><Sparkles className="h-3 w-3" /> Generate Insights</>
              )}
            </Button>
          )}
        </CardHeader>
        <CardContent>
          {!isPro ? (
            // Upgrade prompt for free users
            <div className="flex flex-col items-center justify-center py-8 gap-4 text-center">
              <div className="w-12 h-12 rounded-full bg-violet-600/20 flex items-center justify-center">
                <Lock className="h-6 w-6 text-violet-400" />
              </div>
              <div>
                <p className="text-white font-medium">Unlock AI-Powered Insights</p>
                <p className="text-slate-400 text-sm mt-1">
                  Upgrade to Pro to get AI-generated analysis of your data trends and recommendations.
                </p>
              </div>
              <Button asChild className="bg-violet-600 hover:bg-violet-700 text-white">
                <Link to="/billing">Upgrade to Pro — $9/month</Link>
              </Button>
            </div>
          ) : aiLoading ? (
            // Loading skeleton while AI generates
            <div className="space-y-2">
              <Skeleton className="h-4 w-full bg-slate-800" />
              <Skeleton className="h-4 w-5/6 bg-slate-800" />
              <Skeleton className="h-4 w-4/5 bg-slate-800" />
            </div>
          ) : aiError ? (
            <p className="text-red-400 text-sm">{aiError}</p>
          ) : aiInsight ? (
            <p className="text-slate-300 text-sm leading-relaxed">{aiInsight}</p>
          ) : (
            <p className="text-slate-500 text-sm">
              Click "Generate Insights" to get an AI-powered analysis of your current data.
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
