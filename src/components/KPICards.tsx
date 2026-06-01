import { useEffect, useRef, useState } from 'react'
import { TrendingUp, TrendingDown, Minus } from 'lucide-react'
import { Skeleton } from '@/components/ui/skeleton'
import type { KPIData } from '@/utils/analytics'
import { cn } from '@/lib/utils'

const CARD_CONFIG = [
  {
    gradient: 'from-violet-600 via-violet-700 to-violet-900',
    glow: 'shadow-glow-violet',
    accentColor: 'text-violet-200',
    bgOrb: 'bg-violet-400/20',
    bgOrb2: 'bg-violet-300/10',
    icon: '👥',
    tag: 'Users',
    border: 'border-violet-500/20',
  },
  {
    gradient: 'from-emerald-500 via-emerald-600 to-emerald-900',
    glow: 'shadow-glow-emerald',
    accentColor: 'text-emerald-200',
    bgOrb: 'bg-emerald-400/20',
    bgOrb2: 'bg-emerald-300/10',
    icon: '💰',
    tag: 'Revenue',
    border: 'border-emerald-500/20',
  },
  {
    gradient: 'from-blue-500 via-blue-600 to-blue-900',
    glow: 'shadow-[0_0_20px_rgba(59,130,246,0.4)]',
    accentColor: 'text-blue-200',
    bgOrb: 'bg-blue-400/20',
    bgOrb2: 'bg-blue-300/10',
    icon: '📡',
    tag: 'Sessions',
    border: 'border-blue-500/20',
  },
  {
    gradient: 'from-amber-500 via-amber-600 to-orange-900',
    glow: 'shadow-glow-amber',
    accentColor: 'text-amber-200',
    bgOrb: 'bg-amber-400/20',
    bgOrb2: 'bg-amber-300/10',
    icon: '🎯',
    tag: 'Conversion',
    border: 'border-amber-500/20',
  },
]

// Animated counter hook
function useCountUp(target: string, duration = 1200): string {
  const [display, setDisplay] = useState('0')
  const hasPrefix = target.startsWith('$') || target.startsWith('€')
  const hasSuffix = target.endsWith('%') || target.endsWith('k') || target.endsWith('M')
  const prefix = hasPrefix ? target[0] : ''
  const numericStr = target.replace(/[$€%kM,]/g, '').replace(/[^0-9.]/g, '')
  const numericTarget = parseFloat(numericStr) || 0

  useEffect(() => {
    if (numericTarget === 0) { setDisplay(target); return }
    let startTime: number | null = null
    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp
      const elapsed = timestamp - startTime
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3) // easeOutCubic
      const current = eased * numericTarget

      let formatted = ''
      if (numericTarget >= 1000) {
        formatted = Math.round(current).toLocaleString()
      } else if (numericTarget < 10) {
        formatted = current.toFixed(2)
      } else {
        formatted = Math.round(current).toString()
      }

      const suffix = target.replace(prefix, '').replace(numericStr.replace(',', ''), '').replace(/[0-9]/g, '')
      setDisplay(`${prefix}${formatted}${suffix}`)
      if (progress < 1) requestAnimationFrame(animate)
    }
    requestAnimationFrame(animate)
  }, [target])

  return display
}

function KPICard({ kpi, config, index }: { kpi: KPIData; config: typeof CARD_CONFIG[0]; index: number }) {
  const displayValue = useCountUp(kpi.value)
  const isUp = kpi.trend === 'up'
  const isFlat = kpi.change === 0

  return (
    <div
      className={cn(
        'relative overflow-hidden rounded-2xl border card-lift',
        'animate-fade-in',
        config.border,
      )}
      style={{ animationDelay: `${index * 100}ms` }}
    >
      {/* Gradient background */}
      <div className={cn('absolute inset-0 bg-gradient-to-br', config.gradient, 'opacity-90')} />

      {/* Decorative orbs */}
      <div className={cn('absolute -right-8 -bottom-8 w-32 h-32 rounded-full blur-2xl', config.bgOrb)} />
      <div className={cn('absolute -left-4 -top-4 w-20 h-20 rounded-full blur-xl', config.bgOrb2)} />

      {/* Shimmer overlay on hover */}
      <div className="absolute inset-0 opacity-0 hover:opacity-100 transition-opacity duration-500 animate-shimmer" />

      {/* Content */}
      <div className="relative z-10 p-5">
        {/* Header row */}
        <div className="flex items-start justify-between mb-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-lg">{config.icon}</span>
              <p className={cn('text-xs font-semibold uppercase tracking-wider', config.accentColor)}>
                {kpi.label}
              </p>
            </div>
          </div>
          {/* Trend badge */}
          <div className={cn(
            'flex items-center gap-1 px-2 py-1 rounded-full text-xs font-bold',
            isFlat
              ? 'bg-white/10 text-white/70'
              : isUp
                ? 'bg-white/20 text-white'
                : 'bg-red-500/30 text-red-200'
          )}>
            {isFlat ? (
              <Minus className="h-3 w-3" />
            ) : isUp ? (
              <TrendingUp className="h-3 w-3" />
            ) : (
              <TrendingDown className="h-3 w-3" />
            )}
            <span>{kpi.change > 0 ? '+' : ''}{kpi.change}%</span>
          </div>
        </div>

        {/* Value — animated */}
        <p className="text-3xl font-black text-white tracking-tight mb-1 animate-number-count font-mono">
          {displayValue}
        </p>

        {/* Footer */}
        <div className="flex items-center justify-between mt-3">
          <span className={cn('text-xs', config.accentColor, 'opacity-80')}>
            vs last period
          </span>

          {/* Mini progress dots */}
          <div className="flex gap-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <div
                key={i}
                className={cn(
                  'w-1.5 h-1.5 rounded-full',
                  i < Math.round((Math.min(Math.abs(kpi.change), 50) / 50) * 5)
                    ? 'bg-white'
                    : 'bg-white/20'
                )}
              />
            ))}
          </div>
        </div>

        {/* Bottom accent line */}
        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-white/40 to-transparent" />
      </div>
    </div>
  )
}

interface KPICardsProps {
  kpis: KPIData[]
  loading: boolean
}

export function KPICards({ kpis, loading }: KPICardsProps) {
  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="relative overflow-hidden rounded-2xl border border-slate-800/60 bg-slate-900/60 p-5">
            <div className="space-y-3">
              <Skeleton className="h-4 w-24 bg-slate-700/60 rounded-lg" />
              <Skeleton className="h-8 w-32 bg-slate-700/60 rounded-lg" />
              <Skeleton className="h-3 w-20 bg-slate-700/40 rounded-lg" />
            </div>
            <div className="absolute inset-0 animate-shimmer" />
          </div>
        ))}
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      {kpis.map((kpi, i) => (
        <KPICard
          key={kpi.label}
          kpi={kpi}
          config={CARD_CONFIG[i % CARD_CONFIG.length]}
          index={i}
        />
      ))}
    </div>
  )
}

// Standalone skeleton export for reuse
export function KPICardsSkeleton() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      {Array.from({ length: 4 }).map((_, i) => (
        <div key={i} className="relative overflow-hidden rounded-2xl border border-slate-800/60 bg-slate-900/60 p-5">
          <div className="space-y-3">
            <Skeleton className="h-4 w-24 bg-slate-700/60 rounded-lg" />
            <Skeleton className="h-8 w-32 bg-slate-700/60 rounded-lg" />
            <Skeleton className="h-3 w-20 bg-slate-700/40 rounded-lg" />
          </div>
        </div>
      ))}
    </div>
  )
}
