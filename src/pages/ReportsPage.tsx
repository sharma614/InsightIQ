import { useState, useEffect } from 'react'
import { useAuth } from '@/context/AuthContext'
import { supabase } from '@/lib/supabase'
import { UserLineChart, RevenueBarChart, SessionsAreaChart, ConversionPieChart } from '@/components/Charts'
import { aggregateByDate, type DateRange } from '@/utils/analytics'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { RefreshCw } from 'lucide-react'

const DATE_RANGES: { label: string; value: DateRange }[] = [
  { label: 'Last 7 Days', value: '7d' },
  { label: 'Last 30 Days', value: '30d' },
  { label: 'Last 90 Days', value: '90d' },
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
    <div className="p-6 space-y-6 min-h-full bg-slate-950">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Reports</h1>
          <p className="text-slate-400 text-sm mt-1">Deep-dive into your performance metrics.</p>
        </div>
        <div className="flex items-center gap-2 bg-slate-800 rounded-lg p-1">
          {DATE_RANGES.map(({ label, value }) => (
            <Button
              key={value}
              id={`reports-range-${value}`}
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

      <div className="grid grid-cols-1 gap-4">
        {!loading && chartData.length === 0 ? (
          <Card className="border-slate-800 bg-slate-900 border-dashed">
            <CardContent className="flex flex-col items-center justify-center py-12 text-center">
              <div className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center mb-4">
                <RefreshCw className="h-6 w-6 text-slate-500" />
              </div>
              <p className="text-white font-medium">No Analytics Data To Display</p>
              <p className="text-slate-400 text-sm mt-1 max-w-xs">
                Data will appear here once it is collected in your Supabase database.
              </p>
            </CardContent>
          </Card>
        ) : (
          <>
            <UserLineChart data={chartData} loading={loading} />
            <RevenueBarChart data={chartData} loading={loading} />
            <SessionsAreaChart data={chartData} loading={loading} />
            <ConversionPieChart data={chartData} loading={loading} />
          </>
        )}
      </div>
    </div>
  )
}
