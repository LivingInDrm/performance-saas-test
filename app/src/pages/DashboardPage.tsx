import {
  ArrowDownRight,
  ArrowUpRight,
  CheckCircle2,
  Inbox,
  ListTodo,
  Plus,
  Timer,
  TrendingUp,
} from 'lucide-react'
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import PageHeader from '../components/PageHeader'
import {
  channelMix,
  formatRelative,
  initialInquiries,
  initialTasks,
  recentActivity,
  responseTimeTrend,
  weeklyPerformance,
} from '../data'
import { useAuth } from '../use-auth'

type Trend = 'up' | 'down'

type KpiProps = {
  label: string
  value: string
  delta: string
  trend: Trend
  goodWhen: Trend
  icon: React.ComponentType<{ className?: string }>
}

function Kpi({ label, value, delta, trend, goodWhen, icon: Icon }: KpiProps) {
  const isGood = trend === goodWhen
  return (
    <div className="card p-5">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-slate-500">{label}</span>
        <span className="grid h-9 w-9 place-items-center rounded-lg bg-brand-50 text-brand-700">
          <Icon className="h-4 w-4" />
        </span>
      </div>
      <div className="mt-3 flex items-baseline gap-2">
        <span className="text-2xl font-semibold tracking-tight text-slate-900">{value}</span>
        <span
          className={`inline-flex items-center gap-0.5 text-xs font-medium ${
            isGood ? 'text-emerald-600' : 'text-rose-600'
          }`}
        >
          {trend === 'up' ? (
            <ArrowUpRight className="h-3.5 w-3.5" />
          ) : (
            <ArrowDownRight className="h-3.5 w-3.5" />
          )}
          {delta}
        </span>
      </div>
      <p className="mt-1 text-xs text-slate-500">vs. previous 7 days</p>
    </div>
  )
}

const toneClass: Record<'success' | 'info' | 'warning', string> = {
  success: 'bg-emerald-100 text-emerald-700',
  info: 'bg-brand-100 text-brand-700',
  warning: 'bg-amber-100 text-amber-700',
}

export default function DashboardPage() {
  const { user } = useAuth()
  const openTasks = initialTasks.filter((t) => t.status !== 'done').length
  const newInquiries = initialInquiries.filter((i) => i.status === 'new').length

  return (
    <div className="space-y-6">
      <PageHeader
        title={`Hi ${user?.name?.split(' ')[0] || 'there'} — here's your week`}
        description="Track customer activity, response times, and revenue at a glance."
        actions={
          <>
            <button className="btn-secondary">Export report</button>
            <button className="btn-primary">
              <Plus className="h-4 w-4" /> New task
            </button>
          </>
        }
      />

      {/* KPI grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Kpi
          label="New inquiries"
          value={String(newInquiries + 14)}
          delta="+12.4%"
          trend="up"
          goodWhen="up"
          icon={Inbox}
        />
        <Kpi
          label="Resolved this week"
          value="97"
          delta="+8.1%"
          trend="up"
          goodWhen="up"
          icon={CheckCircle2}
        />
        <Kpi
          label="Avg. response time"
          value="52m"
          delta="-18%"
          trend="down"
          goodWhen="down"
          icon={Timer}
        />
        <Kpi
          label="Open tasks"
          value={String(openTasks)}
          delta="-2"
          trend="down"
          goodWhen="down"
          icon={ListTodo}
        />
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        <div className="card p-5 xl:col-span-2">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-base font-semibold text-slate-900">Weekly performance</h2>
              <p className="text-sm text-slate-500">
                Inquiries received vs. resolved over the last 7 days.
              </p>
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <span className="inline-flex items-center gap-1">
                <span className="h-2.5 w-2.5 rounded-sm bg-brand-500" />
                Inquiries
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="h-2.5 w-2.5 rounded-sm bg-emerald-500" />
                Resolved
              </span>
            </div>
          </div>
          <div className="mt-4 h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyPerformance} barGap={6}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis dataKey="day" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip
                  cursor={{ fill: 'rgba(58, 95, 255, 0.05)' }}
                  contentStyle={{
                    borderRadius: 12,
                    border: '1px solid #e2e8f0',
                    boxShadow: '0 8px 24px -12px rgba(15,23,42,0.15)',
                    fontSize: 12,
                  }}
                />
                <Bar dataKey="inquiries" fill="#3a5fff" radius={[6, 6, 0, 0]} />
                <Bar dataKey="resolved" fill="#22c55e" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card p-5">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-semibold text-slate-900">Channel mix</h2>
              <p className="text-sm text-slate-500">Where inquiries came from this week.</p>
            </div>
          </div>
          <div className="mt-4 h-56">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={channelMix}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={48}
                  outerRadius={78}
                  paddingAngle={3}
                >
                  {channelMix.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    borderRadius: 12,
                    border: '1px solid #e2e8f0',
                    fontSize: 12,
                  }}
                />
                <Legend
                  iconType="circle"
                  formatter={(v: unknown) => <span className="text-xs text-slate-600">{String(v)}</span>}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Secondary row */}
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        <div className="card p-5 xl:col-span-2">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-semibold text-slate-900">Revenue this week</h2>
              <p className="text-sm text-slate-500">Daily revenue from completed orders.</p>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700 ring-1 ring-inset ring-emerald-200">
              <TrendingUp className="h-3.5 w-3.5" /> $11,600 · +14%
            </span>
          </div>
          <div className="mt-4 h-56">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={weeklyPerformance}>
                <defs>
                  <linearGradient id="revFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#3a5fff" stopOpacity={0.4} />
                    <stop offset="100%" stopColor="#3a5fff" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis dataKey="day" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis
                  stroke="#94a3b8"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(v) => `$${v}`}
                />
                <Tooltip
                  contentStyle={{
                    borderRadius: 12,
                    border: '1px solid #e2e8f0',
                    fontSize: 12,
                  }}
                  formatter={(v) => [`$${Number(v).toLocaleString()}`, 'Revenue']}
                />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke="#3a5fff"
                  strokeWidth={2.5}
                  fill="url(#revFill)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card p-5">
          <div>
            <h2 className="text-base font-semibold text-slate-900">Response time trend</h2>
            <p className="text-sm text-slate-500">Average first response, last 6 weeks.</p>
          </div>
          <div className="mt-4 h-56">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={responseTimeTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis dataKey="week" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis
                  stroke="#94a3b8"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(v) => `${v}m`}
                />
                <Tooltip
                  contentStyle={{
                    borderRadius: 12,
                    border: '1px solid #e2e8f0',
                    fontSize: 12,
                  }}
                  formatter={(v) => [`${Number(v)} min`, 'Avg. response']}
                />
                <Line
                  type="monotone"
                  dataKey="minutes"
                  stroke="#3a5fff"
                  strokeWidth={2.5}
                  dot={{ r: 3, fill: '#3a5fff' }}
                  activeDot={{ r: 5 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Inbox preview & activity */}
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        <div className="card xl:col-span-2">
          <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
            <div>
              <h2 className="text-base font-semibold text-slate-900">Latest inquiries</h2>
              <p className="text-sm text-slate-500">Most recent customer messages.</p>
            </div>
            <a
              href="/app/inquiries"
              className="text-sm font-medium text-brand-700 hover:text-brand-800"
            >
              View all →
            </a>
          </div>
          <ul className="divide-y divide-slate-100">
            {initialInquiries.slice(0, 5).map((inq) => (
              <li key={inq.id} className="flex items-start gap-3 px-5 py-3">
                <div className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-slate-100 text-sm font-semibold text-slate-700">
                  {inq.customer
                    .split(' ')
                    .map((p) => p[0])
                    .slice(0, 2)
                    .join('')}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="truncate text-sm font-medium text-slate-900">
                      {inq.customer}
                    </p>
                    <span className="shrink-0 text-xs text-slate-400">
                      {formatRelative(inq.receivedAt)}
                    </span>
                  </div>
                  <p className="truncate text-sm text-slate-600">{inq.subject}</p>
                </div>
                <span
                  className={`badge shrink-0 ${
                    inq.status === 'new'
                      ? 'bg-brand-50 text-brand-700 ring-brand-200'
                      : inq.status === 'in_progress'
                        ? 'bg-amber-50 text-amber-700 ring-amber-200'
                        : inq.status === 'waiting'
                          ? 'bg-slate-100 text-slate-700 ring-slate-200'
                          : 'bg-emerald-50 text-emerald-700 ring-emerald-200'
                  }`}
                >
                  {inq.status === 'in_progress' ? 'In progress' : inq.status.replace(/^./, (c) => c.toUpperCase())}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="card p-5">
          <h2 className="text-base font-semibold text-slate-900">Recent activity</h2>
          <p className="text-sm text-slate-500">Updates from your team and inbox.</p>
          <ul className="mt-4 space-y-3">
            {recentActivity.map((a) => (
              <li key={a.id} className="flex items-start gap-3">
                <span
                  className={`mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full ${toneClass[a.tone]}`}
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-current" />
                </span>
                <div className="min-w-0">
                  <p className="text-sm text-slate-800">{a.text}</p>
                  <p className="text-xs text-slate-500">{a.meta}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
