import { describe, expect, it } from 'vitest'
import { formatLeavePeriod } from './formatLeavePeriod.ts'
import { parseHash } from './routes.ts'

describe('parseHash', () => {
  it('mène l’adresse vide et #/dashboard au dashboard', () => {
    expect(parseHash('')).toEqual({ screen: 'dashboard' })
    expect(parseHash('#/')).toEqual({ screen: 'dashboard' })
    expect(parseHash('#/dashboard')).toEqual({ screen: 'dashboard' })
  })

  it('lit les états de My Leave et de Apply for leave, et ignore les états inconnus', () => {
    expect(parseHash('#/leave')).toEqual({ screen: 'my-leave', state: undefined })
    expect(parseHash('#/leave?state=empty')).toEqual({ screen: 'my-leave', state: 'empty' })
    expect(parseHash('#/leave?state=loading')).toEqual({ screen: 'my-leave', state: 'loading' })
    expect(parseHash('#/leave?state=toast')).toEqual({ screen: 'my-leave', state: 'toast' })
    expect(parseHash('#/leave?state=other')).toEqual({ screen: 'my-leave', state: undefined })
    expect(parseHash('#/leave/apply?state=error')).toEqual({ screen: 'apply-for-leave', state: 'error' })
    expect(parseHash('#/leave/apply/')).toEqual({ screen: 'apply-for-leave', state: undefined })
  })

  it('mène les entrées sans écran à la page non maquettée (Q1)', () => {
    expect(parseHash('#/documents')).toEqual({ screen: 'not-designed', title: 'Documents', active: 'documents', reason: 'not-designed' })
    expect(parseHash('#/hr/calendar')).toMatchObject({ screen: 'not-designed', title: 'Team calendar', reason: 'not-integrated' })
    expect(parseHash('#/unknown')).toMatchObject({ screen: 'not-designed', title: 'Page not found' })
  })
})

describe('formatLeavePeriod', () => {
  it('reprend le format de « My applications »', () => {
    expect(formatLeavePeriod('2026-12-28', '2026-12-29')).toBe('28–29 Dec 2026')
    expect(formatLeavePeriod('2026-12-02', '2026-12-02')).toBe('02 Dec 2026')
    expect(formatLeavePeriod('2026-11-30', '2026-12-02')).toBe('30 Nov – 02 Dec 2026')
    expect(formatLeavePeriod('2026-12-28', '2027-01-08')).toBe('28 Dec 2026 – 08 Jan 2027')
  })
})
