export type InquiryStatus = 'new' | 'in_progress' | 'waiting' | 'resolved'
export type InquiryChannel = 'email' | 'web' | 'phone' | 'social'
export type InquiryPriority = 'low' | 'normal' | 'high'

export type Inquiry = {
  id: string
  customer: string
  email: string
  subject: string
  preview: string
  channel: InquiryChannel
  status: InquiryStatus
  priority: InquiryPriority
  receivedAt: string // ISO date
  assignee?: string
}

export type TaskStatus = 'todo' | 'in_progress' | 'done'
export type TaskPriority = 'low' | 'medium' | 'high'

export type Task = {
  id: string
  title: string
  description?: string
  status: TaskStatus
  priority: TaskPriority
  dueDate: string // ISO
  assignee: string
  customer?: string
}

export const initialInquiries: Inquiry[] = [
  {
    id: 'INQ-1042',
    customer: 'Maya Chen',
    email: 'maya@northsidecafe.com',
    subject: 'Question about catering for 40 guests',
    preview:
      'Hi! I\'m hosting an event next Friday and wanted to know if you can do a tasting menu for 40 people.',
    channel: 'email',
    status: 'new',
    priority: 'high',
    receivedAt: '2026-06-04T09:12:00Z',
    assignee: 'Owner',
  },
  {
    id: 'INQ-1041',
    customer: 'Jordan Pierce',
    email: 'jordan@piercehome.co',
    subject: 'Refund for order #8821',
    preview:
      'Order arrived damaged on Tuesday. Could you process a refund or send a replacement?',
    channel: 'web',
    status: 'in_progress',
    priority: 'high',
    receivedAt: '2026-06-03T16:48:00Z',
    assignee: 'Sam',
  },
  {
    id: 'INQ-1040',
    customer: 'Priya Subramanian',
    email: 'priya.s@finchcollective.com',
    subject: 'Wholesale pricing inquiry',
    preview:
      'Loved your booth at the spring market. Do you offer wholesale pricing for boutique stores?',
    channel: 'email',
    status: 'waiting',
    priority: 'normal',
    receivedAt: '2026-06-03T11:20:00Z',
    assignee: 'Owner',
  },
  {
    id: 'INQ-1039',
    customer: 'Daniel Okafor',
    email: 'daniel@okaforstudio.io',
    subject: 'DM follow-up about brand consult',
    preview: 'Following up on our DM thread about a 1-hour brand consult next month.',
    channel: 'social',
    status: 'new',
    priority: 'normal',
    receivedAt: '2026-06-03T08:05:00Z',
  },
  {
    id: 'INQ-1038',
    customer: 'Rosa Alvarez',
    email: 'rosa@avlnursery.com',
    subject: 'Subscription pause request',
    preview: 'Hi — would like to pause my monthly subscription through July. Thanks!',
    channel: 'email',
    status: 'resolved',
    priority: 'low',
    receivedAt: '2026-06-02T14:33:00Z',
    assignee: 'Sam',
  },
  {
    id: 'INQ-1037',
    customer: 'Theo Park',
    email: 'theo@parkphoto.studio',
    subject: 'Booking availability in July',
    preview: 'What dates do you still have open for portrait sessions in July?',
    channel: 'phone',
    status: 'in_progress',
    priority: 'normal',
    receivedAt: '2026-06-02T10:11:00Z',
    assignee: 'Owner',
  },
  {
    id: 'INQ-1036',
    customer: 'Hana Yamamoto',
    email: 'hana@kohinoorbeauty.com',
    subject: 'Gift card balance issue',
    preview: 'My gift card shows $0 but I only used $25 of a $100 card. Can you check?',
    channel: 'web',
    status: 'waiting',
    priority: 'high',
    receivedAt: '2026-06-01T17:42:00Z',
    assignee: 'Sam',
  },
  {
    id: 'INQ-1035',
    customer: 'Amina Bello',
    email: 'amina@bellostudio.art',
    subject: 'Custom commission timeline',
    preview: 'Hi! Could you share your typical timeline for a custom commission piece?',
    channel: 'email',
    status: 'resolved',
    priority: 'normal',
    receivedAt: '2026-05-31T09:00:00Z',
    assignee: 'Owner',
  },
]

export const initialTasks: Task[] = [
  {
    id: 'T-301',
    title: 'Send catering quote to Maya Chen',
    description: 'Tasting menu for 40 guests, Friday next week.',
    status: 'todo',
    priority: 'high',
    dueDate: '2026-06-05T17:00:00Z',
    assignee: 'Owner',
    customer: 'Maya Chen',
  },
  {
    id: 'T-300',
    title: 'Refund order #8821',
    description: 'Damaged on arrival. Issue replacement and 10% credit.',
    status: 'in_progress',
    priority: 'high',
    dueDate: '2026-06-04T17:00:00Z',
    assignee: 'Sam',
    customer: 'Jordan Pierce',
  },
  {
    id: 'T-299',
    title: 'Draft wholesale price list v2',
    description: 'Update tiered pricing for boutique partners.',
    status: 'in_progress',
    priority: 'medium',
    dueDate: '2026-06-06T17:00:00Z',
    assignee: 'Owner',
  },
  {
    id: 'T-298',
    title: 'Reply to Daniel about brand consult',
    status: 'todo',
    priority: 'medium',
    dueDate: '2026-06-04T20:00:00Z',
    assignee: 'Owner',
    customer: 'Daniel Okafor',
  },
  {
    id: 'T-297',
    title: 'Confirm July studio bookings',
    description: 'Block out vacation dates and republish availability.',
    status: 'todo',
    priority: 'low',
    dueDate: '2026-06-08T17:00:00Z',
    assignee: 'Sam',
  },
  {
    id: 'T-296',
    title: 'Reconcile gift card balance for Hana',
    status: 'in_progress',
    priority: 'high',
    dueDate: '2026-06-04T12:00:00Z',
    assignee: 'Sam',
    customer: 'Hana Yamamoto',
  },
  {
    id: 'T-295',
    title: 'Publish weekend sale on Instagram',
    status: 'done',
    priority: 'medium',
    dueDate: '2026-06-02T15:00:00Z',
    assignee: 'Owner',
  },
  {
    id: 'T-294',
    title: 'Reply to Rosa — subscription paused',
    status: 'done',
    priority: 'low',
    dueDate: '2026-06-02T18:00:00Z',
    assignee: 'Sam',
    customer: 'Rosa Alvarez',
  },
  {
    id: 'T-293',
    title: 'Update bank reconciliation for May',
    status: 'done',
    priority: 'medium',
    dueDate: '2026-06-01T12:00:00Z',
    assignee: 'Owner',
  },
]

export const weeklyPerformance = [
  { day: 'Mon', inquiries: 12, resolved: 9, revenue: 1280 },
  { day: 'Tue', inquiries: 18, resolved: 14, revenue: 1640 },
  { day: 'Wed', inquiries: 15, resolved: 12, revenue: 980 },
  { day: 'Thu', inquiries: 22, resolved: 17, revenue: 2150 },
  { day: 'Fri', inquiries: 28, resolved: 21, revenue: 2840 },
  { day: 'Sat', inquiries: 19, resolved: 16, revenue: 1990 },
  { day: 'Sun', inquiries: 9, resolved: 8, revenue: 720 },
]

export const channelMix = [
  { name: 'Email', value: 46, color: '#3a5fff' },
  { name: 'Web form', value: 28, color: '#8eaeff' },
  { name: 'Phone', value: 14, color: '#22c55e' },
  { name: 'Social DM', value: 12, color: '#f59e0b' },
]

export const responseTimeTrend = [
  { week: 'W1', minutes: 124 },
  { week: 'W2', minutes: 96 },
  { week: 'W3', minutes: 88 },
  { week: 'W4', minutes: 71 },
  { week: 'W5', minutes: 64 },
  { week: 'W6', minutes: 52 },
]

export const recentActivity = [
  {
    id: 'a-1',
    text: 'Resolved inquiry from Rosa Alvarez',
    meta: 'Sam · 12 minutes ago',
    tone: 'success' as const,
  },
  {
    id: 'a-2',
    text: 'New inquiry from Maya Chen — catering quote needed',
    meta: 'Inbox · 38 minutes ago',
    tone: 'info' as const,
  },
  {
    id: 'a-3',
    text: 'Task "Refund order #8821" moved to In progress',
    meta: 'Sam · 1 hour ago',
    tone: 'info' as const,
  },
  {
    id: 'a-4',
    text: 'Weekend sale post published on Instagram',
    meta: 'Owner · 3 hours ago',
    tone: 'success' as const,
  },
  {
    id: 'a-5',
    text: 'Hana Yamamoto reported a gift-card balance issue',
    meta: 'Web form · yesterday',
    tone: 'warning' as const,
  },
]

export function formatRelative(iso: string, now = new Date()) {
  const then = new Date(iso)
  const diffMs = now.getTime() - then.getTime()
  const minutes = Math.round(diffMs / 60000)
  if (minutes < 1) return 'just now'
  if (minutes < 60) return `${minutes}m ago`
  const hours = Math.round(minutes / 60)
  if (hours < 24) return `${hours}h ago`
  const days = Math.round(hours / 24)
  if (days < 7) return `${days}d ago`
  return then.toLocaleDateString(undefined, { month: 'short', day: 'numeric' })
}

export function formatDueDate(iso: string) {
  const date = new Date(iso)
  return date.toLocaleString(undefined, {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  })
}
