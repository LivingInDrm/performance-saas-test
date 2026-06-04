import { useState } from 'react'
import { Check, ShieldCheck, Sparkles } from 'lucide-react'
import PageHeader from '../components/PageHeader'

type Cycle = 'monthly' | 'yearly'

type Plan = {
  id: string
  name: string
  tagline: string
  price: { monthly: number; yearly: number }
  cta: string
  highlight?: boolean
  features: string[]
}

const plans: Plan[] = [
  {
    id: 'starter',
    name: 'Starter',
    tagline: 'For solo owners getting organized.',
    price: { monthly: 0, yearly: 0 },
    cta: 'Start free',
    features: [
      'Up to 100 inquiries / month',
      '1 inbox channel (email)',
      'Basic task list',
      'Weekly performance summary',
      'Community support',
    ],
  },
  {
    id: 'growth',
    name: 'Growth',
    tagline: 'Most small businesses pick this.',
    price: { monthly: 29, yearly: 24 },
    cta: 'Start 14-day trial',
    highlight: true,
    features: [
      'Unlimited inquiries',
      'Email, web form, and social DM channels',
      'Kanban tasks with priorities & assignees',
      'Full performance dashboard with charts',
      'Customer notes & history',
      'Standard email support',
    ],
  },
  {
    id: 'pro',
    name: 'Pro',
    tagline: 'For growing teams that need more.',
    price: { monthly: 59, yearly: 49 },
    cta: 'Start 14-day trial',
    features: [
      'Everything in Growth',
      'Up to 5 teammates with roles',
      'Phone & SMS channel',
      'Custom inquiry tags & saved replies',
      'Exportable reports (CSV / PDF)',
      'Priority support with 4h SLA',
    ],
  },
]

const faqs = [
  {
    q: 'Can I switch plans later?',
    a: 'Yes — upgrade, downgrade, or cancel anytime from your billing settings. Changes are prorated automatically.',
  },
  {
    q: 'Do you require a credit card to start?',
    a: 'No card needed for the Starter plan. Trials of paid plans require a card, but you won\'t be charged until day 15.',
  },
  {
    q: 'Is my customer data safe?',
    a: 'All data is encrypted in transit and at rest. You can export or delete it at any time, and we never sell customer information.',
  },
  {
    q: 'What if I have unusual volume one month?',
    a: 'Growth and Pro plans include unlimited inquiries. We\'ll never surprise you with overage charges.',
  },
]

type PricingProps = {
  embedded?: boolean
}

export default function PricingPage({ embedded = true }: PricingProps) {
  const [cycle, setCycle] = useState<Cycle>('monthly')

  return (
    <div className="space-y-10">
      {embedded ? (
        <PageHeader
          title="Pricing plans"
          description="Simple, predictable pricing — pick the plan that fits where your business is today."
        />
      ) : (
        <div className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-brand-50 px-3 py-1 text-xs font-medium text-brand-700 ring-1 ring-inset ring-brand-200">
            <Sparkles className="h-3.5 w-3.5" /> 14-day free trial · No credit card for Starter
          </span>
          <h1 className="mt-4 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
            Pricing that grows with your business
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-sm text-slate-500 sm:text-base">
            Start free. Upgrade only when Lumen is saving you serious time.
          </p>
        </div>
      )}

      {/* Cycle toggle */}
      <div className="flex justify-center">
        <div className="inline-flex rounded-full bg-slate-100 p-1 text-sm font-medium">
          <button
            onClick={() => setCycle('monthly')}
            className={`rounded-full px-4 py-1.5 transition ${
              cycle === 'monthly' ? 'bg-white text-slate-900 shadow-soft' : 'text-slate-500'
            }`}
          >
            Monthly
          </button>
          <button
            onClick={() => setCycle('yearly')}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 transition ${
              cycle === 'yearly' ? 'bg-white text-slate-900 shadow-soft' : 'text-slate-500'
            }`}
          >
            Yearly
            <span className="rounded-full bg-emerald-100 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-700">
              Save 17%
            </span>
          </button>
        </div>
      </div>

      {/* Plans */}
      <div className="grid gap-5 lg:grid-cols-3">
        {plans.map((plan) => {
          const price = plan.price[cycle]
          return (
            <div
              key={plan.id}
              className={`relative flex flex-col rounded-2xl bg-white p-6 ring-1 ring-slate-200 ${
                plan.highlight ? 'shadow-card ring-2 ring-brand-500' : 'shadow-soft'
              }`}
            >
              {plan.highlight && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-brand-600 px-3 py-1 text-xs font-semibold text-white shadow-soft">
                  Most popular
                </span>
              )}

              <div>
                <h3 className="text-base font-semibold text-slate-900">{plan.name}</h3>
                <p className="mt-1 text-sm text-slate-500">{plan.tagline}</p>
              </div>

              <div className="mt-6 flex items-end gap-1">
                <span className="text-4xl font-semibold tracking-tight text-slate-900">
                  ${price}
                </span>
                <span className="pb-1 text-sm text-slate-500">
                  /{cycle === 'monthly' ? 'mo' : 'mo, billed yearly'}
                </span>
              </div>
              {price === 0 && (
                <p className="mt-1 text-xs text-emerald-700">Free forever for solo owners.</p>
              )}

              <button
                className={`${plan.highlight ? 'btn-primary' : 'btn-secondary'} mt-6 w-full`}
              >
                {plan.cta}
              </button>

              <ul className="mt-6 space-y-3 text-sm text-slate-700">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          )
        })}
      </div>

      {/* Trust strip */}
      <div className="card flex flex-col items-center justify-between gap-3 p-5 sm:flex-row">
        <div className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-emerald-50 text-emerald-700">
            <ShieldCheck className="h-5 w-5" />
          </span>
          <div>
            <p className="text-sm font-medium text-slate-900">Money-back guarantee</p>
            <p className="text-sm text-slate-500">
              Not happy in your first 30 days? We&apos;ll refund your subscription, no questions asked.
            </p>
          </div>
        </div>
        <button className="btn-secondary">Talk to a human</button>
      </div>

      {/* FAQ */}
      <div>
        <h2 className="text-lg font-semibold text-slate-900">Frequently asked questions</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {faqs.map((f) => (
            <div key={f.q} className="card p-5">
              <p className="text-sm font-semibold text-slate-900">{f.q}</p>
              <p className="mt-1.5 text-sm text-slate-600">{f.a}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
