/* Tipos para los nombres de los íconos */
export type IconName =
  | 'arrow'
  | 'barbell'
  | 'calendar'
  | 'check'
  | 'clock'
  | 'coach'
  | 'instagram'
  | 'map'
  | 'menu'
  | 'play'
  | 'user'
  | 'whatsapp'
  | 'x'

/* Rutas para cada ícono */
const ICON_PATHS: Record<IconName, React.ReactNode> = {
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  barbell: <path d="M6 7v10M3.5 9v6M18 7v10M20.5 9v6M6 12h12" />,
  calendar: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M16 3v4M8 3v4M3 10h18" />
    </>
  ),
  check: <path d="m5 12 4 4L19 6" />,
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  coach: (
    <>
      <circle cx="12" cy="7" r="3" />
      <path d="M6 21v-3a6 6 0 0 1 12 0v3M4 10l3 3M20 10l-3 3" />
    </>
  ),
  instagram: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <path d="M17.5 6.5h.01" />
    </>
  ),
  map: (
    <>
      <path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3V6Z" />
      <path d="M9 3v15M15 6v15" />
    </>
  ),
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  play: <path d="m9 7 8 5-8 5V7Z" />,
  user: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21a8 8 0 0 1 16 0" />
    </>
  ),
  whatsapp: (
    <>
      <path d="M20 11.5a8.4 8.4 0 0 1-9 8.4 8.5 8.5 0 0 1-3.7-1.2L3 20l1.3-4.1A8.5 8.5 0 1 1 20 11.5Z" />
      <path d="M8.3 8c.3 3 2 4.7 4.9 5.7" />
    </>
  ),
  x: <path d="m6 6 12 12M18 6 6 18" />,
}

/* Componente para renderizar íconos */
export function Icon({ name, size = 22 }: { name: IconName; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {ICON_PATHS[name]}
    </svg>
  )
}