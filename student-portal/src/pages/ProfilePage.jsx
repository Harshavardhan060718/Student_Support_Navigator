import { Building2, GraduationCap, Mail, MapPin, UserCheck } from 'lucide-react'
import { useAuth } from '../context/useAuth.js'

export default function ProfilePage() {
  const { user } = useAuth()

  const details = [
    { label: 'Student ID', value: user?.id || 'STU-2026-0418', icon: UserCheck },
    { label: 'University Email', value: user?.email, icon: Mail },
    { label: 'Department', value: user?.department, icon: Building2 },
    { label: 'Academic Standing', value: user?.year, icon: GraduationCap },
    { label: 'Campus', value: user?.campus, icon: MapPin },
    { label: 'Faculty Advisor', value: user?.advisor, icon: UserCheck },
  ]

  return (
    <div className="space-y-6">
      <section className="glass-panel relative overflow-hidden rounded-3xl p-6 sm:p-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/60 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-16 -right-16 h-56 w-56 rounded-full bg-indigo-500/15 blur-3xl"
        />

        <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 via-blue-500 to-cyan-400 text-xl font-bold text-white shadow-lg shadow-blue-500/25 ring-1 ring-white/20">
            {user?.initials || 'ST'}
          </div>
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-3 py-0.5 text-xs font-medium text-emerald-300 ring-1 ring-emerald-400/30">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Active Student
            </span>
            <h2 className="mt-2 text-xl font-bold tracking-tight text-white">
              {user?.name}
            </h2>
            <p className="text-sm text-slate-400">{user?.department}</p>
          </div>
        </div>

        <div className="relative mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {details.map((item) => {
            const Icon = item.icon
            return (
              <div
                key={item.label}
                className="glass-subtle glass-card-interactive rounded-2xl p-4"
              >
                <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-slate-400 uppercase">
                  <Icon className="h-3.5 w-3.5 text-cyan-300" />
                  <span>{item.label}</span>
                </div>
                <p className="mt-2 text-sm font-medium text-slate-100">
                  {item.value || '—'}
                </p>
              </div>
            )
          })}
        </div>
      </section>
    </div>
  )
}
