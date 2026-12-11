import {
  AlertCircle,
  ArrowRight,
  Compass,
  Eye,
  EyeOff,
  GraduationCap,
  Lock,
  Mail,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'
import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import AmbientBackground from '../components/AmbientBackground.jsx'
import { useAuth } from '../context/useAuth.js'
import { DEMO_STUDENT } from '../data/mockData.js'

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function LoginPage() {
  const { login, demoLogin } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const redirectTarget = location.state?.from?.pathname || '/dashboard'

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [errors, setErrors] = useState({})
  const [formError, setFormError] = useState('')

  const validate = () => {
    const nextErrors = {}

    if (!email.trim()) {
      nextErrors.email = 'Student email is required.'
    } else if (!EMAIL_REGEX.test(email.trim())) {
      nextErrors.email = 'Please enter a valid university email address.'
    }

    if (!password) {
      nextErrors.password = 'Password is required.'
    } else if (password.length < 6) {
      nextErrors.password = 'Password must be at least 6 characters.'
    }

    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setFormError('')

    if (!validate()) {
      setFormError('Please correct the highlighted fields to sign in.')
      return
    }

    login(email)
    navigate(redirectTarget, { replace: true })
  }

  const handleDemoLogin = () => {
    setErrors({})
    setFormError('')
    demoLogin()
    navigate('/dashboard', { replace: true })
  }

  return (
    <div className="relative min-h-screen text-slate-100 lg:grid lg:grid-cols-12">
      <AmbientBackground />

      {/* Left atmospheric university showcase */}
      <div className="relative hidden flex-col justify-between p-10 lg:col-span-6 lg:flex xl:p-16">
        <div className="flex items-center gap-3.5">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 via-blue-500 to-cyan-400 text-white shadow-lg shadow-blue-500/25 ring-1 ring-white/20">
            <GraduationCap className="h-6 w-6" />
          </div>
          <div>
            <p className="text-base font-semibold tracking-tight text-white">
              Student Support Navigator
            </p>
            <p className="text-xs font-medium text-cyan-300/90">
              University Student Services Portal
            </p>
          </div>
        </div>

        <div className="my-auto max-w-lg space-y-6 py-10">
          <span className="glass-subtle inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium text-cyan-200">
            <Compass className="h-3.5 w-3.5 text-cyan-400" />
            Unified Campus Support Hub
          </span>

          <h2 className="text-4xl font-bold leading-[1.15] tracking-tight text-white xl:text-[2.65rem]">
            Navigate campus support with{' '}
            <span className="bg-gradient-to-r from-blue-300 via-cyan-200 to-violet-300 bg-clip-text text-transparent">
              clarity and speed.
            </span>
          </h2>

          <p className="text-base leading-relaxed text-slate-300">
            Submit academic, financial aid, housing, and campus IT requests in
            one place, and track every resolution milestone in real time.
          </p>

          <div className="grid grid-cols-1 gap-3.5 pt-2">
            <div className="glass-panel glass-card-interactive flex items-start gap-3.5 rounded-2xl p-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-300 ring-1 ring-emerald-400/25">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-semibold text-white">
                  Direct Department Routing
                </p>
                <p className="mt-0.5 text-xs leading-relaxed text-slate-400">
                  Requests reach the right university office without bouncing
                  across desks.
                </p>
              </div>
            </div>

            <div className="glass-panel glass-card-interactive flex items-start gap-3.5 rounded-2xl p-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-500/15 text-violet-300 ring-1 ring-violet-400/25">
                <Sparkles className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-semibold text-white">
                  Transparent Status Tracking
                </p>
                <p className="mt-0.5 text-xs leading-relaxed text-slate-400">
                  Monitor pending reviews, active updates, and completed
                  resolutions from your dashboard.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between text-xs text-slate-400">
          <span>Student Portal · Academic Year 2026–27</span>
          <span className="inline-flex items-center gap-1.5 text-slate-300">
            <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.7)]" />
            Portal Online
          </span>
        </div>
      </div>

      {/* Right translucent glass login box */}
      <div className="flex min-h-screen flex-col items-center justify-center px-4 py-10 sm:px-6 lg:col-span-6 lg:px-10">
        <div className="page-enter w-full max-w-md">
          {/* Mobile brand header */}
          <div className="mb-7 flex items-center justify-center gap-3 lg:hidden">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 via-blue-500 to-cyan-400 text-white shadow-lg shadow-blue-500/25 ring-1 ring-white/20">
              <GraduationCap className="h-5 w-5" />
            </div>
            <div>
              <p className="text-base font-bold tracking-tight text-white">
                Student Support Navigator
              </p>
              <p className="text-xs font-medium text-cyan-300">
                Student Portal
              </p>
            </div>
          </div>

          <div className="glass-panel-elevated relative overflow-hidden rounded-3xl p-7 sm:p-9">
            {/* Subtle top glass edge highlight */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/60 to-transparent"
            />

            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-500/15 px-3 py-1 text-[11px] font-semibold tracking-wide text-cyan-300 uppercase ring-1 ring-cyan-400/25">
                Student Access
              </span>
              <h1 className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-[1.7rem]">
                Sign in to your portal
              </h1>
              <p className="mt-1.5 text-sm text-slate-400">
                Use your university credentials to access your support dashboard.
              </p>
            </div>

            {formError && (
              <div
                role="alert"
                className="mt-5 flex items-start gap-2.5 rounded-xl border border-rose-400/30 bg-rose-500/15 px-3.5 py-3 text-xs font-medium text-rose-200"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                <span>{formError}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
              {/* Student Email */}
              <div>
                <label
                  htmlFor="student-email"
                  className="block text-sm font-medium text-slate-200"
                >
                  Student Email
                </label>
                <div className="relative mt-1.5">
                  <Mail className="pointer-events-none absolute top-1/2 left-3.5 h-4.5 w-4.5 -translate-y-1/2 text-slate-400" />
                  <input
                    id="student-email"
                    type="email"
                    autoComplete="email"
                    placeholder="name@university.edu"
                    value={email}
                    aria-invalid={Boolean(errors.email)}
                    onChange={(e) => {
                      setEmail(e.target.value)
                      if (errors.email) {
                        setErrors((prev) => ({ ...prev, email: '' }))
                      }
                    }}
                    className={`glass-input w-full rounded-xl py-2.5 pr-3.5 pl-10 text-sm ${
                      errors.email
                        ? 'border-rose-400/60 focus:border-rose-400 focus:shadow-[0_0_0_3px_rgba(244,63,94,0.2)]'
                        : ''
                    }`}
                  />
                </div>
                {errors.email && (
                  <p className="mt-1.5 text-xs font-medium text-rose-300">
                    {errors.email}
                  </p>
                )}
              </div>

              {/* Password */}
              <div>
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="student-password"
                    className="block text-sm font-medium text-slate-200"
                  >
                    Password
                  </label>
                  <span className="text-xs text-slate-400">Min. 6 chars</span>
                </div>
                <div className="relative mt-1.5">
                  <Lock className="pointer-events-none absolute top-1/2 left-3.5 h-4.5 w-4.5 -translate-y-1/2 text-slate-400" />
                  <input
                    id="student-password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    placeholder="Enter your password"
                    value={password}
                    aria-invalid={Boolean(errors.password)}
                    onChange={(e) => {
                      setPassword(e.target.value)
                      if (errors.password) {
                        setErrors((prev) => ({ ...prev, password: '' }))
                      }
                    }}
                    className={`glass-input w-full rounded-xl py-2.5 pr-11 pl-10 text-sm ${
                      errors.password
                        ? 'border-rose-400/60 focus:border-rose-400 focus:shadow-[0_0_0_3px_rgba(244,63,94,0.2)]'
                        : ''
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={
                      showPassword ? 'Hide password' : 'Show password'
                    }
                    className="absolute top-1/2 right-2 -translate-y-1/2 rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                  >
                    {showPassword ? (
                      <EyeOff className="h-4.5 w-4.5" />
                    ) : (
                      <Eye className="h-4.5 w-4.5" />
                    )}
                  </button>
                </div>
                {errors.password && (
                  <p className="mt-1.5 text-xs font-medium text-rose-300">
                    {errors.password}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="glass-btn-primary flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
              >
                <span>Sign In to Portal</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>

            {/* Divider */}
            <div className="my-6 flex items-center gap-3">
              <div className="h-px flex-1 bg-slate-700/70" />
              <span className="text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
                Instant Preview
              </span>
              <div className="h-px flex-1 bg-slate-700/70" />
            </div>

            <button
              type="button"
              onClick={handleDemoLogin}
              className="glass-btn-secondary flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
            >
              <Sparkles className="h-4 w-4 text-cyan-300" />
              <span>Demo Login ({DEMO_STUDENT.name})</span>
            </button>

            <p className="mt-5 text-center text-xs text-slate-400">
              Mock authentication enabled for Phase 1. Session persists locally.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
