import { useState, type FormEvent } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { ArrowRight, BarChart3, Inbox, Loader2, Lock, Mail, ShieldCheck } from 'lucide-react'
import { useAuth } from '../use-auth'
import { Logo } from '../components/Logo'

type LocationState = { from?: { pathname?: string } }

export default function LoginPage() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const redirectTo = (location.state as LocationState | null)?.from?.pathname || '/app'

  const [email, setEmail] = useState('owner@brightandco.com')
  const [password, setPassword] = useState('demo1234')
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    setError(null)
    if (!email.includes('@')) {
      setError('Please enter a valid email address.')
      return
    }
    if (password.length < 4) {
      setError('Password must be at least 4 characters.')
      return
    }
    setLoading(true)
    try {
      await new Promise((r) => setTimeout(r, 450))
      await login(email, password)
      navigate(redirectTo, { replace: true })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      {/* Form side */}
      <div className="flex items-center justify-center px-6 py-10 sm:px-10">
        <div className="w-full max-w-md">
          <Logo to="/" />
          <div className="mt-10">
            <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
              Welcome back
            </h1>
            <p className="mt-2 text-sm text-slate-500">
              Sign in to manage your customers, tasks, and weekly performance.
            </p>
          </div>

          <form onSubmit={onSubmit} className="mt-8 space-y-4">
            <div>
              <label className="label" htmlFor="email">
                Work email
              </label>
              <div className="relative mt-1.5">
                <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="input pl-9"
                  placeholder="you@yourbusiness.com"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label className="label" htmlFor="password">
                  Password
                </label>
                <a href="#" className="text-xs font-medium text-brand-700 hover:text-brand-800">
                  Forgot password?
                </a>
              </div>
              <div className="relative mt-1.5">
                <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  id="password"
                  type="password"
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="input pl-9"
                  placeholder="At least 4 characters"
                />
              </div>
            </div>

            <label className="flex items-center gap-2 text-sm text-slate-600">
              <input
                type="checkbox"
                defaultChecked
                className="h-4 w-4 rounded border-slate-300 text-brand-600 focus:ring-brand-500"
              />
              Keep me signed in for 30 days
            </label>

            {error && (
              <div className="rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-700 ring-1 ring-rose-200">
                {error}
              </div>
            )}

            <button type="submit" className="btn-primary w-full" disabled={loading}>
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
              {loading ? 'Signing in…' : 'Sign in'}
              {!loading && <ArrowRight className="h-4 w-4" />}
            </button>

            <p className="text-center text-sm text-slate-500">
              No account?{' '}
              <Link to="/" className="font-medium text-brand-700 hover:text-brand-800">
                Start your free trial
              </Link>
            </p>
          </form>

          <div className="mt-8 flex items-center gap-2 text-xs text-slate-500">
            <ShieldCheck className="h-4 w-4 text-emerald-500" />
            Encrypted in transit. SOC 2 Type II in progress.
          </div>
        </div>
      </div>

      {/* Marketing side */}
      <div className="relative hidden overflow-hidden bg-gradient-to-br from-brand-600 via-brand-700 to-brand-900 lg:block">
        <div className="absolute -left-24 -top-24 h-96 w-96 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute -bottom-24 -right-12 h-[28rem] w-[28rem] rounded-full bg-brand-300/30 blur-3xl" />
        <div className="relative flex h-full flex-col justify-between p-12 text-white">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-medium ring-1 ring-white/20">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
              Trusted by 4,200+ small business owners
            </span>
            <h2 className="mt-6 max-w-md text-3xl font-semibold leading-tight">
              The calm command center for your customer & task work.
            </h2>
            <p className="mt-3 max-w-md text-sm text-brand-100">
              Lumen brings inquiries, follow-ups, and weekly performance into a single
              clean dashboard — so you can focus on serving customers, not chasing tabs.
            </p>
          </div>

          <ul className="grid grid-cols-1 gap-3 text-sm">
            <li className="flex items-center gap-3 rounded-xl bg-white/10 p-3 ring-1 ring-white/15 backdrop-blur">
              <Inbox className="h-5 w-5" />
              One inbox for email, web forms, and DMs
            </li>
            <li className="flex items-center gap-3 rounded-xl bg-white/10 p-3 ring-1 ring-white/15 backdrop-blur">
              <BarChart3 className="h-5 w-5" />
              Weekly performance, no spreadsheets required
            </li>
            <li className="flex items-center gap-3 rounded-xl bg-white/10 p-3 ring-1 ring-white/15 backdrop-blur">
              <ShieldCheck className="h-5 w-5" />
              Bank-grade encryption, predictable pricing
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}
