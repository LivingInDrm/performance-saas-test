import { useMemo, useState } from 'react'
import { Inbox, Mail, MessageCircle, Phone, Plus, Search, Sparkles } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import {
  formatRelative,
  initialInquiries,
  type Inquiry,
  type InquiryChannel,
  type InquiryStatus,
} from '../data'

const statusFilters: { id: InquiryStatus | 'all'; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'new', label: 'New' },
  { id: 'in_progress', label: 'In progress' },
  { id: 'waiting', label: 'Waiting' },
  { id: 'resolved', label: 'Resolved' },
]

const statusBadge: Record<InquiryStatus, string> = {
  new: 'bg-brand-50 text-brand-700 ring-brand-200',
  in_progress: 'bg-amber-50 text-amber-700 ring-amber-200',
  waiting: 'bg-slate-100 text-slate-700 ring-slate-200',
  resolved: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
}

const statusLabel: Record<InquiryStatus, string> = {
  new: 'New',
  in_progress: 'In progress',
  waiting: 'Waiting',
  resolved: 'Resolved',
}

const channelIcon: Record<InquiryChannel, React.ComponentType<{ className?: string }>> = {
  email: Mail,
  web: Inbox,
  phone: Phone,
  social: MessageCircle,
}

const priorityDot: Record<Inquiry['priority'], string> = {
  high: 'bg-rose-500',
  normal: 'bg-amber-400',
  low: 'bg-slate-300',
}

export default function InquiriesPage() {
  const [inquiries, setInquiries] = useState<Inquiry[]>(initialInquiries)
  const [filter, setFilter] = useState<InquiryStatus | 'all'>('all')
  const [query, setQuery] = useState('')
  const [activeId, setActiveId] = useState<string>(initialInquiries[0]?.id || '')

  const filtered = useMemo(() => {
    return inquiries.filter((inq) => {
      const matchesStatus = filter === 'all' || inq.status === filter
      if (!matchesStatus) return false
      if (!query) return true
      const q = query.toLowerCase()
      return (
        inq.customer.toLowerCase().includes(q) ||
        inq.subject.toLowerCase().includes(q) ||
        inq.email.toLowerCase().includes(q) ||
        inq.preview.toLowerCase().includes(q)
      )
    })
  }, [inquiries, filter, query])

  const counts = useMemo(() => {
    return {
      all: inquiries.length,
      new: inquiries.filter((i) => i.status === 'new').length,
      in_progress: inquiries.filter((i) => i.status === 'in_progress').length,
      waiting: inquiries.filter((i) => i.status === 'waiting').length,
      resolved: inquiries.filter((i) => i.status === 'resolved').length,
    }
  }, [inquiries])

  const active = filtered.find((i) => i.id === activeId) || filtered[0]

  function setStatus(id: string, status: InquiryStatus) {
    setInquiries((prev) => prev.map((i) => (i.id === id ? { ...i, status } : i)))
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Customer inquiries"
        description="One inbox for email, web forms, calls, and social — sorted, searchable, and actionable."
        actions={
          <>
            <button className="btn-secondary">
              <Sparkles className="h-4 w-4" /> Suggest replies
            </button>
            <button className="btn-primary">
              <Plus className="h-4 w-4" /> New inquiry
            </button>
          </>
        }
      />

      {/* Filter bar */}
      <div className="card flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-1.5">
          {statusFilters.map((f) => {
            const isActive = filter === f.id
            const count = counts[f.id]
            return (
              <button
                key={f.id}
                onClick={() => setFilter(f.id)}
                className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-sm font-medium transition ${
                  isActive
                    ? 'bg-brand-600 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {f.label}
                <span
                  className={`inline-flex h-5 min-w-[1.25rem] items-center justify-center rounded-full px-1.5 text-[11px] font-semibold ${
                    isActive ? 'bg-white/20 text-white' : 'bg-white text-slate-500'
                  }`}
                >
                  {count}
                </span>
              </button>
            )
          })}
        </div>
        <label className="relative w-full sm:max-w-xs">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            placeholder="Search by customer, subject…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="input pl-9"
          />
        </label>
      </div>

      <div className="grid gap-4 lg:grid-cols-[1fr_minmax(0,22rem)] xl:grid-cols-[1fr_minmax(0,26rem)]">
        {/* List */}
        <div className="card overflow-hidden">
          {filtered.length === 0 ? (
            <div className="px-6 py-16 text-center">
              <div className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-slate-100 text-slate-500">
                <Inbox className="h-5 w-5" />
              </div>
              <h3 className="mt-3 text-sm font-medium text-slate-900">No inquiries match</h3>
              <p className="mt-1 text-sm text-slate-500">
                Try a different filter or clear your search.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-slate-100">
              {filtered.map((inq) => {
                const Icon = channelIcon[inq.channel]
                const selected = active?.id === inq.id
                return (
                  <li key={inq.id}>
                    <button
                      onClick={() => setActiveId(inq.id)}
                      className={`flex w-full items-start gap-3 px-5 py-4 text-left transition ${
                        selected ? 'bg-brand-50/60' : 'hover:bg-slate-50'
                      }`}
                    >
                      <span
                        className={`mt-1 inline-block h-2.5 w-2.5 rounded-full ${
                          priorityDot[inq.priority]
                        }`}
                        aria-label={`${inq.priority} priority`}
                      />
                      <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-slate-100 text-sm font-semibold text-slate-700">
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
                        <p className="truncate text-sm font-medium text-slate-700">
                          {inq.subject}
                        </p>
                        <p className="mt-0.5 truncate text-sm text-slate-500">
                          {inq.preview}
                        </p>
                        <div className="mt-2 flex items-center gap-2">
                          <span className={`badge ${statusBadge[inq.status]}`}>
                            {statusLabel[inq.status]}
                          </span>
                          <span className="inline-flex items-center gap-1 text-xs text-slate-500">
                            <Icon className="h-3.5 w-3.5" />
                            {inq.channel}
                          </span>
                          {inq.assignee && (
                            <span className="text-xs text-slate-500">· {inq.assignee}</span>
                          )}
                        </div>
                      </div>
                    </button>
                  </li>
                )
              })}
            </ul>
          )}
        </div>

        {/* Detail */}
        <aside className="card flex h-fit flex-col">
          {active ? (
            <>
              <div className="border-b border-slate-200 p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                      {active.id}
                    </p>
                    <h3 className="mt-1 text-base font-semibold text-slate-900">
                      {active.subject}
                    </h3>
                    <p className="mt-1 text-sm text-slate-600">
                      {active.customer} · {active.email}
                    </p>
                  </div>
                  <span className={`badge ${statusBadge[active.status]}`}>
                    {statusLabel[active.status]}
                  </span>
                </div>
              </div>
              <div className="space-y-3 px-5 py-4 text-sm text-slate-700">
                <p className="leading-relaxed">{active.preview}</p>
                <p className="leading-relaxed text-slate-500">
                  Thanks so much — looking forward to hearing from you.
                </p>
              </div>
              <div className="border-t border-slate-200 p-5">
                <p className="label">Quick reply</p>
                <textarea
                  rows={3}
                  className="input mt-2 resize-none"
                  placeholder="Hi! Thanks for reaching out — I'd love to help."
                />
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <button className="btn-primary">Send reply</button>
                  <button
                    onClick={() => setStatus(active.id, 'resolved')}
                    className="btn-secondary"
                  >
                    Mark resolved
                  </button>
                  <select
                    value={active.status}
                    onChange={(e) => setStatus(active.id, e.target.value as InquiryStatus)}
                    className="input ml-auto w-auto"
                  >
                    {(['new', 'in_progress', 'waiting', 'resolved'] as InquiryStatus[]).map(
                      (s) => (
                        <option key={s} value={s}>
                          {statusLabel[s]}
                        </option>
                      ),
                    )}
                  </select>
                </div>
              </div>
            </>
          ) : (
            <div className="px-6 py-16 text-center">
              <p className="text-sm text-slate-500">Select an inquiry to view details.</p>
            </div>
          )}
        </aside>
      </div>
    </div>
  )
}
