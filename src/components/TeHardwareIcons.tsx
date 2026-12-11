export type TeHardwareIconKind =
  | 'build'
  | 'support'
  | 'media'
  | 'custom'
  | 'server'
  | 'key'

export type TeHardwareIconType = TeHardwareIconKind

export type TeHardwareIconProps = (
  | { kind: TeHardwareIconKind; type?: never }
  | { type: TeHardwareIconKind; kind?: never }
) & {
  size?: number
  className?: string
}

export function TeHardwareIcon({
  kind,
  type,
  size = 36,
  className,
}: TeHardwareIconProps) {
  const iconKind = kind ?? type
  switch (iconKind) {
    case 'build':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 36 36"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          {/* Modular patch-bay chassis */}
          <rect
            x="3"
            y="3"
            width="30"
            height="30"
            rx="5"
            fill="#f5f5f3"
            stroke="#111111"
            strokeWidth="1.5"
          />
          <rect
            x="6.5"
            y="6.5"
            width="23"
            height="23"
            rx="2.5"
            fill="#e8e9e6"
          />
          {/* Orthogonal signal traces */}
          <path
            d="M15.75 12.5H20.25M12.5 15.75V20.25M23.5 15.75V20.25"
            stroke="#111111"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          {/* Top-left patch jack */}
          <circle
            cx="12.5"
            cy="12.5"
            r="3.25"
            fill="#f5f5f3"
            stroke="#111111"
            strokeWidth="1.5"
          />
          <circle cx="12.5" cy="12.5" r="1.15" fill="#111111" />
          {/* Top-right active patch jack (single terracotta accent ring) */}
          <circle
            cx="23.5"
            cy="12.5"
            r="3.25"
            fill="#f5f5f3"
            stroke="#e54d2e"
            strokeWidth="1.5"
          />
          <circle cx="23.5" cy="12.5" r="1.15" fill="#e54d2e" />
          {/* Bottom-left patch jack */}
          <circle
            cx="12.5"
            cy="23.5"
            r="3.25"
            fill="#f5f5f3"
            stroke="#111111"
            strokeWidth="1.5"
          />
          <circle cx="12.5" cy="23.5" r="1.15" fill="#111111" />
          {/* Bottom-right patch jack */}
          <circle
            cx="23.5"
            cy="23.5"
            r="3.25"
            fill="#f5f5f3"
            stroke="#111111"
            strokeWidth="1.5"
          />
          <circle cx="23.5" cy="23.5" r="1.15" fill="#111111" />
        </svg>
      )

    case 'support':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 36 36"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          {/* Instrument module housing */}
          <rect
            x="3"
            y="4.5"
            width="30"
            height="27"
            rx="5"
            fill="#f5f5f3"
            stroke="#111111"
            strokeWidth="1.5"
          />
          {/* Precision rotary encoder skirt and cap */}
          <circle
            cx="14.5"
            cy="18"
            r="7.5"
            fill="#e8e9e6"
            stroke="#111111"
            strokeWidth="1.5"
          />
          <circle
            cx="14.5"
            cy="18"
            r="3.75"
            fill="#f5f5f3"
            stroke="#111111"
            strokeWidth="1.5"
          />
          <line
            x1="17.15"
            y1="15.35"
            x2="19.7"
            y2="12.8"
            stroke="#111111"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          {/* Stepped LED heartbeat meter */}
          <rect x="25.5" y="10" width="4" height="2" rx="0.75" fill="#e8e9e6" stroke="#111111" strokeWidth="1" />
          <rect x="25.5" y="13.75" width="4" height="2.25" rx="0.75" fill="#e54d2e" />
          <rect x="25.5" y="17.75" width="4" height="2" rx="0.75" fill="#111111" />
          <rect x="25.5" y="21.25" width="4" height="2" rx="0.75" fill="#111111" />
          <rect x="25.5" y="24.75" width="4" height="2" rx="0.75" fill="#111111" />
        </svg>
      )

    case 'media':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 36 36"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          {/* Top-deck shutter dial */}
          <path
            d="M23 8V6.25C23 5.56 23.56 5 24.25 5H27.75C28.44 5 29 5.56 29 6.25V8"
            fill="#e8e9e6"
            stroke="#111111"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          {/* Rangefinder camera body */}
          <rect
            x="3"
            y="8"
            width="30"
            height="22"
            rx="4.5"
            fill="#f5f5f3"
            stroke="#111111"
            strokeWidth="1.5"
          />
          {/* Optical viewfinder window */}
          <rect
            x="6.75"
            y="11.75"
            width="5.5"
            height="3.5"
            rx="1"
            fill="#e8e9e6"
            stroke="#111111"
            strokeWidth="1.5"
          />
          {/* Precision rangefinder lens assembly */}
          <circle
            cx="20.5"
            cy="19.25"
            r="7"
            fill="#e8e9e6"
            stroke="#111111"
            strokeWidth="1.5"
          />
          <circle
            cx="20.5"
            cy="19.25"
            r="3.5"
            fill="#f5f5f3"
            stroke="#111111"
            strokeWidth="1.5"
          />
          <circle cx="20.5" cy="19.25" r="1.15" fill="#111111" />
          {/* Single terracotta REC / shutter tally dot */}
          <circle cx="8.5" cy="24.5" r="1.85" fill="#e54d2e" />
        </svg>
      )

    case 'custom':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 36 36"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          {/* Modular 4-key controller frame */}
          <rect
            x="3"
            y="3"
            width="30"
            height="30"
            rx="5"
            fill="#e8e9e6"
            stroke="#111111"
            strokeWidth="1.5"
          />
          {/* Top-left tactile key */}
          <rect
            x="6.5"
            y="6.5"
            width="10.25"
            height="10.25"
            rx="2"
            fill="#f5f5f3"
            stroke="#111111"
            strokeWidth="1.5"
          />
          <circle cx="11.625" cy="11.625" r="1.25" fill="#111111" />
          {/* Top-right tactile key */}
          <rect
            x="19.25"
            y="6.5"
            width="10.25"
            height="10.25"
            rx="2"
            fill="#f5f5f3"
            stroke="#111111"
            strokeWidth="1.5"
          />
          <line
            x1="22.375"
            y1="11.625"
            x2="26.375"
            y2="11.625"
            stroke="#111111"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          {/* Bottom-left tactile key */}
          <rect
            x="6.5"
            y="19.25"
            width="10.25"
            height="10.25"
            rx="2"
            fill="#f5f5f3"
            stroke="#111111"
            strokeWidth="1.5"
          />
          <path
            d="M11.625 22.375V26.375M9.625 24.375H13.625"
            stroke="#111111"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          {/* Bottom-right active terracotta function key */}
          <rect
            x="19.25"
            y="19.25"
            width="10.25"
            height="10.25"
            rx="2"
            fill="#e54d2e"
            stroke="#111111"
            strokeWidth="1.5"
          />
          <circle cx="24.375" cy="24.375" r="1.35" fill="#f5f5f3" />
        </svg>
      )

    case 'server':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 36 36"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          {/* Compact desktop compute tower */}
          <rect
            x="6.5"
            y="3.5"
            width="23"
            height="27"
            rx="4"
            fill="#f5f5f3"
            stroke="#111111"
            strokeWidth="1.5"
          />
          {/* Machined chassis feet */}
          <rect x="9.5" y="30.5" width="3.5" height="2" rx="0.75" fill="#111111" />
          <rect x="23" y="30.5" width="3.5" height="2" rx="0.75" fill="#111111" />
          {/* Front-panel compute bay */}
          <rect
            x="10"
            y="7.25"
            width="16"
            height="6.5"
            rx="1.5"
            fill="#e8e9e6"
            stroke="#111111"
            strokeWidth="1.5"
          />
          <line
            x1="12.5"
            y1="10.5"
            x2="19.25"
            y2="10.5"
            stroke="#111111"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          {/* Single terracotta power / status LED */}
          <circle cx="23" cy="10.5" r="1.5" fill="#e54d2e" />
          {/* Precision milled ventilation slots */}
          <path
            d="M10.5 18.25H25.5M10.5 22H25.5M10.5 25.75H25.5"
            stroke="#111111"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      )

    case 'key':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 36 36"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          {/* Hardware ownership keycard body */}
          <rect
            x="3"
            y="7.5"
            width="30"
            height="21"
            rx="4"
            fill="#f5f5f3"
            stroke="#111111"
            strokeWidth="1.5"
          />
          {/* Lanyard slot cutout */}
          <rect
            x="6.25"
            y="14.25"
            width="2.5"
            height="7.5"
            rx="1.25"
            fill="#e8e9e6"
            stroke="#111111"
            strokeWidth="1.5"
          />
          {/* Contact chip module */}
          <rect
            x="12"
            y="13"
            width="8.5"
            height="10"
            rx="1.75"
            fill="#e8e9e6"
            stroke="#111111"
            strokeWidth="1.5"
          />
          <path
            d="M12 18H20.5M16.25 13V18"
            stroke="#111111"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          {/* Minimal serial alignment marks */}
          <path
            d="M23.75 14.5H29M23.75 18H27.25"
            stroke="#111111"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          {/* Single terracotta ownership seal dot */}
          <circle cx="27.25" cy="22.5" r="2" fill="#e54d2e" />
        </svg>
      )
  }
}
