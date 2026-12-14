import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { TodayCard } from './TodayCard.tsx'
import { LeaveBalanceCard } from '../LeaveBalanceCard/LeaveBalanceCard.tsx'
import { MyRequestsCard } from '../MyRequestsCard/MyRequestsCard.tsx'
import { leaveBalances, myRequests, nextStep, today } from '../../mocks/dashboard.ts'
import styles from '../stories.module.css'

const meta = {
  title: 'Organismes/TodayCard',
  component: TodayCard,
  decorators: [
    // La story DashboardRow passe `row: true` pour occuper toute la ligne 24:843.
    (Story, { parameters }) => (
      <div className={styles.canvas}>
        <div className={parameters.row ? styles.row1 : styles.cardRow1}>
          <Story />
        </div>
      </div>
    ),
  ],
  args: { ...today, onCheckOut: fn() },
  argTypes: { punctuality: { control: 'inline-radio', options: [undefined, 'on-time'] } },
  parameters: {
    docs: {
      description: {
        component:
          'Carte « Today » (24:844), 362.67 × 266 : pastille de ponctualité, heure de pointage (Display / 32), ' +
          'barre du temps travaillé sur l’objectif, légende et bouton « Check out » qui appelle `onCheckOut`. ' +
          'Q4 : seul l’état « pointé, à l’heure » est dessiné ; la logique d’état est isolée dans `todayStatus.ts`.',
      },
    },
  },
} satisfies Meta<typeof TodayCard>

export default meta

type Story = StoryObj<typeof meta>

/** Pointé à l'heure, 3h 05m sur 8h (24:844). */
export const Default: Story = {}

/** Anneau de focus global (brand-600) sur « Check out » (Q5). */
export const CheckOutFocus: Story = {
  play: ({ canvasElement }) => canvasElement.querySelector('button')?.focus(),
}

/** À préciser (Q4) : sans ponctualité connue, la pastille n'est pas affichée. Non dessiné. */
export const WithoutPunctuality: Story = { args: { punctuality: undefined } }

/** À préciser (Q4) : journée dépassée, la barre plafonne à l'objectif. Non dessiné. */
export const Overtime: Story = { args: { workedMinutes: 545 } }

/** Ligne 1 du dashboard (24:843) : Today, Leave balance, My requests, 3 × 362.67, écart 24, hauteurs étirées. */
export const DashboardRow: Story = {
  parameters: { row: true },
  render: (args) => (
    <>
      <TodayCard {...args} />
      <LeaveBalanceCard balances={leaveBalances} onViewAll={fn()} />
      <MyRequestsCard requests={myRequests} nextStep={nextStep} onViewAll={fn()} />
    </>
  ),
}
