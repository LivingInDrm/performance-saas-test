import { useState } from 'react'
import { Bell, CreditCard, ShieldCheck, User2 } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import { useAuth } from '../use-auth'

type TabId = 'profile' | 'notifications' | 'billing' | 'security'

const tabs: { id: TabId; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'profile', label: 'Profile', icon: User2 },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'billing', label: 'Billing', icon: CreditCard },
  { id: 'security', label: 'Security', icon: ShieldCheck },
]

export default function SettingsPage() {
  const { user } = useAuth()
  const [tab, setTab] = useState<TabId>('profile')

  return (
    <div className="space-y-6">
      <PageHeader
        title="Settings"
        description="Manage your profile, team notifications, billing, and security preferences."
      />

      <div className="grid gap-6 lg:grid-cols-[14rem_1fr]">
        <nav className="card h-fit p-2">
          <ul className="flex flex-row gap-1 lg:flex-col">
            {tabs.map((t) => {
              const Icon = t.icon
              const active = tab === t.id
              return (
                <li key={t.id} className="flex-1">
                  <button
                    onClick={() => setTab(t.id)}
                    className={`flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition ${
                      active
                        ? 'bg-brand-50 text-brand-700'
                        : 'text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    {t.label}
                  </button>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="card p-6">
          {tab === 'profile' && (
            <div className="space-y-4">
              <h2 className="text-base font-semibold text-slate-900">Profile</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="label">Full name</label>
                  <input className="input mt-1.5" defaultValue={user?.name} />
                </div>
                <div>
                  <label className="label">Business name</label>
                  <input className="input mt-1.5" defaultValue={user?.business} />
                </div>
                <div className="sm:col-span-2">
                  <label className="label">Work email</label>
                  <input className="input mt-1.5" defaultValue={user?.email} />
                </div>
              </div>
              <button className="btn-primary">Save changes</button>
            </div>
          )}

          {tab === 'notifications' && (
            <div className="space-y-4">
              <h2 className="text-base font-semibold text-slate-900">Notifications</h2>
              {[
                { id: 'new_inquiry', label: 'New customer inquiry', defaultChecked: true },
                { id: 'task_due', label: 'Task due within 24h', defaultChecked: true },
                { id: 'weekly_report', label: 'Weekly performance summary', defaultChecked: true },
                { id: 'product_news', label: 'Product news & tips', defaultChecked: false },
              ].map((n) => (
                <label
                  key={n.id}
                  className="flex items-center justify-between rounded-lg border border-slate-200 p-3"
                >
                  <span className="text-sm text-slate-700">{n.label}</span>
                  <input
                    type="checkbox"
                    defaultChecked={n.defaultChecked}
                    className="h-4 w-4 rounded border-slate-300 text-brand-600 focus:ring-brand-500"
                  />
                </label>
              ))}
            </div>
          )}

          {tab === 'billing' && (
            <div className="space-y-4">
              <h2 className="text-base font-semibold text-slate-900">Billing</h2>
              <div className="flex items-center justify-between rounded-lg border border-slate-200 p-4">
                <div>
                  <p className="text-sm font-medium text-slate-900">Free trial</p>
                  <p className="text-sm text-slate-500">12 days remaining on the Growth plan.</p>
                </div>
                <button className="btn-primary">Upgrade</button>
              </div>
              <p className="text-sm text-slate-500">
                You won&apos;t be charged automatically. We&apos;ll email you 3 days before the trial ends.
              </p>
            </div>
          )}

          {tab === 'security' && (
            <div className="space-y-4">
              <h2 className="text-base font-semibold text-slate-900">Security</h2>
              <div className="flex items-center justify-between rounded-lg border border-slate-200 p-4">
                <div>
                  <p className="text-sm font-medium text-slate-900">Two-factor authentication</p>
                  <p className="text-sm text-slate-500">
                    Add an extra layer of protection when signing in.
                  </p>
                </div>
                <button className="btn-secondary">Enable</button>
              </div>
              <div className="flex items-center justify-between rounded-lg border border-slate-200 p-4">
                <div>
                  <p className="text-sm font-medium text-slate-900">Active sessions</p>
                  <p className="text-sm text-slate-500">1 device · this browser</p>
                </div>
                <button className="btn-ghost">Sign out everywhere</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
