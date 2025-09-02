import type React from "react"
export function ShieldIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden {...props}>
      <path d="M12 3l7 3v6c0 5-3.5 8-7 9-3.5-1-7-4-7-9V6l7-3Z" className="stroke-current" strokeWidth="1.5" />
      <path
        d="M9 12l2 2 4-4"
        className="stroke-current"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
export function CpuIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden {...props}>
      <rect x="7" y="7" width="10" height="10" rx="2" className="stroke-current" strokeWidth="1.5" />
      <path
        d="M12 3v4M12 17v4M3 12h4M17 12h4M7 3v4M17 3v4M7 17v4M17 17v4"
        className="stroke-current"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  )
}
export function HomeIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden {...props}>
      <path
        d="M3 11l9-7 9 7"
        className="stroke-current"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M5 10v10h14V10"
        className="stroke-current"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
export function FingerprintIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden {...props}>
      <path d="M12 2c4 0 7 3 7 7" className="stroke-current" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M12 4c-3 0-5 2-5 5" className="stroke-current" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M12 8c-1.5 0-3 1.2-3 3" className="stroke-current" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M12 10c1 0 2 1 2 2" className="stroke-current" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M12 12c0 3-1 6-3 8" className="stroke-current" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M14 12c0 4-1 7-2 9" className="stroke-current" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}
