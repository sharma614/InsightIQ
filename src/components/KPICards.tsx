import { TrendingUp, TrendingDown } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import type { KPIData } from '@/utils/analytics'
import { cn } from '@/lib/utils'

const CARD_COLORS = [
  { bg: 'from-violet-600 to-violet-800', light: 'text-violet-200' },
  { bg: 'from-emerald-600 to-emerald-800', light: 'text-emerald-200' },
  { bg: 'from-blue-600 to-blue-800', light: 'text-blue-200' },
  { bg: 'from-amber-600 to-amber-800', light: 'text-amber-200' },
]

interface KPICardsProps {
  kpis: KPIData[]
  loading: boolean
}

export function KPICards({ kpis, loading }: KPICardsProps) {
  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <Card key={i} className="border-slate-800 bg-slate-900">
            <CardContent className="p-6 space-y-3">
              <Skeleton className="h-4 w-24 bg-slate-700" />
              <Skeleton className="h-8 w-32 bg-slate-700" />
              <Skeleton className="h-4 w-20 bg-slate-700" />
            </CardContent>
          </Card>
        ))}
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      {kpis.map((kpi, i) => {
        const color = CARD_COLORS[i % CARD_COLORS.length]
        return (
          <Card
            key={kpi.label}
            className={cn(
              'border-0 bg-gradient-to-br text-white shadow-lg overflow-hidden relative',
              color.bg
            )}
          >
            {/* Decorative circle */}
            <div className="absolute -right-6 -bottom-6 w-28 h-28 rounded-full bg-white/10" />
            <CardContent className="p-6 relative z-10">
              <p className={cn('text-sm font-medium mb-1', color.light)}>{kpi.label}</p>
              <p className="text-3xl font-bold tracking-tight">{kpi.value}</p>
              <div className="flex items-center gap-1 mt-2">
                {kpi.trend === 'up' ? (
                  <TrendingUp className="h-4 w-4 text-white/80" />
                ) : (
                  <TrendingDown className="h-4 w-4 text-white/80" />
                )}
                <span className="text-sm text-white/80">
                  {kpi.change > 0 ? '+' : ''}{kpi.change}% vs last period
                </span>
              </div>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}

// Standalone skeleton export for reuse
export function KPICardsSkeleton() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      {Array.from({ length: 4 }).map((_, i) => (
        <Card key={i} className="border-slate-800 bg-slate-900">
          <CardContent className="p-6 space-y-3">
            <Skeleton className="h-4 w-24 bg-slate-700" />
            <Skeleton className="h-8 w-32 bg-slate-700" />
            <Skeleton className="h-4 w-20 bg-slate-700" />
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
