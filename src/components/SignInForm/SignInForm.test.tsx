import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { SignInForm } from './SignInForm.tsx'

const email = () => screen.getByRole('textbox', { name: 'Work email' })
const password = () => screen.getByLabelText('Password')
const submit = () => fireEvent.click(screen.getByRole('button', { name: 'Sign in' }))

describe('SignInForm', () => {
  it('affiche titres, champs, options, actions et mention de la maquette 24:698', () => {
    render(<SignInForm onSubmit={vi.fn()} defaultEmail="priya.nair@orbitlabs.in" defaultPassword="secret" defaultRemember />)
    expect(screen.getByRole('form', { name: 'Welcome back' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 1, name: 'Welcome back' })).toBeInTheDocument()
    expect(screen.getByText('Sign in with your work email to continue.')).toBeInTheDocument()
    expect(email()).toHaveValue('priya.nair@orbitlabs.in')
    expect(email()).toHaveAttribute('type', 'email')
    expect(password()).toHaveAttribute('type', 'password')
    expect(screen.getByRole('checkbox', { name: 'Keep me signed in' })).toBeChecked()
    expect(screen.getByRole('button', { name: 'Forgot password?' })).toBeInTheDocument()
    expect(screen.getByText('or')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Continue with company SSO' })).toBeInTheDocument()
    expect(screen.getByText('New to Cadence? Ask your HR admin for an invite.')).toBeInTheDocument()
  })

  it('envoie l’e-mail sans espaces, le mot de passe et la case « Keep me signed in »', () => {
    const onSubmit = vi.fn()
    render(<SignInForm onSubmit={onSubmit} />)
    fireEvent.change(email(), { target: { value: '  priya.nair@orbitlabs.in ' } })
    fireEvent.change(password(), { target: { value: 'calm-place' } })
    fireEvent.click(screen.getByRole('checkbox', { name: 'Keep me signed in' }))
    submit()
    expect(onSubmit).toHaveBeenCalledWith({ email: 'priya.nair@orbitlabs.in', password: 'calm-place', remember: true })
  })

  it('bloque l’envoi d’un formulaire vide, signale les champs et place le focus sur le premier', () => {
    const onSubmit = vi.fn()
    render(<SignInForm onSubmit={onSubmit} />)
    submit()
    expect(onSubmit).not.toHaveBeenCalled()
    expect(email()).toHaveAttribute('aria-invalid', 'true')
    expect(email()).toHaveAccessibleDescription('Enter your work email.')
    expect(password()).toHaveAccessibleDescription('Enter your password.')
    expect(email()).toHaveFocus()
  })

  it('refuse un e-mail mal formé et efface l’erreur à la saisie', () => {
    const onSubmit = vi.fn()
    render(<SignInForm onSubmit={onSubmit} defaultPassword="calm-place" />)
    fireEvent.change(email(), { target: { value: 'priya.nair' } })
    submit()
    expect(onSubmit).not.toHaveBeenCalled()
    expect(email()).toHaveAccessibleDescription('Enter a valid email address.')

    fireEvent.change(email(), { target: { value: 'priya.nair@orbitlabs.in' } })
    expect(email()).not.toHaveAttribute('aria-invalid')
    expect(screen.queryByText('Enter a valid email address.')).not.toBeInTheDocument()
  })

  it('place le focus sur le mot de passe quand seul celui-ci manque', () => {
    render(<SignInForm onSubmit={vi.fn()} defaultEmail="priya.nair@orbitlabs.in" />)
    submit()
    expect(password()).toHaveFocus()
    expect(email()).not.toHaveAttribute('aria-invalid')
  })

  it('affiche ou masque le mot de passe avec le bouton « eye »', () => {
    render(<SignInForm onSubmit={vi.fn()} defaultPassword="calm-place" />)
    fireEvent.click(screen.getByRole('button', { name: 'Show password' }))
    expect(password()).toHaveAttribute('type', 'text')
  })

  it('laisse SSO et « Forgot password? » inertes sans gestionnaire (Q8)', () => {
    const onSubmit = vi.fn()
    render(<SignInForm onSubmit={onSubmit} />)
    const sso = screen.getByRole('button', { name: 'Continue with company SSO' })
    expect(sso).toHaveAttribute('title', 'Non maquetté')
    expect(sso).toHaveAttribute('type', 'button')
    expect(screen.getByRole('button', { name: 'Forgot password?' }).parentElement).toHaveAttribute('title', 'Non maquetté')
    fireEvent.click(sso)
    expect(onSubmit).not.toHaveBeenCalled()
  })

  it('appelle les gestionnaires SSO et « Forgot password? » quand ils sont fournis', () => {
    const onSso = vi.fn()
    const onForgotPassword = vi.fn()
    render(<SignInForm onSubmit={vi.fn()} onSso={onSso} onForgotPassword={onForgotPassword} />)
    fireEvent.click(screen.getByRole('button', { name: 'Continue with company SSO' }))
    fireEvent.click(screen.getByRole('button', { name: 'Forgot password?' }))
    expect(onSso).toHaveBeenCalledOnce()
    expect(onForgotPassword).toHaveBeenCalledOnce()
    expect(screen.getByRole('button', { name: 'Continue with company SSO' })).not.toHaveAttribute('title')
  })
})
