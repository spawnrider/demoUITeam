import { useId, useState, type MouseEventHandler } from 'react'
import { ActionBar } from '../../components/ActionBar/ActionBar.tsx'
import { Button } from '../../components/Button/Button.tsx'
import { LeaveRequestForm } from '../../components/LeaveRequestForm/LeaveRequestForm.tsx'
import { summarizeLeaveRequest } from '../../components/LeaveRequestForm/leaveDays.ts'
import { MobileAppBar } from '../../components/MobileAppBar/MobileAppBar.tsx'
import { MobileShell } from '../../components/MobileShell/MobileShell.tsx'
import type { ApplyForLeaveData, SubmittedLeaveRequest } from '../ApplyForLeave/ApplyForLeave.tsx'

export interface MobileApplyForLeaveProps {
  /** Mêmes données que l'écran desktop 5:44 ; le résumé (circuit, chevauchement) n'est pas affiché sur mobile. */
  data: ApplyForLeaveData
  /** Envoi d'une demande valide : l'app revient sur My Leave avec la demande en Pending (Q5). */
  onSubmit: (request: SubmittedLeaveRequest) => void
  /** Bouton retour de la barre du haut (17:586) : retour sur My Leave, comme « Cancel » sur desktop (Q5). */
  onBack: MouseEventHandler<HTMLButtonElement>
}

/**
 * Écran Mobile / Employee — Apply for leave (17:583), 390 × 844 : barre avec retour, formulaire
 * `layout="mobile"` sans résumé ni « Cancel », « Submit request » pleine largeur dans l'ActionBar.
 */
export function MobileApplyForLeave({ data, onSubmit, onBack }: MobileApplyForLeaveProps) {
  const formId = useId()
  const [draft, setDraft] = useState(data.draft)
  const summary = summarizeLeaveRequest(draft, data.leaveTypes, data.holidays)

  return (
    <MobileShell
      appBar={<MobileAppBar title="Apply for leave" onBack={onBack} />}
      bottomBar={
        <ActionBar>
          {/* Hors du <form> : l'attribut `form` le relie au formulaire, qui valide l'envoi. */}
          <Button type="submit" form={formId} size="lg" fullWidth disabled={!summary.canSubmit}>
            Submit request
          </Button>
        </ActionBar>
      }
    >
      <LeaveRequestForm
        id={formId}
        layout="mobile"
        value={draft}
        onChange={setDraft}
        leaveTypes={data.leaveTypes}
        holidays={data.holidays}
        onSubmit={(value) => onSubmit({ ...value, days: summary.days })}
      />
    </MobileShell>
  )
}
