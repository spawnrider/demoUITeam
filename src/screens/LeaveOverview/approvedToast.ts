import type { ToastItem } from '../../components/Toast/ToastRegion.tsx'
import type { PendingLeaveRequest } from './LeaveOverview.tsx'

/** Toast 10:1322 affiché après une approbation (« Priya Nair was notified about her 28–29 Dec leave »). */
export function approvedToast(request: PendingLeaveRequest): Omit<ToastItem, 'id'> {
  return {
    tone: 'success',
    title: 'Request approved',
    description: `${request.employee.name} was notified about ${request.possessive ?? 'their'} ${request.dates} leave`,
  }
}
