/* Données mockées de l'écran HR / Employees (26:832), sans backend. 62 employés dans 6 départements
 * (« 62 people across 6 departments ») : les 8 premiers sont ceux de la maquette (26:939), les
 * suivants sont générés de façon déterministe pour la pagination (Q8). */
import { hrUser } from '../components/Sidebar/hrNav.ts'
import type { Employee, EmployeeStatus, EmployeesData } from '../screens/Employees/Employees.tsx'

const departments = ['Design', 'Engineering', 'Finance', 'Operations', 'People', 'Sales']

/** Lignes de la maquette, page 1 (26:953 à 26:1096). */
const designed: Employee[] = [
  { id: 'priya-nair', name: 'Priya Nair', initials: 'PN', email: 'priya.nair@orbitlabs.in', department: 'Design', role: 'Product designer', manager: 'Rahul Mehta', casualLeft: 8, status: 'active' },
  { id: 'arjun-deshmukh', name: 'Arjun Deshmukh', initials: 'AD', email: 'arjun.d@orbitlabs.in', department: 'Engineering', role: 'Backend engineer', manager: 'Sameer Joshi', casualLeft: 10, status: 'active' },
  { id: 'meera-iyer', name: 'Meera Iyer', initials: 'MI', email: 'meera.iyer@orbitlabs.in', department: 'Finance', role: 'Accounts executive', manager: 'Pooja Rane', casualLeft: 6, status: 'active' },
  { id: 'rohan-kulkarni', name: 'Rohan Kulkarni', initials: 'RK', email: 'rohan.k@orbitlabs.in', department: 'Sales', role: 'Account manager', manager: 'Nitin Gaikwad', casualLeft: 4, status: 'active' },
  { id: 'sneha-patil', name: 'Sneha Patil', initials: 'SP', email: 'sneha.patil@orbitlabs.in', department: 'Operations', role: 'Operations lead', manager: 'Farah Khan', casualLeft: 1, status: 'active' },
  { id: 'kavya-menon', name: 'Kavya Menon', initials: 'KM', email: 'kavya.m@orbitlabs.in', department: 'Design', role: 'UI designer', manager: 'Rahul Mehta', casualLeft: 9, status: 'on-leave' },
  { id: 'vikram-shah', name: 'Vikram Shah', initials: 'VS', email: 'vikram.shah@orbitlabs.in', department: 'Engineering', role: 'Frontend engineer', manager: 'Sameer Joshi', casualLeft: 7, status: 'on-leave' },
  { id: 'neha-joshi', name: 'Neha Joshi', initials: 'NJ', email: 'neha.joshi@orbitlabs.in', department: 'Finance', role: 'Payroll analyst', manager: 'Pooja Rane', casualLeft: 11, status: 'probation' },
]

const firstNames = [
  'Aarav', 'Ishita', 'Kabir', 'Ananya', 'Dev', 'Riya', 'Aditya', 'Tanvi', 'Siddharth',
  'Pooja', 'Nikhil', 'Divya', 'Karan', 'Shreya', 'Manish', 'Aisha', 'Varun', 'Lakshmi',
]
const lastNames = ['Bhat', 'Chopra', 'Das', 'Gupta', 'Hegde', 'Pillai', 'Reddy', 'Sinha', 'Verma']

/** Intitulé de poste et manager par département. */
const teams: Record<string, { roles: string[]; manager: string }> = {
  Design: { roles: ['Product designer', 'UX researcher', 'UI designer'], manager: 'Rahul Mehta' },
  Engineering: { roles: ['Backend engineer', 'Frontend engineer', 'QA engineer'], manager: 'Sameer Joshi' },
  Finance: { roles: ['Accounts executive', 'Payroll analyst', 'Financial analyst'], manager: 'Pooja Rane' },
  Operations: { roles: ['Operations associate', 'Facilities coordinator', 'IT support'], manager: 'Farah Khan' },
  People: { roles: ['HR generalist', 'Talent partner', 'Recruiter'], manager: 'Anita Rao' },
  Sales: { roles: ['Account manager', 'Sales executive', 'Customer success'], manager: 'Nitin Gaikwad' },
}

const statusCycle: EmployeeStatus[] = ['active', 'active', 'active', 'active', 'active', 'on-leave', 'active', 'probation', 'active']

const generated: Employee[] = Array.from({ length: 54 }, (_, index) => {
  const first = firstNames[index % firstNames.length]
  const last = lastNames[(index * 5 + 2) % lastNames.length]
  const department = departments[index % departments.length]
  const team = teams[department]
  return {
    id: `${first}-${last}-${index}`.toLowerCase(),
    name: `${first} ${last}`,
    initials: `${first[0]}${last[0]}`,
    email: `${first}.${last}${index}@orbitlabs.in`.toLowerCase(),
    department,
    role: team.roles[index % team.roles.length],
    manager: team.manager,
    casualLeft: (index * 7) % 13,
    status: statusCycle[index % statusCycle.length],
  }
})

export const employees: EmployeesData = {
  user: { name: hrUser.name, initials: hrUser.initials, jobTitle: hrUser.role, role: 'HR admin' },
  hasUnreadNotifications: true,
  departments,
  employees: [...designed, ...generated],
}
