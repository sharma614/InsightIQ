import { useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { Sidebar } from '@/components/Sidebar'
import { Menu, Bell, Search, Command } from 'lucide-react'
import { Button } from '@/components/ui/button'

const PAGE_TITLES: Record<string, { title: string; emoji: string }> = {
  '/dashboard': { title: 'Analytics Dashboard', emoji: '📊' },
  '/reports': { title: 'Reports', emoji: '📈' },
  '/voice-notes': { title: 'Voice Notes', emoji: '🎤' },
  '/settings': { title: 'Settings', emoji: '⚙️' },
  '/billing': { title: 'Billing & Plans', emoji: '💳' },
}

/**
 * DashboardLayout - Main authenticated layout wrapper.
 * Renders the Sidebar and main content area side by side.
 * Handles mobile menu state.
 */
export function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const location = useLocation()
  const pageInfo = PAGE_TITLES[location.pathname] ?? { title: 'InsightIQ', emoji: '✨' }

  return (
    <div className="flex h-screen overflow-hidden bg-slate-950 bg-mesh-dark">
      {/* Sidebar - hidden on mobile, always visible on lg+ */}
      <div className="hidden lg:flex lg:flex-shrink-0">
        <div className="w-64">
          <Sidebar />
        </div>
      </div>

      {/* Mobile sidebar - hidden on desktop */}
      <div className="lg:hidden">
        <Sidebar mobileOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Premium top bar */}
        <header className="flex items-center gap-3 px-4 sm:px-6 py-3.5 border-b border-slate-800/60 bg-slate-900/80 backdrop-blur-xl sticky top-0 z-30">
          {/* Mobile menu button */}
          <Button
            id="mobile-menu-toggle"
            variant="ghost"
            size="icon"
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden text-slate-400 hover:text-white hover:bg-slate-800 rounded-xl"
          >
            <Menu className="h-5 w-5" />
          </Button>

          {/* Page title */}
          <div className="flex items-center gap-2 flex-1 lg:hidden">
            <span className="text-lg">{pageInfo.emoji}</span>
            <span className="font-bold text-white text-sm">{pageInfo.title}</span>
          </div>

          {/* Spacer on desktop */}
          <div className="hidden lg:flex items-center gap-2 flex-1">
            <span className="text-base">{pageInfo.emoji}</span>
            <span className="text-sm font-semibold text-slate-300">{pageInfo.title}</span>
            <div className="h-4 w-px bg-slate-700 mx-2" />
            <span className="text-xs text-slate-500">
              {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
            </span>
          </div>

          {/* Right actions */}
          <div className="flex items-center gap-2">
            {/* Search shortcut */}
            <button className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-800/60 border border-slate-700/50 text-slate-400 hover:text-white hover:border-violet-500/40 transition-all duration-200 group">
              <Search className="h-3.5 w-3.5" />
              <span className="text-xs">Search</span>
              <div className="flex items-center gap-0.5 ml-1">
                <kbd className="text-[10px] px-1 py-0.5 rounded bg-slate-700/80 border border-slate-600/50 font-mono">⌘</kbd>
                <kbd className="text-[10px] px-1 py-0.5 rounded bg-slate-700/80 border border-slate-600/50 font-mono">K</kbd>
              </div>
            </button>

            {/* Notifications */}
            <button className="relative p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800/70 transition-all duration-200">
              <Bell className="h-4 w-4" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-violet-500 rounded-full border border-slate-900 animate-ping-once" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-violet-500 rounded-full border border-slate-900" />
            </button>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto scrollbar-thin">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
