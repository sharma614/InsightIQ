import { useState, useEffect } from 'react'
import { useAuth } from '@/context/AuthContext'
import { supabase } from '@/lib/supabase'
import { UserLineChart, RevenueBarChart, SessionsAreaChart, ConversionPieChart } from '@/components/Charts'
import { aggregateByDate, type DateRange } from '@/utils/analytics'
import { Button } from '@/components/ui/button'
import { RefreshCw, BarChart2, Download, Filter, ArrowUpRight } from 'lucide-react'

const DATE_RANGES: { label: string; value: DateRange; icon: string }[] = [
  { label: '7D', value: '7d', icon: '⚡' },
  { label: '30D', value: '30d', icon: '📅' },
  { label: '90D', value: '90d', icon: '📊' },
]

export default function ReportsPage() {
  const { user } = useAuth()
  const [dateRange, setDateRange] = useState<DateRange>('30d')
  const [chartData, setChartData] = useState<ReturnType<typeof aggregateByDate>>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchData() {
      setLoading(true)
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

        const rows = data && !error ? data : []
        setChartData(aggregateByDate(rows))
      } catch (err) {
        console.error('Reports fetch error:', err)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [user, dateRange])

  return (
    <div className="p-5 sm:p-6 space-y-6 min-h-full bg-mesh-dark page-transition">

      {/* ─── Header ───────────────────────────────── */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 animate-fade-in">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <div className="p-1.5 rounded-lg bg-blue-600/20 border border-blue-500/30">
              <BarChart2 className="h-4 w-4 text-blue-400" />
            </div>
            <span className="text-xs font-semibold text-blue-400 uppercase tracking-wider">Reports</span>
          </div>
          <h1 className="text-2xl font-black text-white">Performance Reports</h1>
          <p className="text-slate-400 text-sm mt-1">Deep-dive into your analytics metrics.</p>
        </div>

        <div className="flex items-center gap-2">
          {/* Export button */}
          <Button
            variant="outline"
            size="sm"
            className="border-slate-700/60 text-slate-400 hover:text-white hover:bg-slate-800/70 rounded-xl gap-2 transition-all"
          >
            <Download className="h-3.5 w-3.5" />
            Export
          </Button>

          {/* Filter button */}
          <Button
            variant="outline"
            size="sm"
            className="border-slate-700/60 text-slate-400 hover:text-white hover:bg-slate-800/70 rounded-xl gap-2 transition-all"
          >
            <Filter className="h-3.5 w-3.5" />
            Filter
          </Button>

          {/* Date range */}
          <div className="flex items-center gap-1 bg-slate-900/80 border border-slate-700/50 rounded-xl p-1">
            {DATE_RANGES.map(({ label, value, icon }) => (
              <button
                key={value}
                id={`reports-range-${value}`}
                onClick={() => setDateRange(value)}
                className={`
                  flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200
                  ${dateRange === value
                    ? 'bg-blue-600 text-white shadow-[0_0_12px_rgba(59,130,246,0.4)]'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                  }
                `}
              >
                <span>{icon}</span>
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ─── Charts or Empty State ─────────────────── */}
      {!loading && chartData.length === 0 ? (
        <div className="relative overflow-hidden rounded-2xl border border-slate-800/60 border-dashed bg-slate-900/40 animate-fade-in">
          <div className="flex flex-col items-center justify-center py-16 text-center px-6">
            <div className="w-16 h-16 rounded-2xl bg-slate-800/80 border border-slate-700/60 flex items-center justify-center mb-4">
              <RefreshCw className="h-7 w-7 text-slate-500" />
            </div>
            <h3 className="text-white font-bold mb-2">No Analytics Data</h3>
            <p className="text-slate-400 text-sm max-w-xs leading-relaxed">
              Data will appear here once collected in your Supabase database.
            </p>
          </div>
        </div>
      ) : (
        <div className="space-y-4 animate-fade-in delay-100">
          {/* Full-width charts */}
          <UserLineChart data={chartData} loading={loading} />
          <RevenueBarChart data={chartData} loading={loading} />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <SessionsAreaChart data={chartData} loading={loading} />
            <ConversionPieChart data={chartData} loading={loading} />
          </div>
        </div>
      )}

      {/* ─── Report cards ─────────────────────────── */}
      {!loading && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 animate-fade-in delay-200">
          {[
            { label: 'Total Data Points', value: chartData.length.toString(), icon: '📊', color: 'blue' },
            { label: 'Period Covered', value: dateRange === '7d' ? '7 days' : dateRange === '30d' ? '30 days' : '90 days', icon: '📅', color: 'violet' },
            { label: 'Report Status', value: 'Up to date', icon: '✅', color: 'emerald' },
          ].map(card => (
            <div key={card.label} className="group relative overflow-hidden rounded-xl border border-slate-800/60 bg-slate-900/60 p-4 card-lift">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs text-slate-500 font-medium">{card.label}</p>
                  <p className="text-lg font-bold text-white mt-1">{card.value}</p>
                </div>
                <div className="text-xl">{card.icon}</div>
              </div>
              <ArrowUpRight className="absolute bottom-3 right-3 h-4 w-4 text-slate-700 group-hover:text-slate-500 transition-colors" />
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
