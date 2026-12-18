import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { Card } from './Card.tsx'
import { CardHeader } from './CardHeader.tsx'
import { Chip } from '../Chip/Chip.tsx'
import { PersonItem } from '../PersonItem/PersonItem.tsx'
import { RequestItem } from '../RequestItem/RequestItem.tsx'
import { TextLink } from '../TextLink/TextLink.tsx'
import styles from '../stories.module.css'

const meta = {
  title: 'Molécules/Card',
  component: Card,
  decorators: [
    (Story) => (
      <div className={styles.canvas}>
        <Story />
      </div>
    ),
  ],
  args: { variant: 'padded', children: null },
  argTypes: {
    variant: { control: 'inline-radio', options: ['padded', 'spacious', 'flush'] },
    tone: { control: 'inline-radio', options: ['default', 'inverse'] },
    children: { control: false },
  },
  parameters: {
    docs: {
      description: {
        component:
          'Carte (24:844 rembourrée, 5:103 spacieuse, 24:899 à plat ; ton inverse 25:1112) et son en-tête `CardHeader` (24:845, 24:900). Les lignes de liste se placent dans un `<ul>` enfant.',
      },
    },
  },
} satisfies Meta<typeof Card>

export default meta

type Story = StoryObj<typeof meta>

/** Rembourrée : « My requests » (24:879), dans une colonne de 363 × 266. */
export const Padded: Story = {
  render: (args) => (
    <div className={styles.cardRow1}>
      <Card {...args} aria-labelledby="card-requests">
        <CardHeader
          title="My requests"
          titleId="card-requests"
          action={<TextLink href="#requests">View all</TextLink>}
        />
        <ul>
          <RequestItem leaveType="Casual leave" dateLabel="18–19 Dec" durationLabel="2 days" status="pending" />
          <RequestItem leaveType="Sick leave" dateLabel="02 Dec" durationLabel="1 day" status="approved" />
        </ul>
        <p className={styles.note}>Next step: Rahul Mehta is reviewing your Casual leave request.</p>
      </Card>
    </div>
  ),
}

/** À plat : « Who is out this week » (24:899), 556 px. */
export const Flush: Story = {
  args: { variant: 'flush' },
  render: (args) => (
    <div className={styles.cardRow2}>
      <Card {...args} aria-labelledby="card-out">
        <CardHeader
          title="Who is out this week"
          titleId="card-out"
          action={<TextLink onClick={fn()}>Team calendar</TextLink>}
        />
        <ul>
          <PersonItem name="Vikram Shah" initials="VS" leaveType="Sick leave" dateLabel="14–15 Dec" />
          <PersonItem name="Kavya Menon" initials="KM" leaveType="Casual leave" dateLabel="14 Dec" />
          <PersonItem name="Imran Sheikh" initials="IS" leaveType="Earned leave" dateLabel="16–18 Dec" />
        </ul>
      </Card>
    </div>
  ),
}

/** En-tête avec lien « View all » (24:858). */
export const HeaderWithLink: Story = {
  render: (args) => (
    <div className={styles.cardRow1}>
      <Card {...args}>
        <CardHeader title="Leave balance" action={<TextLink href="#balance">View all</TextLink>} />
      </Card>
    </div>
  ),
}

/** En-tête avec pastille « On time » (24:845). */
export const HeaderWithChip: Story = {
  render: (args) => (
    <div className={styles.cardRow1}>
      <Card {...args}>
        <CardHeader title="Today" action={<Chip tone="success">On time</Chip>} />
      </Card>
    </div>
  ),
}

/** En-tête sans action (« Announcements » 24:922), carte à plat. */
export const HeaderWithoutAction: Story = {
  args: { variant: 'flush' },
  render: (args) => (
    <div className={styles.cardRow2}>
      <Card {...args}>
        <CardHeader title="Announcements" />
      </Card>
    </div>
  ),
}

/** Spacieuse : padding 24, écart 16 (« Leave details » 5:103, résumé 5:152). Contenu factice. */
export const Spacious: Story = {
  args: { variant: 'spacious' },
  render: (args) => (
    <div className={styles.cardSpacious}>
      <Card {...args} aria-labelledby="card-details">
        <CardHeader title="Leave details" titleId="card-details" />
        <p className={styles.note}>Form fields go here (LeaveRequestForm, O4).</p>
      </Card>
    </div>
  ),
}

/** Inverse : « Net pay » (25:1112), 340 × 261, padding 24. Contenu factice de NetPayCard (O8). */
export const Inverse: Story = {
  args: { variant: 'spacious', tone: 'inverse' },
  render: (args) => (
    <div className={styles.cardNetPay}>
      <Card {...args} aria-label="Net pay, November">
        <p className={styles.inverseLabel}>Net pay, November</p>
        <p className={styles.inverseAmount}>₹62,400</p>
        <dl className={styles.inverseRows}>
          <div>
            <dt>Year to date earned</dt>
            <dd>₹8,58,000</dd>
          </div>
          <div>
            <dt>Tax deducted so far</dt>
            <dd>₹1,17,920</dd>
          </div>
          <div>
            <dt>Bank account</dt>
            <dd>HDFC ····4417</dd>
          </div>
        </dl>
      </Card>
    </div>
  ),
}

/** Inverse avec CardHeader : le titre passe en texte inverse. */
export const InverseWithHeader: Story = {
  args: { variant: 'spacious', tone: 'inverse' },
  render: (args) => (
    <div className={styles.cardNetPay}>
      <Card {...args}>
        <CardHeader title="Net pay" />
      </Card>
    </div>
  ),
}
