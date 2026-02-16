import React from 'react'

type IconProps = React.SVGProps<SVGSVGElement> & {
  size?: number
}

function baseProps(size: number) {
  return {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    xmlns: 'http://www.w3.org/2000/svg',
    stroke: 'currentColor',
    strokeWidth: 2,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  }
}

export function ArrowUpRightIcon({ size = 16, ...props }: IconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <path d="M7 17L17 7" />
      <path d="M7 7H17V17" />
    </svg>
  )
}

export function MailIcon({ size = 16, ...props }: IconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 7L12 13L21 7" />
    </svg>
  )
}

export function PhoneIcon({ size = 16, ...props }: IconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <path d="M22 16.9V21C22 21.6 21.6 22 21 22C10.5 22 2 13.5 2 3C2 2.4 2.4 2 3 2H7.1C7.6 2 8 2.4 8 2.9C8 4.3 8.2 5.7 8.7 7.1C8.8 7.5 8.7 7.9 8.4 8.2L6 10.6C7.5 13.6 10.4 16.5 13.4 18L15.8 15.6C16.1 15.3 16.5 15.2 16.9 15.3C18.3 15.8 19.7 16 21.1 16C21.6 16 22 16.4 22 16.9Z" />
    </svg>
  )
}

export function InstagramIcon({ size = 16, ...props }: IconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function UsersIcon({ size = 18, ...props }: IconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <path d="M16 21V19C16 17.3 14.7 16 13 16H5C3.3 16 2 17.3 2 19V21" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21V19C22 17.6 21.1 16.4 19.8 16" />
      <path d="M16 3.1C17.3 3.6 18.2 4.8 18.2 6.2C18.2 7.6 17.3 8.8 16 9.3" />
    </svg>
  )
}

export function BarChartIcon({ size = 18, ...props }: IconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <path d="M3 3V21H21" />
      <path d="M8 17V12" />
      <path d="M12 17V8" />
      <path d="M16 17V5" />
    </svg>
  )
}

export function GaugeIcon({ size = 18, ...props }: IconProps) {
  return (
    <svg {...baseProps(size)} {...props}>
      <path d="M12 14L16 10" />
      <path d="M20.4 16A8 8 0 1 0 3.6 16" />
      <path d="M6 16H6.01" />
      <path d="M18 16H18.01" />
      <path d="M12 6V6.01" />
    </svg>
  )
}
