import { Bell, Menu } from 'lucide-react'
import { useState } from 'react'
import { Link, Outlet, useLocation } from 'react-router-dom'
import AmbientBackground from '../components/AmbientBackground.jsx'
import Sidebar from '../components/Sidebar.jsx'
import { useAuth } from '../context/useAuth.js'

const ROUTE_TITLES = {
  '/dashboard': 'Dashboard',
  '/requests/new': 'Create Support Request',
  '/requests/recommendations': 'Support Recommendations',
  '/requests': 'My Requests',
  '/profile': 'Student Profile',
}

export default function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const { user } = useAuth()
  const { pathname } = useLocation()

  const pageTitle = ROUTE_TITLES[pathname] || 'Student Portal'

  return (
    <div className="relative min-h-screen text-slate-100">
      <AmbientBackground />
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="lg:pl-64">
        {/* Glass top bar */}
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-slate-400/15 bg-slate-950/55 px-4 backdrop-blur-xl sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open navigation menu"
              className="glass-btn-secondary rounded-xl p-2 text-slate-300 lg:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="flex items-center gap-2.5">
              <h1 className="text-base font-semibold tracking-tight text-white sm:text-lg">
                {pageTitle}
              </h1>
              <span className="hidden h-1.5 w-1.5 rounded-full bg-cyan-400/80 sm:inline-block" />
              <span className="hidden text-xs font-medium text-slate-400 sm:inline">
                Student Workspace
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3">
            <span className="glass-subtle hidden rounded-full px-3 py-1 text-xs font-medium text-slate-300 sm:inline-flex">
              Academic Year 2026–27
            </span>

            <button
              type="button"
              title="Notifications"
              aria-label="Notifications"
              className="glass-btn-secondary relative rounded-xl p-2 text-slate-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <Bell className="h-4.5 w-4.5" />
              <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.8)] ring-2 ring-slate-950" />
            </button>

            <Link
              to="/profile"
              className="glass-btn-secondary flex items-center gap-2.5 rounded-xl py-1.5 pr-3 pl-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-cyan-500 text-xs font-semibold text-white shadow-sm">
                {user?.initials || 'ST'}
              </span>
              <span className="hidden text-xs font-medium text-slate-200 sm:inline">
                {user?.name || 'Student'}
              </span>
            </Link>
          </div>
        </header>

        {/* Page content with smooth route transition */}
        <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          <div key={pathname} className="page-enter">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  )
}
