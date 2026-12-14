// Variantes du COMPONENT_SET Status badge (1:35) et libellés de la maquette.
export const statusLabels = {
  pending: 'Pending',
  approved: 'Approved',
  rejected: 'Rejected',
  cancelled: 'Cancelled',
}

export type LeaveStatus = keyof typeof statusLabels

export const leaveStatuses = Object.keys(statusLabels) as LeaveStatus[]
