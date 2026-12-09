export type PlatformBrandId =
  | 'square'
  | 'stripe'
  | 'website'
  | 'google'
  | 'instagram'
  | 'tiktok'
  | 'gmail'
  | 'quickbooks'
  | 'twilio'
  | 'meta'

export function PlatformBrandLogo({ brand, size = 26 }: { brand: PlatformBrandId; size?: number }) {
  switch (brand) {
    case 'square':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect width="32" height="32" rx="7" fill="#111111" />
          <rect x="6.5" y="6.5" width="19" height="19" rx="4.2" stroke="#FFFFFF" strokeWidth="2.8" />
          <rect x="12.5" y="12.5" width="7" height="7" rx="1.4" fill="#FFFFFF" />
        </svg>
      )
    case 'stripe':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect width="32" height="32" rx="7" fill="#635BFF" />
          <path
            d="M15.1 12.6c0-.85.7-1.18 1.86-1.18 1.66 0 3.76.5 5.42 1.4V8.5c-1.82-.72-3.62-1-5.42-1-4.43 0-7.38 2.31-7.38 6.18 0 6.02 8.29 5.06 8.29 7.66 0 1-.87 1.32-2.09 1.32-1.81 0-4.13-.74-5.96-1.75v4.39c2.03.87 4.08 1.24 5.96 1.24 4.54 0 7.66-2.25 7.66-6.16-.02-6.5-8.34-5.35-8.34-7.78Z"
            fill="#FFFFFF"
          />
        </svg>
      )
    case 'google':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect width="32" height="32" rx="7" fill="#FFFFFF" stroke="#E5DFD5" strokeWidth="1" />
          <path
            d="M24.8 16.2c0-.65-.06-1.28-.17-1.88H16v3.56h4.94a4.23 4.23 0 0 1-1.83 2.77v2.3h2.96c1.73-1.6 2.73-3.95 2.73-6.75Z"
            fill="#4285F4"
          />
          <path
            d="M16 25.15c2.48 0 4.56-.82 6.07-2.2l-2.96-2.3c-.82.55-1.87.88-3.11.88-2.4 0-4.43-1.62-5.15-3.8H7.8v2.37a9.16 9.16 0 0 0 8.2 5.05Z"
            fill="#34A853"
          />
          <path
            d="M10.85 17.73a5.52 5.52 0 0 1 0-3.46V11.9H7.8a9.17 9.17 0 0 0 0 8.2l3.05-2.37Z"
            fill="#FBBC05"
          />
          <path
            d="M16 10.47c1.35 0 2.56.46 3.51 1.38l2.63-2.63A9.14 9.14 0 0 0 7.8 11.9l3.05 2.37c.72-2.18 2.75-3.8 5.15-3.8Z"
            fill="#EA4335"
          />
        </svg>
      )
    case 'instagram':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="igGrad" x1="3" y1="29" x2="29" y2="3" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FEDA75" />
              <stop offset="30%" stopColor="#FA7E1E" />
              <stop offset="62%" stopColor="#D62976" />
              <stop offset="100%" stopColor="#4F5BD5" />
            </linearGradient>
          </defs>
          <rect width="32" height="32" rx="7" fill="url(#igGrad)" />
          <rect x="7" y="7" width="18" height="18" rx="5.2" stroke="#FFFFFF" strokeWidth="2.2" />
          <circle cx="16" cy="16" r="4.3" stroke="#FFFFFF" strokeWidth="2.2" />
          <circle cx="21.4" cy="10.6" r="1.35" fill="#FFFFFF" />
        </svg>
      )
    case 'tiktok':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect width="32" height="32" rx="7" fill="#0B0B0F" />
          <path
            d="M18.9 8.2c.8 1.5 2.1 2.4 3.8 2.6v3.1a6.9 6.9 0 0 1-3.8-1.2v5.9a5.4 5.4 0 1 1-5.4-5.4c.35 0 .7.04 1.03.11v3.2a2.3 2.3 0 1 0 1.47 2.15V8.2h2.9Z"
            fill="#25F4EE"
            transform="translate(-1,-0.8)"
          />
          <path
            d="M18.9 8.2c.8 1.5 2.1 2.4 3.8 2.6v3.1a6.9 6.9 0 0 1-3.8-1.2v5.9a5.4 5.4 0 1 1-5.4-5.4c.35 0 .7.04 1.03.11v3.2a2.3 2.3 0 1 0 1.47 2.15V8.2h2.9Z"
            fill="#FE2C55"
            transform="translate(1,0.8)"
          />
          <path
            d="M18.9 8.2c.8 1.5 2.1 2.4 3.8 2.6v3.1a6.9 6.9 0 0 1-3.8-1.2v5.9a5.4 5.4 0 1 1-5.4-5.4c.35 0 .7.04 1.03.11v3.2a2.3 2.3 0 1 0 1.47 2.15V8.2h2.9Z"
            fill="#FFFFFF"
          />
        </svg>
      )
    case 'gmail':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect width="32" height="32" rx="7" fill="#FFFFFF" stroke="#E5DFD5" strokeWidth="1" />
          <path d="M7 11.2V22.5h3.6v-7.1L16 19.3l5.4-3.9v7.1H25V11.2l-9 6.4-9-6.4Z" fill="#EA4335" />
          <path d="M7 11.2V22.5h3.6v-7.1L7 12.8v-1.6Z" fill="#4285F4" />
          <path d="M25 11.2V22.5h-3.6v-7.1l3.6-2.6v-1.6Z" fill="#34A853" />
          <path d="M21.4 15.4 25 12.8V11c0-1.1-1.2-1.7-2.1-1.1l-1.5 1.1v4.4Z" fill="#FBBC04" />
          <path d="M10.6 15.4 7 12.8V11c0-1.1 1.2-1.7 2.1-1.1l1.5 1.1v4.4Z" fill="#C5221F" />
        </svg>
      )
    case 'quickbooks':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect width="32" height="32" rx="7" fill="#2CA01C" />
          <path
            d="M12.2 11.5a4.5 4.5 0 1 0 0 9h1.3v-2.4h-1.3a2.1 2.1 0 1 1 0-4.2h1.2v8.9h2.4V11.5h-3.6Zm7.6 0h-1.3v2.4h1.3a2.1 2.1 0 1 1 0 4.2h-1.2V9.2h-2.4v11.3h3.6a4.5 4.5 0 1 0 0-9Z"
            fill="#FFFFFF"
          />
        </svg>
      )
    case 'twilio':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect width="32" height="32" rx="7" fill="#F22F46" />
          <circle cx="16" cy="16" r="8.5" stroke="#FFFFFF" strokeWidth="2.3" />
          <circle cx="13.2" cy="13.2" r="1.8" fill="#FFFFFF" />
          <circle cx="18.8" cy="13.2" r="1.8" fill="#FFFFFF" />
          <circle cx="13.2" cy="18.8" r="1.8" fill="#FFFFFF" />
          <circle cx="18.8" cy="18.8" r="1.8" fill="#FFFFFF" />
        </svg>
      )
    case 'meta':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect width="32" height="32" rx="7" fill="#0866FF" />
          <path
            d="M9.6 20.6c-1.9 0-3-1.4-3-3.5 0-3.1 2.2-6.1 4.8-6.1 1.6 0 2.9 1 4.6 3.5 1.7-2.5 3-3.5 4.6-3.5 2.6 0 4.8 3 4.8 6.1 0 2.1-1.1 3.5-3 3.5-1.6 0-2.8-1-4.6-3.7l-1.8-2.7-1.8 2.7c-1.8 2.7-3 3.7-4.6 3.7Z"
            stroke="#FFFFFF"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )
    case 'website':
    default:
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect width="32" height="32" rx="7" fill="#1C1917" />
          <rect x="6.5" y="7.5" width="19" height="17" rx="2.5" stroke="#E8D8BE" strokeWidth="1.9" />
          <path d="M6.5 12.2h19" stroke="#E8D8BE" strokeWidth="1.6" />
          <circle cx="9.8" cy="9.9" r="0.9" fill="#D97757" />
          <circle cx="12.8" cy="9.9" r="0.9" fill="#E8D8BE" />
          <path d="M10.5 16.5h11M10.5 20h6.5" stroke="#4ADE80" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      )
  }
}

export function MerlinEmblem({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 28 28" fill="none" aria-hidden="true">
      <path d="M4 22.5h20" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path
        d="M7.5 22.5 14 4.5c1.1 3.2 2.4 6.5 6.5 18"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
        fill="currentColor"
        fillOpacity="0.12"
      />
      <path d="M14 4.5c2.2-1 3.8-.5 5.2.8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M9.6 18.6h8.8" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      <path
        d="M14 10.6l.65 1.85 1.85.65-1.85.65L14 15.6l-.65-1.85-1.85-.65 1.85-.65L14 10.6Z"
        fill="currentColor"
      />
    </svg>
  )
}
