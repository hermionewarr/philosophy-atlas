import type { ReactNode } from "react"

type IconProps = { className?: string }

function Svg({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7">
      {children}
    </svg>
  )
}

export function IconSearch({ className }: IconProps) {
  return (
    <Svg className={className}>
      <circle cx="11" cy="11" r="6" />
      <path d="M16 16l4 4" strokeLinecap="round" />
    </Svg>
  )
}

export function IconBookmark({ className, filled = false }: IconProps & { filled?: boolean }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M7 4.5h10a1 1 0 0 1 1 1V20l-6-3.2L6 20V5.5a1 1 0 0 1 1-1z"
        fill={filled ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function IconMap({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M8 5.5l-3 1.2v12.2l3-1.2 4 1.6 4-1.6 3 1.2V6.1l-3-1.2-4 1.6-4-1.6z" />
      <path d="M8 5.5v12.2M12 7.1v12.2M16 5.5v12.2" />
    </Svg>
  )
}

export function IconTimeline({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M4 7h16M4 12h16M4 17h10" strokeLinecap="round" />
      <circle cx="8" cy="7" r="1.3" fill="currentColor" stroke="none" />
      <circle cx="14" cy="12" r="1.3" fill="currentColor" stroke="none" />
      <circle cx="10" cy="17" r="1.3" fill="currentColor" stroke="none" />
    </Svg>
  )
}

export function IconList({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M9 7h11M9 12h11M9 17h11" strokeLinecap="round" />
      <path d="M5 7h.01M5 12h.01M5 17h.01" strokeLinecap="round" strokeWidth="2.4" />
    </Svg>
  )
}

export function IconMenu({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M5 7h14M5 12h14M5 17h14" strokeLinecap="round" />
    </Svg>
  )
}

export function IconClose({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M7 7l10 10M17 7L7 17" strokeLinecap="round" />
    </Svg>
  )
}
