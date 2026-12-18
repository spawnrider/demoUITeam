import { describe, expect, it } from 'vitest'
import { formatLeavePeriod } from './formatLeavePeriod.ts'
import { frameGroups, parseHash, spaceOf } from './routes.ts'

describe('parseHash', () => {
  it('mène l’adresse vide et #/dashboard au dashboard', () => {
    expect(parseHash('')).toEqual({ screen: 'dashboard' })
    expect(parseHash('#/')).toEqual({ screen: 'dashboard' })
    expect(parseHash('#/dashboard')).toEqual({ screen: 'dashboard' })
  })

  it('lit les états de My Leave et de Apply for leave, et ignore les états inconnus', () => {
    expect(parseHash('#/leave')).toMatchObject({ screen: 'my-leave', state: undefined })
    expect(parseHash('#/leave?state=empty')).toMatchObject({ screen: 'my-leave', state: 'empty' })
    expect(parseHash('#/leave?state=loading')).toMatchObject({ screen: 'my-leave', state: 'loading' })
    expect(parseHash('#/leave?state=toast')).toMatchObject({ screen: 'my-leave', state: 'toast' })
    expect(parseHash('#/leave?state=other')).toMatchObject({ screen: 'my-leave', state: undefined })
    expect(parseHash('#/leave/apply?state=error')).toMatchObject({ screen: 'apply-for-leave', state: 'error' })
    expect(parseHash('#/leave/apply/')).toMatchObject({ screen: 'apply-for-leave', state: undefined })
  })

  it('lit la mise en page forcée par ?view= (Q4) et ignore les valeurs inconnues', () => {
    expect(parseHash('#/leave?view=mobile')).toEqual({ screen: 'my-leave', state: undefined, view: 'mobile' })
    expect(parseHash('#/leave/apply?state=error&view=desktop')).toEqual({ screen: 'apply-for-leave', state: 'error', view: 'desktop' })
    expect(parseHash('#/leave?view=tablet')).toEqual({ screen: 'my-leave', state: undefined, view: undefined })
  })

  it('lit les routes RH et Sign in', () => {
    expect(parseHash('#/sign-in')).toEqual({ screen: 'sign-in' })
    expect(parseHash('#/hr/leave')).toEqual({ screen: 'leave-overview', state: undefined })
    expect(parseHash('#/hr/leave?state=toast')).toEqual({ screen: 'leave-overview', state: 'toast' })
    expect(parseHash('#/hr/leave/requests')).toEqual({ screen: 'all-leave-requests', request: undefined })
    expect(parseHash('#/hr/leave/requests?request=meera-earned-dec-21')).toEqual({
      screen: 'all-leave-requests',
      request: 'meera-earned-dec-21',
    })
    expect(parseHash('#/hr/calendar')).toEqual({ screen: 'team-calendar' })
    expect(parseHash('#/hr/leave/balances')).toEqual({ screen: 'leave-balances' })
    expect(parseHash('#/hr/leave/policy')).toEqual({ screen: 'leave-policy' })
    expect(parseHash('#/hr/employees')).toEqual({ screen: 'employees' })
  })

  it('mène les entrées sans écran à la page non maquettée, dans leur espace (Q1)', () => {
    expect(parseHash('#/documents')).toEqual({ screen: 'not-designed', title: 'Documents', active: 'documents', space: 'employee' })
    expect(parseHash('#/hr/payroll')).toEqual({ screen: 'not-designed', title: 'Payroll', active: 'payroll', space: 'hr' })
    expect(parseHash('#/unknown')).toEqual({ screen: 'not-designed', title: 'Page not found', space: 'employee' })
    expect(parseHash('#/hr/unknown')).toEqual({ screen: 'not-designed', title: 'Page not found', space: 'hr' })
  })

  it('range chaque route dans l’espace Employé ou RH', () => {
    expect(spaceOf(parseHash('#/leave'))).toBe('employee')
    expect(spaceOf(parseHash('#/sign-in'))).toBe('employee')
    expect(spaceOf(parseHash('#/hr/calendar'))).toBe('hr')
    expect(spaceOf(parseHash('#/hr/settings'))).toBe('hr')
  })

  it('liste les 19 frames de la page Screens, plus le dashboard livré, chacune vers un écran maquetté', () => {
    const frames = frameGroups.flatMap((group) => group.frames)
    expect(frames).toHaveLength(20)
    expect(new Set(frames.map((frame) => frame.node)).size).toBe(20)
    for (const frame of frames) expect(parseHash(frame.href).screen).not.toBe('not-designed')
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
