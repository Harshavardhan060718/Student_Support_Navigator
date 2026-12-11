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
      <section className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs sm:p-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-indigo-600 text-xl font-bold text-white shadow-sm">
            {user?.initials || 'ST'}
          </div>
          <div>
            <span className="inline-flex rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-700 ring-1 ring-emerald-600/20">
              Active Student
            </span>
            <h2 className="mt-1.5 text-xl font-bold text-slate-900">
              {user?.name}
            </h2>
            <p className="text-sm text-slate-500">{user?.department}</p>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {details.map((item) => {
            const Icon = item.icon
            return (
              <div
                key={item.label}
                className="rounded-xl border border-slate-100 bg-slate-50/70 p-4"
              >
                <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-slate-400 uppercase">
                  <Icon className="h-3.5 w-3.5 text-indigo-500" />
                  <span>{item.label}</span>
                </div>
                <p className="mt-1.5 text-sm font-medium text-slate-900">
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
