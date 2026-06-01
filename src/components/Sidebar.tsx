import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '@/context/AuthContext'
import { useTheme } from '@/context/ThemeContext'
import {
  LayoutDashboard, BarChart2, Settings, CreditCard,
  LogOut, Sun, Moon, BarChart3, Crown, X, Mic,
  Sparkles, TrendingUp, Bell, Zap
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const NAV_ITEMS = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard', badge: null, color: 'violet' },
  { to: '/reports', icon: BarChart2, label: 'Reports', badge: null, color: 'blue' },
  { to: '/voice-notes', icon: Mic, label: 'Voice Notes', badge: 'NEW', color: 'cyan' },
  { to: '/settings', icon: Settings, label: 'Settings', badge: null, color: 'slate' },
  { to: '/billing', icon: CreditCard, label: 'Billing', badge: null, color: 'amber' },
]

const BADGE_COLORS: Record<string, string> = {
  'NEW': 'bg-gradient-to-r from-violet-500 to-cyan-500 text-white',
  'HOT': 'bg-gradient-to-r from-red-500 to-pink-500 text-white',
  'PRO': 'bg-gradient-to-r from-amber-500 to-orange-500 text-white',
  'BETA': 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white',
}

interface SidebarProps {
  mobileOpen?: boolean
  onClose?: () => void
}

export function Sidebar({ mobileOpen = false, onClose }: SidebarProps) {
  const { signOut, profile, isPro } = useAuth()
  const { theme, toggleTheme } = useTheme()
  const navigate = useNavigate()

  const handleSignOut = async () => {
    await signOut()
    navigate('/login')
  }

  const userInitial = profile?.display_name?.charAt(0).toUpperCase() ?? '?'

  return (
    <>
      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm lg:hidden transition-all duration-300"
          onClick={onClose}
        />
      )}

      {/* Sidebar panel */}
      <aside className={cn(
        'fixed top-0 left-0 z-50 h-full w-64 flex flex-col',
        'bg-slate-900/95 border-r border-slate-800/60',
        'backdrop-blur-xl',
        'transition-transform duration-300 ease-in-out',
        'lg:relative lg:translate-x-0 lg:z-auto',
        mobileOpen ? 'translate-x-0' : '-translate-x-full',
        'scrollbar-thin overflow-y-auto'
      )}>

        {/* Ambient background glow */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute -top-20 -left-20 w-48 h-48 bg-violet-600/10 rounded-full blur-3xl" />
          <div className="absolute bottom-20 -right-10 w-32 h-32 bg-cyan-500/8 rounded-full blur-2xl" />
        </div>

        {/* Logo */}
        <div className="relative flex items-center justify-between p-5 border-b border-slate-800/50">
          <div className="flex items-center gap-3">
            {/* Animated logo */}
            <div className="relative p-2 rounded-xl bg-gradient-to-br from-violet-600 to-violet-800 shadow-glow-violet">
              <BarChart3 className="h-5 w-5 text-white" />
              <div className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-emerald-400 rounded-full border-2 border-slate-900 status-dot-online" />
            </div>
            <div>
              <span className="font-bold text-lg text-white tracking-tight">InsightIQ</span>
              <div className="flex items-center gap-1 mt-0.5">
                <div className="status-dot-online" />
                <span className="text-[10px] text-emerald-400 font-medium">Live</span>
              </div>
            </div>
          </div>
          <button
            onClick={onClose}
            className="lg:hidden p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-all duration-200"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Pro badge — animated */}
        {isPro ? (
          <div className="mx-4 mt-4 relative overflow-hidden">
            <div className="flex items-center gap-2 px-3 py-2.5 rounded-xl gradient-border animate-border-glow">
              <div className="p-1 rounded-lg bg-amber-500/20">
                <Crown className="h-3.5 w-3.5 text-amber-400" />
              </div>
              <div className="flex-1">
                <span className="text-xs font-semibold text-amber-300">Pro Plan Active</span>
                <div className="flex items-center gap-1 mt-0.5">
                  <TrendingUp className="h-2.5 w-2.5 text-emerald-400" />
                  <span className="text-[10px] text-emerald-400">All features unlocked</span>
                </div>
              </div>
              <Sparkles className="h-3.5 w-3.5 text-violet-400 animate-spin-slow" />
            </div>
          </div>
        ) : (
          <div className="mx-4 mt-4">
            <div className="flex items-center gap-2 px-3 py-2.5 rounded-xl bg-gradient-to-r from-slate-800/80 to-slate-800/40 border border-slate-700/50">
              <Zap className="h-3.5 w-3.5 text-slate-400" />
              <span className="text-xs text-slate-400 flex-1">Free Plan</span>
              <button
                onClick={() => navigate('/billing')}
                className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-violet-600/20 text-violet-400 border border-violet-500/30 hover:bg-violet-600/40 transition-all"
              >
                Upgrade
              </button>
            </div>
          </div>
        )}

        {/* Quick stats strip */}
        <div className="mx-4 mt-3 grid grid-cols-3 gap-1.5">
          {[
            { label: 'Users', value: '—', color: 'violet' },
            { label: 'Revenue', value: '—', color: 'emerald' },
            { label: 'Conv.', value: '—', color: 'cyan' },
          ].map(stat => (
            <div key={stat.label} className="flex flex-col items-center py-1.5 rounded-lg bg-slate-800/50 border border-slate-700/30">
              <span className={`text-[10px] font-bold ${stat.color === 'violet' ? 'text-violet-400' : stat.color === 'emerald' ? 'text-emerald-400' : 'text-cyan-400'}`}>{stat.value}</span>
              <span className="text-[9px] text-slate-500 mt-0.5">{stat.label}</span>
            </div>
          ))}
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 py-4 space-y-0.5">
          <p className="px-3 py-1.5 text-[10px] font-bold text-slate-600 uppercase tracking-widest">Main Menu</p>
          {NAV_ITEMS.map(({ to, icon: Icon, label, badge }, idx) => (
            <NavLink
              key={to}
              to={to}
              onClick={onClose}
              style={{ animationDelay: `${idx * 60}ms` }}
              className={({ isActive }) => cn(
                'group relative flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200',
                'animate-fade-in-left',
                isActive
                  ? 'bg-gradient-to-r from-violet-600 to-violet-700 text-white shadow-glow-violet'
                  : 'text-slate-400 hover:bg-slate-800/70 hover:text-white'
              )}
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <div className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-7 bg-white/60 rounded-r-full" />
                  )}
                  <div className={cn(
                    'flex-shrink-0 p-1.5 rounded-lg transition-all duration-200',
                    isActive
                      ? 'bg-white/20'
                      : 'bg-slate-800/50 group-hover:bg-slate-700/70'
                  )}>
                    <Icon className="h-3.5 w-3.5" />
                  </div>
                  <span className="flex-1">{label}</span>
                  {badge && (
                    <span className={cn(
                      'text-[9px] font-bold px-1.5 py-0.5 rounded-full',
                      BADGE_COLORS[badge] ?? 'bg-slate-700 text-slate-300'
                    )}>
                      {badge}
                    </span>
                  )}
                  {isActive && (
                    <div className="w-1.5 h-1.5 rounded-full bg-white/60" />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Bottom actions */}
        <div className="relative p-3 space-y-1.5 border-t border-slate-800/50">
          {/* Notification bell widget */}
          <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-800/40 border border-slate-700/30 mb-2">
            <Bell className="h-3.5 w-3.5 text-slate-400" />
            <span className="text-xs text-slate-400 flex-1">Notifications</span>
            <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-violet-600/30 text-violet-300 border border-violet-500/30">3</span>
          </div>

          {/* User info */}
          <div className="flex items-center gap-2.5 px-2 py-2 rounded-xl hover:bg-slate-800/50 transition-all cursor-pointer group">
            <div className="relative">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-violet-500 to-violet-700 flex items-center justify-center text-white text-sm font-bold shadow-glow-violet">
                {userInitial}
              </div>
              <div className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-emerald-400 rounded-full border-2 border-slate-900" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-white truncate group-hover:text-violet-300 transition-colors">
                {profile?.display_name ?? 'User'}
              </p>
              <p className="text-[10px] text-slate-500 truncate">{profile?.email}</p>
            </div>
          </div>

          {/* Theme toggle */}
          <Button
            id="theme-toggle"
            variant="ghost"
            size="sm"
            onClick={toggleTheme}
            className="w-full justify-start text-slate-400 hover:text-white hover:bg-slate-800/70 rounded-xl transition-all duration-200 group"
          >
            <div className="p-1.5 rounded-lg bg-slate-800/50 group-hover:bg-slate-700 transition-colors mr-2.5">
              {theme === 'light' ? (
                <Moon className="h-3.5 w-3.5" />
              ) : (
                <Sun className="h-3.5 w-3.5" />
              )}
            </div>
            {theme === 'light' ? 'Dark Mode' : 'Light Mode'}
          </Button>

          {/* Sign out */}
          <Button
            id="sign-out"
            variant="ghost"
            size="sm"
            onClick={handleSignOut}
            className="w-full justify-start text-slate-400 hover:text-red-400 hover:bg-red-500/10 rounded-xl transition-all duration-200 group"
          >
            <div className="p-1.5 rounded-lg bg-slate-800/50 group-hover:bg-red-500/20 transition-colors mr-2.5">
              <LogOut className="h-3.5 w-3.5" />
            </div>
            Sign out
          </Button>
        </div>
      </aside>
    </>
  )
}
