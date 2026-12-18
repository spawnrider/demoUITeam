import { useId, type MouseEventHandler } from 'react'
import { ApplicationCard } from '../../components/ApplicationCard/ApplicationCard.tsx'
import { Button } from '../../components/Button/Button.tsx'
import { MobileAppBar } from '../../components/MobileAppBar/MobileAppBar.tsx'
import { MobileShell } from '../../components/MobileShell/MobileShell.tsx'
import { MobileTabBar } from '../../components/MobileTabBar/MobileTabBar.tsx'
import { employeeMobileNavItems } from '../../components/MobileTabBar/employeeMobileNav.ts'
import { StatCard } from '../../components/StatCard/StatCard.tsx'
import { TextLink } from '../../components/TextLink/TextLink.tsx'
import { formatDays } from '../../components/LeaveRequestForm/leaveDays.ts'
import type { LeaveBalanceSummary, MyLeaveData } from '../MyLeave/MyLeave.tsx'
import styles from './MobileMyLeave.module.css'

/** Nombre de demandes de la liste (17:532 à 17:553) ; « View all » mène aux autres. */
export const MOBILE_APPLICATIONS_LIMIT = 4

export interface MobileMyLeaveProps {
  /** Mêmes données que l'écran desktop 4:2 ; les événements à venir ne sont pas affichés sur mobile. */
  data: MyLeaveData
  /** Bouton « Apply for leave » (17:525). */
  onApplyForLeave?: MouseEventHandler<HTMLButtonElement>
  /** Lien « View all » (17:531) ; sans gestionnaire, le lien n'est pas affiché. */
  onViewAll?: MouseEventHandler<HTMLElement>
  onOpenNotifications?: MouseEventHandler<HTMLButtonElement>
}

/** Solde compact 17:497 : « 8 left » avec barre, ou « 2 taken » et « No limit » sans barre (Q10). */
function BalanceCard({ balance }: { balance: LeaveBalanceSummary }) {
  if (balance.kind === 'unlimited') {
    return <StatCard size="compact" label={balance.label} value={balance.taken} unit="taken" caption="No limit" />
  }

  return (
    <StatCard
      size="compact"
      label={balance.label}
      value={balance.total - balance.used}
      unit="left"
      progress={{ value: balance.used, max: balance.total, valueText: `${balance.used} of ${balance.total} days used` }}
    />
  )
}

/**
 * Écran Mobile / Employee — My Leave (17:484), 390 × 844 : soldes en grille 2 × 2, « Apply for leave »,
 * les dernières demandes et la barre d'onglets (Leave actif ; Home et Profile selon Q1).
 */
export function MobileMyLeave({ data, onApplyForLeave, onViewAll, onOpenNotifications }: MobileMyLeaveProps) {
  const { user } = data
  const applicationsTitleId = useId()
  const applications = data.applications.slice(0, MOBILE_APPLICATIONS_LIMIT)

  return (
    <MobileShell
      appBar={
        <MobileAppBar
          title="My leave"
          user={{ name: user.name, initials: user.initials }}
          hasUnread={data.hasUnreadNotifications}
          onOpenNotifications={onOpenNotifications}
        />
      }
      bottomBar={<MobileTabBar items={employeeMobileNavItems} active="leave" />}
    >
      {/* Balances 17:495 : deux rangées de deux cartes, écart 12, alignées en haut. */}
      <div className={styles.balances}>
        {data.balances.map((balance) => (
          <BalanceCard key={balance.id} balance={balance} />
        ))}
      </div>

      <Button size="lg" fullWidth iconStart="plus" onClick={onApplyForLeave}>
        Apply for leave
      </Button>

      {/* List header 17:529 puis les cartes, enfants directs du contenu (écart 16). */}
      <section className={styles.applications} aria-labelledby={applicationsTitleId}>
        <div className={styles.listHeader}>
          <h2 id={applicationsTitleId} className={styles.listTitle}>
            My applications
          </h2>
          {onViewAll && (
            <TextLink weight="semibold" onClick={onViewAll}>
              View all
            </TextLink>
          )}
        </div>
        <ul className={styles.list}>
          {applications.map((application) => (
            <ApplicationCard
              key={application.id}
              leaveType={application.leaveType}
              dateLabel={application.dates}
              durationLabel={formatDays(application.days)}
              status={application.status}
            />
          ))}
        </ul>
      </section>
    </MobileShell>
  )
}
