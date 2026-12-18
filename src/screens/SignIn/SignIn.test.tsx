import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { SignIn } from './SignIn.tsx'
import { roleForEmail } from './roleForEmail.ts'
import { hrSignInEmail, signIn, signInEmpty } from '../../mocks/signIn.ts'

const signInButton = () => screen.getByRole('button', { name: 'Sign in' })

describe('roleForEmail (Q3)', () => {
  it('donne le rôle RH aux e-mails contenant « anita », quelle que soit la casse', () => {
    expect(roleForEmail(hrSignInEmail)).toBe('hr')
    expect(roleForEmail('ANITA@orbitlabs.in')).toBe('hr')
    expect(roleForEmail('priya.nair@orbitlabs.in')).toBe('employee')
  })
})

describe('SignIn', () => {
  it('compose le panneau de marque et le formulaire prérempli de la maquette 24:684', () => {
    render(<SignIn data={signIn} onSignIn={vi.fn()} />)
    expect(screen.getByText(signIn.brand.title)).toBeInTheDocument()
    expect(screen.getByText(signIn.brand.lead)).toBeInTheDocument()
    expect(screen.getByText('© 2026 Cadence')).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 1, name: 'Welcome back' })).toBeInTheDocument()
    expect(screen.getByRole('textbox', { name: 'Work email' })).toHaveValue('priya.nair@orbitlabs.in')
    expect(screen.getByLabelText('Password')).toHaveValue('calm-place')
    expect(screen.getByRole('checkbox', { name: 'Keep me signed in' })).toBeChecked()
  })

  it('connecte Priya à l’espace employé', () => {
    const onSignIn = vi.fn()
    render(<SignIn data={signIn} onSignIn={onSignIn} />)
    fireEvent.click(signInButton())
    expect(onSignIn).toHaveBeenCalledWith({
      email: 'priya.nair@orbitlabs.in',
      password: 'calm-place',
      remember: true,
      role: 'employee',
    })
  })

  it('connecte un e-mail contenant « anita » à l’espace RH', () => {
    const onSignIn = vi.fn()
    render(<SignIn data={signIn} onSignIn={onSignIn} />)
    fireEvent.change(screen.getByRole('textbox', { name: 'Work email' }), { target: { value: hrSignInEmail } })
    fireEvent.click(signInButton())
    expect(onSignIn).toHaveBeenCalledWith(expect.objectContaining({ email: hrSignInEmail, role: 'hr' }))
  })

  it('ne connecte personne tant que le formulaire est invalide', () => {
    const onSignIn = vi.fn()
    render(<SignIn data={signInEmpty} onSignIn={onSignIn} />)
    fireEvent.click(signInButton())
    expect(onSignIn).not.toHaveBeenCalled()
    expect(screen.getByText('Enter your work email.')).toBeInTheDocument()
  })
})
