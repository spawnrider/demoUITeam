import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { PageHeader } from './PageHeader.tsx'
import { Button } from '../Button/Button.tsx'
import styles from '../stories.module.css'

const meta = {
  title: 'Molécules/PageHeader',
  component: PageHeader,
  decorators: [
    (Story) => (
      <div className={styles.canvas}>
        <div className={styles.pageWidth}>
          <Story />
        </div>
      </div>
    ),
  ],
  args: {
    title: 'Good morning, Priya',
    subtitle: 'Monday, 14 December · Product design',
  },
  argTypes: { actions: { control: false } },
  parameters: {
    docs: {
      description: {
        component: 'En-tête de page (24:804) : titre `<h1>`, sous-titre et actions à droite. Largeur 1136 px.',
      },
    },
  },
} satisfies Meta<typeof PageHeader>

export default meta

type Story = StoryObj<typeof meta>

export const WithAction: Story = {
  args: {
    actions: (
      <Button iconStart="plus" onClick={fn()}>
        Apply for leave
      </Button>
    ),
  },
}

export const TitleOnly: Story = { args: { subtitle: undefined } }
