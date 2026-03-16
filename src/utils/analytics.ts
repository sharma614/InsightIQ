import type { AnalyticsData } from '@/lib/supabase'
import { subDays, format } from 'date-fns'

export type DateRange = '7d' | '30d' | '90d'

export type KPIData = {
  label: string
  value: string
  change: number // percentage
  trend: 'up' | 'down'
}

// Explicit type for chart rows — allows dynamic metric key access
export type ChartRow = {
  date: string
  users?: number
  revenue?: number
  sessions?: number
  conversions?: number
  [key: string]: string | number | undefined
}

/**
 * Generates deterministic mock analytics data for a given date range.
 * This is used when real Supabase data is not yet available.
 */
export function generateMockData(range: DateRange): AnalyticsData[] {
  const days = range === '7d' ? 7 : range === '30d' ? 30 : 90
  const metrics = ['users', 'revenue', 'sessions', 'conversions']
  const data: AnalyticsData[] = []

  for (let i = days - 1; i >= 0; i--) {
    const date = format(subDays(new Date(), i), 'yyyy-MM-dd')
    metrics.forEach(metric => {
      const base = { users: 1200, revenue: 4500, sessions: 3800, conversions: 68 }[metric] ?? 100
      const noise = (Math.sin(i * 0.4 + metric.length) + 1) * 0.3
      data.push({
        id: `mock-${metric}-${i}`,
        user_id: 'mock-user',
        metric,
        value: Math.round(base * (0.7 + noise)),
        date,
        created_at: date,
      })
    })
  }
  return data
}

/**
 * Aggregates raw analytics rows into chart-ready data grouped by date.
 */
export function aggregateByDate(data: AnalyticsData[]): ChartRow[] {
  const map = new Map<string, ChartRow>()

  data.forEach(row => {
    const existing = map.get(row.date) ?? { date: row.date }
    map.set(row.date, { ...existing, [row.metric]: row.value })
  })

  return Array.from(map.values())
    .sort((a, b) => a.date.localeCompare(b.date))
}

/**
 * Helper: reads a numeric value from a ChartRow by key, defaulting to 0.
 */
function num(row: ChartRow, key: string): number {
  return Number(row[key] ?? 0)
}

/**
 * Calculates KPI summary cards from the aggregated chart data.
 */
export function calculateKPIs(data: ChartRow[]): KPIData[] {
  if (data.length < 2) {
    return [
      { label: 'Total Users', value: '0', change: 0, trend: 'up' },
      { label: 'Revenue', value: '$0', change: 0, trend: 'up' },
      { label: 'Sessions', value: '0', change: 0, trend: 'up' },
      { label: 'Conversion Rate', value: '0%', change: 0, trend: 'up' },
    ]
  }

  const latest = data[data.length - 1]
  const previous = data[Math.floor(data.length / 2)]

  const pctChange = (curr: number, prev: number) =>
    prev === 0 ? 0 : Math.round(((curr - prev) / prev) * 100)

  const users = num(latest, 'users')
  const revenue = num(latest, 'revenue')
  const sessions = num(latest, 'sessions')
  const conversions = num(latest, 'conversions')
  const conversionRate = sessions > 0 ? ((conversions / sessions) * 100).toFixed(1) : '0.0'

  return [
    {
      label: 'Total Users',
      value: users.toLocaleString(),
      change: pctChange(users, num(previous, 'users')),
      trend: users >= num(previous, 'users') ? 'up' : 'down',
    },
    {
      label: 'Revenue',
      value: `$${revenue.toLocaleString()}`,
      change: pctChange(revenue, num(previous, 'revenue')),
      trend: revenue >= num(previous, 'revenue') ? 'up' : 'down',
    },
    {
      label: 'Sessions',
      value: sessions.toLocaleString(),
      change: pctChange(sessions, num(previous, 'sessions')),
      trend: sessions >= num(previous, 'sessions') ? 'up' : 'down',
    },
    {
      label: 'Conversion Rate',
      value: `${conversionRate}%`,
      change: pctChange(conversions, num(previous, 'conversions')),
      trend: conversions >= num(previous, 'conversions') ? 'up' : 'down',
    },
  ]
}

/**
 * Serializes analytics data summary for AI insights generation.
 */
export function serializeForAI(kpis: KPIData[], chartData: ChartRow[]): string {
  const kpiSummary = kpis.map(k =>
    `${k.label}: ${k.value} (${k.change > 0 ? '+' : ''}${k.change}%)`
  ).join(', ')
  const recentDays = chartData.slice(-7)
  const trend = recentDays.map(d =>
    `${d.date}: users=${d.users ?? 0}, revenue=${d.revenue ?? 0}, sessions=${d.sessions ?? 0}`
  ).join('\n')
  return `KPI Summary: ${kpiSummary}\n\nLast 7 days trend:\n${trend}`
}
