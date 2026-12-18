export type SignInRole = 'employee' | 'hr'

/** Q3 : un e-mail contenant « anita » ouvre l'espace RH ; tout autre e-mail, l'espace employé. */
export function roleForEmail(email: string): SignInRole {
  return email.toLowerCase().includes('anita') ? 'hr' : 'employee'
}
