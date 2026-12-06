import type { ReactNode } from 'react'

type IconProps = {
  className?: string
  size?: number
}

function IconShell({ size = 22, className = '', children }: IconProps & { children: ReactNode }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`brand-icon ${className}`}
      aria-hidden="true"
    >
      {children}
    </svg>
  )
}

export function GlobeControlIcon(props: IconProps) {
  return (
    <IconShell {...props}>
      <rect x="3" y="4" width="18" height="14" rx="2.5" fill="rgba(201,166,107,0.12)" />
      <path d="M3 8.5h18" />
      <circle cx="6.5" cy="6.25" r="0.6" fill="currentColor" stroke="none" />
      <circle cx="9" cy="6.25" r="0.6" fill="currentColor" stroke="none" />
      <path d="M8 20h8" />
      <path d="M12 18v2" />
    </IconShell>
  )
}

export function CameraLensIcon(props: IconProps) {
  return (
    <IconShell {...props}>
      <path
        d="M4 8.5A2.5 2.5 0 0 1 6.5 6h1.6l1.3-2h5.2l1.3 2h1.6A2.5 2.5 0 0 1 20 8.5v9A2.5 2.5 0 0 1 17.5 20h-11A2.5 2.5 0 0 1 4 17.5v-9Z"
        fill="rgba(201,166,107,0.12)"
      />
      <circle cx="12" cy="13" r="3.6" />
      <circle cx="16.8" cy="9.2" r="0.7" fill="currentColor" stroke="none" />
    </IconShell>
  )
}

export function BrandGridIcon(props: IconProps) {
  return (
    <IconShell {...props}>
      <rect x="3.5" y="3.5" width="7.5" height="10" rx="1.8" fill="rgba(201,166,107,0.14)" />
      <rect x="13" y="3.5" width="7.5" height="6" rx="1.8" />
      <rect x="13" y="11.5" width="7.5" height="9" rx="1.8" fill="rgba(52,211,153,0.12)" />
      <rect x="3.5" y="15.5" width="7.5" height="5" rx="1.8" />
    </IconShell>
  )
}

export function ChatPulseIcon(props: IconProps) {
  return (
    <IconShell {...props}>
      <path
        d="M5 6.5A2.5 2.5 0 0 1 7.5 4h9A2.5 2.5 0 0 1 19 6.5v7a2.5 2.5 0 0 1-2.5 2.5H10l-4.2 3.2A.5.5 0 0 1 5 18.8V6.5Z"
        fill="rgba(52,211,153,0.12)"
      />
      <path d="M8.5 9.2h7" />
      <path d="M8.5 12.4h4.5" />
    </IconShell>
  )
}

export function TeamShiftIcon(props: IconProps) {
  return (
    <IconShell {...props}>
      <circle cx="9" cy="8.2" r="3" fill="rgba(201,166,107,0.14)" />
      <path d="M3.8 18.5c.6-3 2.5-4.5 5.2-4.5s4.6 1.5 5.2 4.5" />
      <circle cx="16.8" cy="9.2" r="2.2" />
      <path d="M15.8 14.2c2.1.3 3.7 1.6 4.4 4.3" />
    </IconShell>
  )
}

export function VaultKeyIcon(props: IconProps) {
  return (
    <IconShell {...props}>
      <rect x="4.5" y="10.5" width="15" height="10" rx="2.5" fill="rgba(201,166,107,0.12)" />
      <path d="M8 10.5V7.8a4 4 0 0 1 8 0v2.7" />
      <circle cx="12" cy="15.2" r="1.3" fill="currentColor" stroke="none" />
    </IconShell>
  )
}

export function LayersStackIcon(props: IconProps) {
  return (
    <IconShell {...props}>
      <path d="M12 3.5 3.5 8 12 12.5 20.5 8 12 3.5Z" fill="rgba(201,166,107,0.14)" />
      <path d="M3.5 12.2 12 16.7l8.5-4.5" />
      <path d="M3.5 16.4 12 20.9l8.5-4.5" />
    </IconShell>
  )
}

export function SparkStarIcon(props: IconProps) {
  return (
    <IconShell {...props}>
      <path
        d="M12 3.5 14.3 9.7 20.5 12l-6.2 2.3L12 20.5l-2.3-6.2L3.5 12l6.2-2.3L12 3.5Z"
        fill="rgba(52,211,153,0.14)"
      />
    </IconShell>
  )
}

export function HandshakeHeartIcon(props: IconProps) {
  return (
    <IconShell {...props}>
      <circle cx="12" cy="12" r="8.5" fill="rgba(201,166,107,0.12)" />
      <path d="M8.5 12.3 10.9 14.7 15.8 9.6" />
    </IconShell>
  )
}
