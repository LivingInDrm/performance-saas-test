import { Link } from 'react-router-dom'
import {
  ArrowRight,
  BarChart3,
  Check,
  Inbox,
  ListTodo,
  ShieldCheck,
  Sparkles,
  Star,
} from 'lucide-react'
import { Logo } from '../components/Logo'
import PricingPage from './PricingPage'

const features = [
  {
    icon: Inbox,
    title: 'One unified inquiry inbox',
    body: 'Email, web forms, calls, and social DMs flow into a single, prioritized inbox you can clear in a sitting.',
  },
  {
    icon: ListTodo,
    title: 'Tasks tied to customers',
    body: 'Turn every inquiry into a follow-up task, assign it, and ship it through a clean kanban board.',
  },
  {
    icon: BarChart3,
    title: 'Weekly performance, no spreadsheet',
    body: 'See response time, resolution rate, and revenue trends — without ever opening a spreadsheet again.',
  },
  {
    icon: ShieldCheck,
    title: 'Trustworthy by default',
    body: 'Encrypted data, daily backups, role-based access, and predictable pricing with no overage surprises.',
  },
]

const testimonials = [
  {
    quote:
      'Lumen replaced four sticky-note systems and a spreadsheet. I finally know what my week looks like.',
    name: 'Maya Chen',
    role: 'Owner, Northside Café',
  },
  {
    quote:
      'My response time dropped from 4 hours to under 1. Customers feel the difference, and so do my reviews.',
    name: 'Daniel Okafor',
    role: 'Founder, Okafor Studio',
  },
  {
    quote:
      'It\'s the first tool that actually feels designed for a 6-person business — not for a 600-person one.',
    name: 'Priya S.',
    role: 'Co-owner, Finch Collective',
  },
]

export default function LandingPage() {
  return (
    <div className="bg-slate-50">
      {/* Top nav */}
      <header className="sticky top-0 z-20 border-b border-slate-200/70 bg-white/80 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <Logo to="/" />
          <nav className="hidden items-center gap-7 text-sm font-medium text-slate-600 md:flex">
            <a href="#features" className="hover:text-slate-900">
              Features
            </a>
            <a href="#pricing" className="hover:text-slate-900">
              Pricing
            </a>
            <a href="#testimonials" className="hover:text-slate-900">
              Customers
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <Link to="/login" className="btn-ghost hidden sm:inline-flex">
              Sign in
            </Link>
            <Link to="/login" className="btn-primary">
              Start free
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-x-0 top-0 -z-0 h-[28rem] bg-gradient-to-b from-brand-50 via-white to-transparent" />
        <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-16 sm:px-6 sm:pt-20">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-xs font-medium text-brand-700 ring-1 ring-inset ring-brand-200">
              <Sparkles className="h-3.5 w-3.5" />
              Built for small business owners, not enterprise teams
            </span>
            <h1 className="mt-5 text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
              The calm dashboard for{' '}
              <span className="bg-gradient-to-r from-brand-600 to-brand-800 bg-clip-text text-transparent">
                customers, tasks, and growth.
              </span>
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-base text-slate-600 sm:text-lg">
              Lumen brings every customer inquiry, follow-up, and weekly metric into one
              clean place — so you can spend more time serving customers and less time
              juggling tabs.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <Link to="/login" className="btn-primary">
                Start your free trial <ArrowRight className="h-4 w-4" />
              </Link>
              <a href="#features" className="btn-secondary">
                See how it works
              </a>
            </div>
            <p className="mt-4 text-xs text-slate-500">
              Free 14-day trial · No credit card needed for Starter · Cancel anytime
            </p>
          </div>

          {/* Hero preview */}
          <div className="mx-auto mt-14 max-w-5xl">
            <div className="rounded-2xl bg-gradient-to-br from-brand-100 via-white to-brand-50 p-2 shadow-card ring-1 ring-slate-200">
              <div className="overflow-hidden rounded-xl bg-white ring-1 ring-slate-200">
                <div className="flex items-center gap-1.5 border-b border-slate-200 bg-slate-50 px-3 py-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-300" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-300" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-300" />
                  <span className="ml-3 text-xs text-slate-500">app.lumen.io/dashboard</span>
                </div>
                <div className="grid gap-4 p-5 sm:grid-cols-3">
                  <div className="rounded-lg bg-slate-50 p-4 ring-1 ring-slate-200">
                    <p className="text-xs font-medium text-slate-500">New inquiries</p>
                    <p className="mt-1.5 text-2xl font-semibold text-slate-900">28</p>
                    <p className="text-xs text-emerald-600">+12% this week</p>
                  </div>
                  <div className="rounded-lg bg-slate-50 p-4 ring-1 ring-slate-200">
                    <p className="text-xs font-medium text-slate-500">Avg. response</p>
                    <p className="mt-1.5 text-2xl font-semibold text-slate-900">52m</p>
                    <p className="text-xs text-emerald-600">−18% faster</p>
                  </div>
                  <div className="rounded-lg bg-slate-50 p-4 ring-1 ring-slate-200">
                    <p className="text-xs font-medium text-slate-500">Revenue</p>
                    <p className="mt-1.5 text-2xl font-semibold text-slate-900">$11,600</p>
                    <p className="text-xs text-emerald-600">+14% vs last week</p>
                  </div>
                  <div className="sm:col-span-3">
                    <div className="flex h-32 items-end gap-3 rounded-lg bg-slate-50 p-4 ring-1 ring-slate-200">
                      {[40, 70, 55, 85, 100, 75, 35].map((h, i) => (
                        <div key={i} className="flex flex-1 items-end gap-1">
                          <span
                            className="w-full rounded-t-md bg-brand-500/80"
                            style={{ height: `${h}%` }}
                          />
                          <span
                            className="w-full rounded-t-md bg-emerald-400/70"
                            style={{ height: `${Math.max(20, h - 18)}%` }}
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Logos / trust */}
      <section className="border-y border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
          <p className="text-center text-xs font-medium uppercase tracking-wider text-slate-500">
            Trusted by 4,200+ small business owners
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-10 gap-y-3 text-sm font-semibold text-slate-400">
            <span>Northside Café</span>
            <span>Okafor Studio</span>
            <span>Finch Collective</span>
            <span>Park Photo</span>
            <span>Bello Studio</span>
            <span>AVL Nursery</span>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-semibold tracking-tight text-slate-900">
            Everything you need, nothing you don&apos;t
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Lumen is built around the four jobs every small business owner has to do every
            week — and skips the rest.
          </p>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {features.map((f) => {
            const Icon = f.icon
            return (
              <div key={f.title} className="card p-6">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-50 text-brand-700">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-base font-semibold text-slate-900">{f.title}</h3>
                <p className="mt-1.5 text-sm text-slate-600">{f.body}</p>
              </div>
            )
          })}
        </div>
      </section>

      {/* Workflow strip */}
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
                A weekly rhythm, not a tool you fight
              </h2>
              <p className="mt-3 text-base text-slate-600">
                Lumen guides you through the same simple loop every week:
              </p>
              <ul className="mt-6 space-y-4">
                {[
                  'Open Lumen Monday morning to a sorted inbox of customer inquiries.',
                  'Turn the important ones into tasks with a single click.',
                  'See your weekly performance at a glance — response time, revenue, mix.',
                  'End the week confident nothing slipped through the cracks.',
                ].map((t, i) => (
                  <li key={t} className="flex items-start gap-3">
                    <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand-600 text-xs font-semibold text-white">
                      {i + 1}
                    </span>
                    <p className="text-sm text-slate-700">{t}</p>
                  </li>
                ))}
              </ul>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {[
                { label: 'Inboxes', value: '4-in-1', detail: 'Email · Web · Phone · Social' },
                { label: 'Avg. response', value: '−43%', detail: 'After 30 days on Lumen' },
                { label: 'Setup time', value: '8 min', detail: 'Including importing customers' },
                { label: 'Plans cancelled', value: '< 2%', detail: 'In the last 12 months' },
              ].map((s) => (
                <div key={s.label} className="card p-5">
                  <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                    {s.label}
                  </p>
                  <p className="mt-2 text-2xl font-semibold text-slate-900">{s.value}</p>
                  <p className="mt-1 text-xs text-slate-500">{s.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-semibold tracking-tight text-slate-900">
            Loved by people who run real businesses
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Independent shops, studios, cafés, and service businesses run their week on Lumen.
          </p>
        </div>
        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {testimonials.map((t) => (
            <figure key={t.name} className="card flex flex-col gap-4 p-6">
              <div className="flex gap-0.5 text-amber-400">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <blockquote className="text-sm leading-relaxed text-slate-700">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-auto text-sm">
                <p className="font-medium text-slate-900">{t.name}</p>
                <p className="text-slate-500">{t.role}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <PricingPage embedded={false} />
        </div>
      </section>

      {/* Final CTA */}
      <section className="mx-auto max-w-5xl px-4 pb-24 sm:px-6">
        <div className="overflow-hidden rounded-2xl bg-gradient-to-br from-brand-600 to-brand-800 p-10 text-white shadow-card">
          <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr] lg:items-center">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                Run your week on Lumen
              </h2>
              <p className="mt-3 max-w-lg text-sm text-brand-100">
                Try every paid feature free for 14 days. If you don&apos;t love it, the Starter plan
                is yours forever — no card needed.
              </p>
            </div>
            <div className="flex flex-col items-stretch gap-3 sm:flex-row lg:flex-col">
              <Link
                to="/login"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-brand-700 hover:bg-slate-100"
              >
                Start free trial
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/login"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-white/10 px-5 py-2.5 text-sm font-semibold text-white ring-1 ring-inset ring-white/30 hover:bg-white/20"
              >
                Sign in to existing account
              </Link>
            </div>
          </div>
          <ul className="mt-8 grid gap-2 text-sm sm:grid-cols-3">
            {[
              'No credit card for Starter',
              'Cancel anytime in one click',
              '30-day money-back guarantee',
            ].map((p) => (
              <li key={p} className="flex items-center gap-2 text-brand-100">
                <Check className="h-4 w-4" /> {p}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 py-6 text-xs text-slate-500 sm:flex-row sm:px-6">
          <div className="flex items-center gap-2">
            <Logo to="/" />
            <span>· © {new Date().getFullYear()} Lumen, Inc.</span>
          </div>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-slate-700">
              Privacy
            </a>
            <a href="#" className="hover:text-slate-700">
              Terms
            </a>
            <a href="#" className="hover:text-slate-700">
              Status
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}
