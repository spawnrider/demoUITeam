import type { ReactElement } from 'react'

// icon/cal 0:701 et icon/calc 17:569 : même tracé (calendrier coché).
const calendarCheck = (
  <>
    <rect x="3" y="4" width="18" height="18" rx="2" />
    <path d="M16 2v4M8 2v4M3 10h18m-11 5 2 2 4-4" />
  </>
)

// Glyphes du .fig (page Screens), ramenés sur une grille 24 × 24 avec un trait de 2 :
// à 20 / 18 / 16 / 14 px, on retrouve les traits 1.67 / 1.5 / 1.33 / 1.17 de la maquette.
export const glyphs = {
  // icon/grid 0:694
  grid: (
    <>
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
    </>
  ),
  // icon/cal 0:701
  calendar: calendarCheck,
  // icon/cal 5:115 (16) : calendrier sans coche des champs de date (UIT-23)
  'calendar-blank': (
    <>
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <path d="M16 2v4M8 2v4M3 10h18" />
    </>
  ),
  // icon/clock 0:706 (20) · 24:822 (18)
  clock: (
    <>
      <circle cx="12" cy="12" r="10" />
      <path d="M12 6v6l4 2" />
    </>
  ),
  // icon/wallet 0:711
  wallet: (
    <>
      <path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1" />
      <path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4" />
    </>
  ),
  // icon/file 0:716
  file: (
    <>
      <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
      <path d="M14 2v4a2 2 0 0 0 2 2h4" />
    </>
  ),
  // icon/help 0:722
  help: (
    <>
      <circle cx="12" cy="12" r="10" />
      <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3M12 17h.01" />
    </>
  ),
  // icon/chev 0:732
  'chevron-down': <path d="m6 9 6 6 6-6" />,
  // icon/search 24:788
  search: (
    <>
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.3-4.3" />
    </>
  ),
  // icon/bell 24:795, sans le point de notification 24:798 (porté par NotificationButton)
  bell: (
    <>
      <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
      <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
    </>
  ),
  // icon/plus 24:809 (16) · 24:815 (18)
  plus: <path d="M5 12h14M12 5v14" />,
  // icon/down 24:830
  download: <path d="M12 3v12m-5-5 5 5 5-5M5 21h14" />,
  // icon/user 24:837
  user: (
    <>
      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </>
  ),
  // icon/users 0:125
  users: (
    <>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
    </>
  ),
  // icon/chart 0:147
  chart: <path d="M3 3v18h18M18 17V9m-5 8V5m-5 12v-3" />,
  // icon/sliders 0:152
  sliders: <path d="M21 4h-7m-4 0H3m18 8h-9m-4 0H3m18 8h-5m-4 0H3M14 2v4m-6 4v4m8 4v4" />,
  // icon/calc 17:569 (onglet mobile Leave)
  'calendar-check': calendarCheck,
  // icon/check 5:171 (12) · 6:193 (14)
  check: <path d="M20 6 9 17l-5-5" />,
  // icon/x 6:197 (14)
  x: <path d="M18 6 6 18M6 6l12 12" />,
  // icon/info 5:130
  info: (
    <>
      <circle cx="12" cy="12" r="10" />
      <path d="M12 16v-4m0-4h.01" />
    </>
  ),
  // icon/warn 9:510
  warning: (
    <>
      <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" />
      <path d="M12 9v4m0 4h.01" />
    </>
  ),
  // icon/clip 5:139
  paperclip: (
    <path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48" />
  ),
  // icon/mail 24:705
  mail: (
    <>
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-10 6L2 7" />
    </>
  ),
  // icon/lock 24:712
  lock: (
    <>
      <rect x="3" y="11" width="18" height="11" rx="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </>
  ),
  // icon/eye 24:716
  eye: (
    <>
      <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
      <circle cx="12" cy="12" r="3" />
    </>
  ),
  // icon/left 10:404
  'chevron-left': <path d="m15 18-6-6 6-6" />,
  // icon/right 10:409
  'chevron-right': <path d="m9 18 6-6-6-6" />,
  // icon/cal 9:268 (état vide, 24) : calendrier sans coche
  'calendar-empty': (
    <>
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <path d="M16 2v4M8 2v4M3 10h18" />
    </>
  ),
} satisfies Record<string, ReactElement>

export type IconName = keyof typeof glyphs

export const iconNames = Object.keys(glyphs) as IconName[]
