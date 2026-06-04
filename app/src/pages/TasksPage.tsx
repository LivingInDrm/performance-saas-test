import { useMemo, useState, type FormEvent } from 'react'
import { Calendar, Flag, Plus, User } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import {
  formatDueDate,
  initialTasks,
  type Task,
  type TaskPriority,
  type TaskStatus,
} from '../data'

const columns: { id: TaskStatus; label: string; helper: string }[] = [
  { id: 'todo', label: 'To do', helper: 'Hasn\'t started yet' },
  { id: 'in_progress', label: 'In progress', helper: 'Actively being worked on' },
  { id: 'done', label: 'Done', helper: 'Completed in the last 7 days' },
]

const priorityStyles: Record<TaskPriority, string> = {
  high: 'bg-rose-50 text-rose-700 ring-rose-200',
  medium: 'bg-amber-50 text-amber-700 ring-amber-200',
  low: 'bg-slate-100 text-slate-600 ring-slate-200',
}

const priorityLabel: Record<TaskPriority, string> = {
  high: 'High',
  medium: 'Medium',
  low: 'Low',
}

function isOverdue(iso: string, status: TaskStatus) {
  if (status === 'done') return false
  return new Date(iso).getTime() < Date.now()
}

export default function TasksPage() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks)
  const [showNew, setShowNew] = useState(false)
  const [draftTitle, setDraftTitle] = useState('')
  const [draftPriority, setDraftPriority] = useState<TaskPriority>('medium')
  const [draftAssignee, setDraftAssignee] = useState('Owner')

  const grouped = useMemo(() => {
    return columns.reduce<Record<TaskStatus, Task[]>>(
      (acc, col) => {
        acc[col.id] = tasks.filter((t) => t.status === col.id)
        return acc
      },
      { todo: [], in_progress: [], done: [] },
    )
  }, [tasks])

  function moveTask(id: string, status: TaskStatus) {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, status } : t)))
  }

  function toggleDone(id: string) {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, status: t.status === 'done' ? 'todo' : 'done' } : t,
      ),
    )
  }

  function addTask(e: FormEvent) {
    e.preventDefault()
    const title = draftTitle.trim()
    if (!title) return
    const newTask: Task = {
      id: `T-${Math.floor(Math.random() * 900 + 100)}`,
      title,
      status: 'todo',
      priority: draftPriority,
      assignee: draftAssignee,
      dueDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 2).toISOString(),
    }
    setTasks((prev) => [newTask, ...prev])
    setDraftTitle('')
    setDraftPriority('medium')
    setShowNew(false)
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Tasks"
        description="Track follow-ups and to-dos. Move cards across columns as work progresses."
        actions={
          <button onClick={() => setShowNew((s) => !s)} className="btn-primary">
            <Plus className="h-4 w-4" /> New task
          </button>
        }
      />

      {showNew && (
        <form onSubmit={addTask} className="card p-4">
          <p className="label">New task</p>
          <div className="mt-2 grid gap-3 sm:grid-cols-[1fr_auto_auto_auto]">
            <input
              autoFocus
              value={draftTitle}
              onChange={(e) => setDraftTitle(e.target.value)}
              placeholder="What needs to happen?"
              className="input"
            />
            <select
              value={draftPriority}
              onChange={(e) => setDraftPriority(e.target.value as TaskPriority)}
              className="input"
            >
              <option value="low">Low priority</option>
              <option value="medium">Medium priority</option>
              <option value="high">High priority</option>
            </select>
            <select
              value={draftAssignee}
              onChange={(e) => setDraftAssignee(e.target.value)}
              className="input"
            >
              <option value="Owner">Owner</option>
              <option value="Sam">Sam</option>
              <option value="Riya">Riya</option>
            </select>
            <div className="flex items-center gap-2">
              <button type="submit" className="btn-primary">
                Add
              </button>
              <button
                type="button"
                onClick={() => setShowNew(false)}
                className="btn-ghost"
              >
                Cancel
              </button>
            </div>
          </div>
        </form>
      )}

      <div className="grid gap-4 lg:grid-cols-3">
        {columns.map((col) => {
          const items = grouped[col.id]
          return (
            <div key={col.id} className="flex flex-col rounded-xl bg-slate-100/70 p-3">
              <div className="flex items-center justify-between px-2 py-1.5">
                <div>
                  <h3 className="text-sm font-semibold text-slate-900">{col.label}</h3>
                  <p className="text-xs text-slate-500">{col.helper}</p>
                </div>
                <span className="inline-flex h-6 min-w-[1.5rem] items-center justify-center rounded-full bg-white px-2 text-xs font-semibold text-slate-600 ring-1 ring-slate-200">
                  {items.length}
                </span>
              </div>

              <ul className="mt-2 space-y-2">
                {items.length === 0 && (
                  <li className="rounded-lg border border-dashed border-slate-300 px-3 py-6 text-center text-xs text-slate-400">
                    Nothing here yet
                  </li>
                )}
                {items.map((task) => {
                  const overdue = isOverdue(task.dueDate, task.status)
                  return (
                    <li
                      key={task.id}
                      className="card p-3 transition hover:shadow-card"
                    >
                      <div className="flex items-start gap-2">
                        <input
                          type="checkbox"
                          checked={task.status === 'done'}
                          onChange={() => toggleDone(task.id)}
                          className="mt-1 h-4 w-4 rounded border-slate-300 text-brand-600 focus:ring-brand-500"
                          aria-label="Mark task done"
                        />
                        <div className="min-w-0 flex-1">
                          <p
                            className={`text-sm font-medium ${
                              task.status === 'done'
                                ? 'text-slate-400 line-through'
                                : 'text-slate-900'
                            }`}
                          >
                            {task.title}
                          </p>
                          {task.description && (
                            <p className="mt-1 line-clamp-2 text-xs text-slate-500">
                              {task.description}
                            </p>
                          )}
                          <div className="mt-2 flex flex-wrap items-center gap-1.5">
                            <span className={`badge ${priorityStyles[task.priority]}`}>
                              <Flag className="h-3 w-3" />
                              {priorityLabel[task.priority]}
                            </span>
                            <span
                              className={`badge ring-slate-200 ${
                                overdue
                                  ? 'bg-rose-50 text-rose-700 ring-rose-200'
                                  : 'bg-slate-100 text-slate-600'
                              }`}
                            >
                              <Calendar className="h-3 w-3" />
                              {formatDueDate(task.dueDate)}
                            </span>
                            <span className="badge bg-slate-100 text-slate-600 ring-slate-200">
                              <User className="h-3 w-3" />
                              {task.assignee}
                            </span>
                            {task.customer && (
                              <span className="badge bg-brand-50 text-brand-700 ring-brand-200">
                                {task.customer}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="mt-2 flex items-center gap-1 border-t border-slate-100 pt-2 text-xs">
                        {(['todo', 'in_progress', 'done'] as TaskStatus[]).map((s) => (
                          <button
                            key={s}
                            onClick={() => moveTask(task.id, s)}
                            disabled={s === task.status}
                            className={`rounded-md px-2 py-1 font-medium transition ${
                              s === task.status
                                ? 'bg-brand-50 text-brand-700'
                                : 'text-slate-500 hover:bg-slate-100 hover:text-slate-700'
                            }`}
                          >
                            {s === 'in_progress' ? 'In progress' : s === 'todo' ? 'To do' : 'Done'}
                          </button>
                        ))}
                      </div>
                    </li>
                  )
                })}
              </ul>
            </div>
          )
        })}
      </div>
    </div>
  )
}
