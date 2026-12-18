/* Données mockées de l'écran HR / Leave balances (10:545), sans backend : les 8 employés de la
 * maquette, complétés jusqu'aux 62 annoncés par la pagination (Q8). */
import { hrUser } from '../components/Sidebar/hrNav.ts'
import type { EmployeeBalance, LeaveBalancesData, YearBalance } from '../screens/LeaveBalances/LeaveBalances.tsx'

const balance = (casual: number, sick: number, earned: number, unpaidTaken: number): YearBalance => ({
  remaining: { casual, sick, earned },
  unpaidTaken,
})

/** Lignes 10:644 à 10:907, dans l'ordre de la maquette (soldes 2026). */
const designed: [name: string, initials: string, department: string, YearBalance][] = [
  ['Priya Nair', 'PN', 'Design', balance(8, 5, 14, 2)],
  ['Arjun Deshmukh', 'AD', 'Engineering', balance(10, 3, 16, 0)],
  ['Meera Iyer', 'MI', 'Finance', balance(6, 7, 9, 1)],
  ['Rohan Kulkarni', 'RK', 'Sales', balance(4, 6, 12, 0)],
  ['Sneha Patil', 'SP', 'Operations', balance(1, 4, 11, 3)],
  ['Kavya Menon', 'KM', 'Design', balance(9, 2, 15, 0)],
  ['Vikram Shah', 'VS', 'Engineering', balance(7, 1, 13, 2)],
  ['Neha Joshi', 'NJ', 'Finance', balance(11, 8, 17, 0)],
]

export const departments = ['Design', 'Engineering', 'Finance', 'Marketing', 'Operations', 'Sales']

const firstNames = ['Aditi', 'Rahul', 'Sanjana', 'Karan', 'Divya', 'Nikhil', 'Pooja', 'Siddharth', 'Ananya']
const lastNames = ['Kapoor', 'Mehta', 'Rao', 'Gupta', 'Bose', 'Pillai']

const initialsOf = (name: string) =>
  name
    .split(' ')
    .map((part) => part[0])
    .join('')

/** Soldes de 2025, déduits de 2026 pour que le filtre d'année change le tableau. */
const previousYear = ({ remaining, unpaidTaken }: YearBalance, seed: number): YearBalance =>
  balance((remaining.casual + seed) % 13, (remaining.sick + seed) % 9, (remaining.earned + 2 * seed) % 19, (unpaidTaken + seed) % 4)

/** 54 employés de complément, déterministes (prénom × nom, soldes cycliques). */
const generated: [string, string, string, YearBalance][] = Array.from({ length: 54 }, (_, index) => {
  const name = `${firstNames[index % firstNames.length]} ${lastNames[Math.floor(index / firstNames.length)]}`
  return [
    name,
    initialsOf(name),
    departments[index % departments.length],
    balance((index * 5 + 3) % 13, (index * 3 + 2) % 9, (index * 7 + 4) % 19, index % 4),
  ]
})

export const employeeBalances: EmployeeBalance[] = [...designed, ...generated].map(
  ([name, initials, department, current], index) => ({
    id: `emp-${String(index + 1).padStart(3, '0')}`,
    name,
    initials,
    department,
    balances: { '2026': current, '2025': previousYear(current, index % 5) },
  }),
)

export const leaveBalances: LeaveBalancesData = {
  user: { name: hrUser.name, initials: hrUser.initials, jobTitle: hrUser.role, role: 'HR admin' },
  hasUnreadNotifications: true,
  quotas: { casual: 12, sick: 8, earned: 18 },
  years: ['2026', '2025'],
  departments,
  employees: employeeBalances,
}
