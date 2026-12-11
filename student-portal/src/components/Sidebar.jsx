import {
  FileText,
  GraduationCap,
  LayoutDashboard,
  LogOut,
  PlusCircle,
  User,
  X,
} from 'lucide-react'
import { useEffect } from 'react'
import { NavLink, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/useAuth.js'

const NAV_ITEMS = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  {
    to: '/requests/new',
    label: 'Create Support Request',
    icon: PlusCircle,
  },
  { to: '/requests', label: 'My Requests', icon: FileText },
  { to: '/profile', label: 'Profile', icon: User },
]

export default function Sidebar({ isOpen, onClose }) {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const { pathname } = useLocation()

  useEffect(() => {
    if (!isOpen) return undefined
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose?.()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])

  const handleLogout = () => {
    onClose?.()
    logout()
    navigate('/login', { replace: true })
  }

  const sidebarContent = (
    <div className="glass-panel-elevated flex h-full flex-col border-y-0 border-l-0 border-r border-slate-400/15 text-slate-100">
      {/* Brand */}
      <div className="flex h-16 items-center justify-between border-b border-slate-400/12 px-5">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 via-blue-500 to-cyan-400 text-white shadow-md shadow-blue-500/25 ring-1 ring-white/20">
            <GraduationCap className="h-5 w-5" />
          </div>
          <div className="leading-tight">
            <p className="text-sm font-semibold tracking-tight text-white">
              Support Navigator
            </p>
            <p className="text-[11px] font-medium text-cyan-300/90">
              Student Portal
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close navigation menu"
          className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 lg:hidden"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Navigation */}
      <div className="flex-1 overflow-y-auto px-3 py-5">
        <p className="mb-2.5 px-3 text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
          Student Menu
        </p>
        <nav className="space-y-1.5" aria-label="Sidebar Navigation">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon
            const isCreateFlow =
              item.to === '/requests/new' &&
              pathname.startsWith('/requests/recommendations')

            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/requests'}
                onClick={onClose}
                className={({ isActive }) => {
                  const active = isActive || isCreateFlow
                  return `group relative flex items-center gap-3 rounded-xl border px-3 py-2.5 text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                    active
                      ? 'border-cyan-400/30 bg-gradient-to-r from-indigo-500/25 via-blue-500/20 to-cyan-500/12 text-white shadow-[0_0_24px_-6px_rgba(56,189,248,0.45)]'
                      : 'border-transparent text-slate-300 hover:border-slate-400/15 hover:bg-white/[0.06] hover:text-white'
                  }`
                }}
              >
                {({ isActive }) => {
                  const active = isActive || isCreateFlow
                  return (
                    <>
                      {active && (
                        <span
                          aria-hidden="true"
                          className="absolute top-2 bottom-2 left-0 w-1 rounded-r-full bg-gradient-to-b from-blue-400 to-cyan-300 shadow-[0_0_10px_rgba(34,211,238,0.8)]"
                        />
                      )}
                      <Icon
                        className={`h-4.5 w-4.5 shrink-0 transition-transform duration-200 group-hover:scale-105 ${
                          active
                            ? 'text-cyan-300'
                            : 'text-slate-400 group-hover:text-slate-200'
                        }`}
                      />
                      <span className="truncate">{item.label}</span>
                    </>
                  )
                }}
              </NavLink>
            )
          })}
        </nav>
      </div>

      {/* User Footer & Logout */}
      <div className="border-t border-slate-400/12 p-3">
        <div className="glass-subtle mb-2.5 flex items-center gap-3 rounded-xl px-3 py-2.5">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500/35 to-cyan-500/25 text-xs font-semibold text-cyan-200 ring-1 ring-cyan-400/30">
            {user?.initials || 'ST'}
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-white">
              {user?.name || 'Student'}
            </p>
            <p className="truncate text-xs text-slate-400 tabular-nums">
              {user?.id || 'STU-2026'}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-xl border border-transparent px-3 py-2.5 text-sm font-medium text-slate-300 transition-all duration-150 hover:border-rose-400/25 hover:bg-rose-500/15 hover:text-rose-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400 active:scale-[0.985]"
        >
          <LogOut className="h-4.5 w-4.5 shrink-0" />
          <span>Logout</span>
        </button>
      </div>
    </div>
  )

  return (
    <>
      {/* Desktop fixed sidebar */}
      <aside className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:z-30 lg:block lg:w-64">
        {sidebarContent}
      </aside>

      {/* Mobile slide-over */}
      <div
        className={`fixed inset-0 z-40 lg:hidden ${
          isOpen ? 'pointer-events-auto' : 'pointer-events-none'
        }`}
        aria-hidden={!isOpen}
      >
        <div
          className={`fixed inset-0 bg-slate-950/70 backdrop-blur-sm transition-opacity duration-200 ${
            isOpen ? 'opacity-100' : 'opacity-0'
          }`}
          onClick={onClose}
        />
        <aside
          className={`relative z-50 h-full w-72 max-w-[85vw] shadow-2xl transition-transform duration-250 ease-out ${
            isOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          {sidebarContent}
        </aside>
      </div>
    </>
  )
}
