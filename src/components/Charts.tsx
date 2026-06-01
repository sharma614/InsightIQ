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
import { TrendingUp, BarChart2, Activity, Target } from 'lucide-react'

const CHART_COLORS = {
  violet: '#8b5cf6',
  emerald: '#10b981',
  blue: '#3b82f6',
  amber: '#f59e0b',
  pink: '#ec4899',
  cyan: '#06b6d4',
}

const commonProps = {
  margin: { top: 8, right: 12, left: 0, bottom: 4 },
}

const axisProps = {
  tick: { fill: '#64748b', fontSize: 10, fontFamily: 'Inter' },
  axisLine: { stroke: '#1e293b' },
  tickLine: false,
}

const tooltipStyle = {
  contentStyle: {
    backgroundColor: 'rgba(10, 15, 30, 0.95)',
    border: '1px solid rgba(139, 92, 246, 0.35)',
    borderRadius: '12px',
    color: '#e2e8f0',
    fontSize: 12,
    fontFamily: 'Inter',
    boxShadow: '0 20px 40px rgba(0,0,0,0.5), 0 0 20px rgba(139,92,246,0.1)',
    backdropFilter: 'blur(16px)',
  },
  cursor: { fill: 'rgba(139, 92, 246, 0.05)' },
}

const legendStyle = {
  wrapperStyle: {
    fontSize: 11,
    color: '#64748b',
    fontFamily: 'Inter',
    paddingTop: '8px',
  }
}

interface ChartCardProps {
  title: string
  icon: React.ReactNode
  badge?: string
  badgeColor?: string
  children: React.ReactNode
  className?: string
}

function ChartCard({ title, icon, badge, badgeColor = 'bg-violet-500/20 text-violet-400 border-violet-500/30', children, className }: ChartCardProps) {
  return (
    <div className={`group relative overflow-hidden rounded-2xl border border-slate-800/60 bg-slate-900/80 backdrop-blur-sm transition-all duration-300 hover:border-slate-700/60 hover:shadow-card-hover ${className ?? ''}`}>
      {/* Top accent bar */}
      <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-violet-500/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      {/* Ambient glow */}
      <div className="absolute -top-16 -right-16 w-32 h-32 bg-violet-500/5 rounded-full blur-2xl group-hover:bg-violet-500/10 transition-colors duration-300" />

      <div className="p-5 pb-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-1.5 rounded-lg bg-slate-800/80 text-slate-400">
              {icon}
            </div>
            <span className="text-sm font-semibold text-slate-300">{title}</span>
          </div>
          {badge && (
            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${badgeColor}`}>
              {badge}
            </span>
          )}
        </div>
      </div>

      <div className="px-2 pb-4">
        {children}
      </div>
    </div>
  )
}

interface LineChartCardProps {
  data: ChartRow[]
  loading: boolean
}

// --- User Growth Line Chart ---
export function UserLineChart({ data, loading }: LineChartCardProps) {
  if (loading) return <ChartSkeleton title="User Growth" />
  return (
    <ChartCard
      title="User Growth"
      icon={<TrendingUp className="h-3.5 w-3.5" />}
      badge="LIVE"
      badgeColor="bg-emerald-500/20 text-emerald-400 border-emerald-500/30"
    >
      <ResponsiveContainer width="100%" height={220}>
        <LineChart data={data} {...commonProps}>
          <defs>
            <linearGradient id="lineGlow" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor={CHART_COLORS.violet} stopOpacity={0.6} />
              <stop offset="50%" stopColor={CHART_COLORS.cyan} stopOpacity={1} />
              <stop offset="100%" stopColor={CHART_COLORS.violet} stopOpacity={0.6} />
            </linearGradient>
            <filter id="glow">
              <feGaussianBlur stdDeviation="3" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(51,65,85,0.4)" vertical={false} />
          <XAxis dataKey="date" {...axisProps} tickFormatter={d => d.slice(5)} />
          <YAxis {...axisProps} />
          <Tooltip {...tooltipStyle} />
          <Legend {...legendStyle} />
          <Line
            type="monotone"
            dataKey="users"
            stroke="url(#lineGlow)"
            strokeWidth={2.5}
            dot={false}
            activeDot={{ r: 5, fill: CHART_COLORS.violet, stroke: '#fff', strokeWidth: 2 }}
            name="Users"
            filter="url(#glow)"
          />
        </LineChart>
      </ResponsiveContainer>
    </ChartCard>
  )
}

// --- Revenue Bar Chart ---
export function RevenueBarChart({ data, loading }: LineChartCardProps) {
  if (loading) return <ChartSkeleton title="Revenue" />
  return (
    <ChartCard
      title="Revenue"
      icon={<BarChart2 className="h-3.5 w-3.5" />}
      badge="$"
      badgeColor="bg-emerald-500/20 text-emerald-400 border-emerald-500/30"
    >
      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={data} {...commonProps}>
          <defs>
            <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={CHART_COLORS.emerald} stopOpacity={1} />
              <stop offset="95%" stopColor={CHART_COLORS.emerald} stopOpacity={0.3} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(51,65,85,0.4)" vertical={false} />
          <XAxis dataKey="date" {...axisProps} tickFormatter={d => d.slice(5)} />
          <YAxis {...axisProps} />
          <Tooltip {...tooltipStyle} />
          <Legend {...legendStyle} />
          <Bar
            dataKey="revenue"
            fill="url(#revenueGradient)"
            name="Revenue ($)"
            radius={[6, 6, 0, 0]}
            maxBarSize={40}
          />
        </BarChart>
      </ResponsiveContainer>
    </ChartCard>
  )
}

// --- Sessions Area Chart ---
export function SessionsAreaChart({ data, loading }: LineChartCardProps) {
  if (loading) return <ChartSkeleton title="Sessions" />
  return (
    <ChartCard
      title="Sessions"
      icon={<Activity className="h-3.5 w-3.5" />}
      badge="24h"
      badgeColor="bg-blue-500/20 text-blue-400 border-blue-500/30"
    >
      <ResponsiveContainer width="100%" height={220}>
        <AreaChart data={data} {...commonProps}>
          <defs>
            <linearGradient id="sessionsGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={CHART_COLORS.blue} stopOpacity={0.4} />
              <stop offset="95%" stopColor={CHART_COLORS.blue} stopOpacity={0} />
            </linearGradient>
            <linearGradient id="sessionsLine" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor={CHART_COLORS.blue} stopOpacity={0.7} />
              <stop offset="50%" stopColor={CHART_COLORS.cyan} stopOpacity={1} />
              <stop offset="100%" stopColor={CHART_COLORS.blue} stopOpacity={0.7} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(51,65,85,0.4)" vertical={false} />
          <XAxis dataKey="date" {...axisProps} tickFormatter={d => d.slice(5)} />
          <YAxis {...axisProps} />
          <Tooltip {...tooltipStyle} />
          <Legend {...legendStyle} />
          <Area
            type="monotone"
            dataKey="sessions"
            stroke="url(#sessionsLine)"
            strokeWidth={2.5}
            fill="url(#sessionsGradient)"
            name="Sessions"
            dot={false}
            activeDot={{ r: 5, fill: CHART_COLORS.blue, stroke: '#fff', strokeWidth: 2 }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </ChartCard>
  )
}

// --- Conversion Pie Chart ---
export function ConversionPieChart({ data, loading }: LineChartCardProps) {
  if (loading) return <ChartSkeleton title="Conversion vs Sessions" />

  const totalSessions = data.reduce((sum, d) => sum + (Number(d.sessions) || 0), 0)
  const totalConversions = data.reduce((sum, d) => sum + (Number(d.conversions) || 0), 0)
  const conversionRate = totalSessions > 0 ? ((totalConversions / totalSessions) * 100).toFixed(1) : '0.0'

  const pieData = [
    { name: 'Converted', value: totalConversions },
    { name: 'Non-converted', value: Math.max(0, totalSessions - totalConversions) },
  ]

  const PIE_COLORS = [CHART_COLORS.violet, 'rgba(51,65,85,0.8)']

  return (
    <ChartCard
      title="Conversion Breakdown"
      icon={<Target className="h-3.5 w-3.5" />}
      badge={`${conversionRate}%`}
      badgeColor="bg-amber-500/20 text-amber-400 border-amber-500/30"
    >
      <div className="relative">
        <ResponsiveContainer width="100%" height={220}>
          <PieChart>
            <defs>
              <radialGradient id="pieGradient" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor={CHART_COLORS.violet} stopOpacity={1} />
                <stop offset="100%" stopColor={CHART_COLORS.pink} stopOpacity={0.8} />
              </radialGradient>
            </defs>
            <Pie
              data={pieData}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={88}
              paddingAngle={4}
              dataKey="value"
              strokeWidth={0}
            >
              {pieData.map((_, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={index === 0 ? 'url(#pieGradient)' : PIE_COLORS[index]}
                />
              ))}
            </Pie>
            <Tooltip {...tooltipStyle} />
            <Legend {...legendStyle} />
          </PieChart>
        </ResponsiveContainer>
        {/* Center label */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="text-center">
            <div className="text-2xl font-black text-white font-mono">{conversionRate}%</div>
            <div className="text-[10px] text-slate-500 font-medium">Conv. Rate</div>
          </div>
        </div>
      </div>
    </ChartCard>
  )
}

// --- Shared loading skeleton ---
function ChartSkeleton({ title }: { title: string }) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-slate-800/60 bg-slate-900/80 p-5">
      <div className="flex items-center gap-2 mb-4">
        <Skeleton className="h-6 w-6 bg-slate-800 rounded-lg" />
        <Skeleton className="h-4 w-28 bg-slate-800 rounded" />
      </div>
      <Skeleton className="h-[220px] w-full bg-slate-800/60 rounded-xl" />
      <div className="absolute inset-0 animate-shimmer" />
    </div>
  )
}
