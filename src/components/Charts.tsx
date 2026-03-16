import {
  ResponsiveContainer,
  LineChart, Line,
  BarChart, Bar,
  AreaChart, Area,
  PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend,
} from 'recharts'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import type { ChartRow } from '@/utils/analytics'

const COLORS = ['#8b5cf6', '#10b981', '#3b82f6', '#f59e0b', '#ef4444']

const commonProps = {
  margin: { top: 5, right: 10, left: 0, bottom: 5 },
}

const axisProps = {
  tick: { fill: '#94a3b8', fontSize: 11 },
  axisLine: { stroke: '#334155' },
  tickLine: false,
}

const tooltipStyle = {
  contentStyle: {
    backgroundColor: '#1e293b',
    border: '1px solid #334155',
    borderRadius: '8px',
    color: '#f1f5f9',
    fontSize: 12,
  },
}

// --- Line Chart ---
interface LineChartCardProps {
  data: ChartRow[]
  loading: boolean
}

export function UserLineChart({ data, loading }: LineChartCardProps) {
  if (loading) return <ChartSkeleton title="User Growth" />
  return (
    <Card className="border-slate-800 bg-slate-900">
      <CardHeader>
        <CardTitle className="text-sm font-semibold text-slate-300">User Growth</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={220}>
          <LineChart data={data} {...commonProps}>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
            <XAxis dataKey="date" {...axisProps} tickFormatter={d => d.slice(5)} />
            <YAxis {...axisProps} />
            <Tooltip {...tooltipStyle} />
            <Legend wrapperStyle={{ fontSize: 11, color: '#94a3b8' }} />
            <Line type="monotone" dataKey="users" stroke="#8b5cf6" strokeWidth={2} dot={false} name="Users" />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}

// --- Bar Chart ---
export function RevenueBarChart({ data, loading }: LineChartCardProps) {
  if (loading) return <ChartSkeleton title="Revenue" />
  return (
    <Card className="border-slate-800 bg-slate-900">
      <CardHeader>
        <CardTitle className="text-sm font-semibold text-slate-300">Revenue</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={data} {...commonProps}>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
            <XAxis dataKey="date" {...axisProps} tickFormatter={d => d.slice(5)} />
            <YAxis {...axisProps} />
            <Tooltip {...tooltipStyle} />
            <Legend wrapperStyle={{ fontSize: 11, color: '#94a3b8' }} />
            <Bar dataKey="revenue" fill="#10b981" name="Revenue ($)" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}

// --- Area Chart ---
export function SessionsAreaChart({ data, loading }: LineChartCardProps) {
  if (loading) return <ChartSkeleton title="Sessions" />
  return (
    <Card className="border-slate-800 bg-slate-900">
      <CardHeader>
        <CardTitle className="text-sm font-semibold text-slate-300">Sessions</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={220}>
          <AreaChart data={data} {...commonProps}>
            <defs>
              <linearGradient id="sessionsGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
            <XAxis dataKey="date" {...axisProps} tickFormatter={d => d.slice(5)} />
            <YAxis {...axisProps} />
            <Tooltip {...tooltipStyle} />
            <Legend wrapperStyle={{ fontSize: 11, color: '#94a3b8' }} />
            <Area type="monotone" dataKey="sessions" stroke="#3b82f6" strokeWidth={2} fill="url(#sessionsGradient)" name="Sessions" />
          </AreaChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}

// --- Pie Chart ---
export function ConversionPieChart({ data, loading }: LineChartCardProps) {
  if (loading) return <ChartSkeleton title="Conversion vs Sessions" />

  // Aggregate totals across the data period for a meaningful pie
  const totalSessions = data.reduce((sum, d) => sum + (Number(d.sessions) || 0), 0)
  const totalConversions = data.reduce((sum, d) => sum + (Number(d.conversions) || 0), 0)
  const pieData = [
    { name: 'Converted', value: totalConversions },
    { name: 'Non-converted', value: Math.max(0, totalSessions - totalConversions) },
  ]

  return (
    <Card className="border-slate-800 bg-slate-900">
      <CardHeader>
        <CardTitle className="text-sm font-semibold text-slate-300">Conversion Breakdown</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={220}>
          <PieChart>
            <Pie
              data={pieData}
              cx="50%"
              cy="50%"
              innerRadius={55}
              outerRadius={85}
              paddingAngle={4}
              dataKey="value"
            >
              {pieData.map((_, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index]} />
              ))}
            </Pie>
            <Tooltip {...tooltipStyle} />
            <Legend wrapperStyle={{ fontSize: 11, color: '#94a3b8' }} />
          </PieChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}

// --- Shared loading skeleton ---
function ChartSkeleton({ title }: { title: string }) {
  return (
    <Card className="border-slate-800 bg-slate-900">
      <CardHeader>
        <CardTitle className="text-sm font-semibold text-slate-300">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <Skeleton className="h-[220px] w-full bg-slate-800 rounded-md" />
      </CardContent>
    </Card>
  )
}
