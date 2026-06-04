import { Link } from 'react-router-dom'

type LogoProps = {
  to?: string
  className?: string
  showText?: boolean
}

export function Logo({ to = '/', className = '', showText = true }: LogoProps) {
  const content = (
    <span className={`flex items-center gap-2 ${className}`}>
      <span className="relative grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-soft">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-4 w-4"
          aria-hidden
        >
          <path d="M4 20V10" />
          <path d="M10 20V4" />
          <path d="M16 20v-7" />
          <path d="M22 20H2" />
        </svg>
      </span>
      {showText && (
        <span className="text-base font-semibold tracking-tight text-slate-900">Lumen</span>
      )}
    </span>
  )

  if (!to) return content
  return <Link to={to}>{content}</Link>
}
