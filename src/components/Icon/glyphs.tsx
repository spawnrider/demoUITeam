import type { ReactElement } from 'react'

// Glyphes du .fig (page Screens), ramenés sur une grille 24 × 24 avec un trait de 2 :
// à 20 / 18 / 16 px, on retrouve les traits 1.67 / 1.5 / 1.33 de la maquette.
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
  calendar: (
    <>
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <path d="M16 2v4M8 2v4M3 10h18m-11 5 2 2 4-4" />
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
} satisfies Record<string, ReactElement>

export type IconName = keyof typeof glyphs

export const iconNames = Object.keys(glyphs) as IconName[]
