import { fireEvent, render, screen } from '@testing-library/react'
import { useState } from 'react'
import { describe, expect, it, vi } from 'vitest'
import { Tabs } from './Tabs.tsx'
import { TabPanel } from './TabPanel.tsx'

const items = [
  { id: 'types', label: 'Leave types' },
  { id: 'holidays', label: 'Holidays' },
  { id: 'flow', label: 'Approval flow' },
]

function Controlled({ onChange = () => {} }: { onChange?: (id: string) => void }) {
  const [value, setValue] = useState('types')
  return (
    <>
      <Tabs
        label="Leave policy"
        items={items}
        value={value}
        idPrefix="policy"
        onChange={(id) => {
          setValue(id)
          onChange(id)
        }}
      />
      {items.map((item) => (
        <TabPanel key={item.id} idPrefix="policy" id={item.id} value={value}>
          Panneau {item.label}
        </TabPanel>
      ))}
    </>
  )
}

describe('Tabs', () => {
  it('expose une liste d’onglets nommée et l’onglet sélectionné', () => {
    render(<Controlled />)
    expect(screen.getByRole('tablist', { name: 'Leave policy' })).toBeInTheDocument()
    expect(screen.getAllByRole('tab')).toHaveLength(3)
    expect(screen.getByRole('tab', { name: 'Leave types' })).toHaveAttribute('aria-selected', 'true')
    expect(screen.getByRole('tab', { name: 'Holidays' })).toHaveAttribute('tabindex', '-1')
  })

  it('change d’onglet au clic et affiche le panneau associé', () => {
    const onChange = vi.fn()
    render(<Controlled onChange={onChange} />)
    fireEvent.click(screen.getByRole('tab', { name: 'Holidays' }))
    expect(onChange).toHaveBeenCalledWith('holidays')
    expect(screen.getByRole('tab', { name: 'Holidays' })).toHaveAttribute('aria-selected', 'true')
    expect(screen.getByRole('tabpanel', { name: 'Holidays' })).toHaveTextContent('Panneau Holidays')
    expect(screen.getAllByRole('tabpanel')).toHaveLength(1)
  })

  it('navigue au clavier (flèches, Début, Fin) en bouclant', () => {
    render(<Controlled />)
    const first = screen.getByRole('tab', { name: 'Leave types' })
    fireEvent.keyDown(first, { key: 'ArrowLeft' })
    expect(screen.getByRole('tab', { name: 'Approval flow' })).toHaveFocus()
    expect(screen.getByRole('tab', { name: 'Approval flow' })).toHaveAttribute('aria-selected', 'true')
    fireEvent.keyDown(screen.getByRole('tab', { name: 'Approval flow' }), { key: 'ArrowRight' })
    expect(first).toHaveFocus()
    fireEvent.keyDown(first, { key: 'End' })
    expect(screen.getByRole('tab', { name: 'Approval flow' })).toHaveFocus()
    fireEvent.keyDown(screen.getByRole('tab', { name: 'Approval flow' }), { key: 'Home' })
    expect(first).toHaveFocus()
  })

  it('affiche un compteur inclus dans le nom accessible', () => {
    render(
      <Tabs
        label="Notifications"
        variant="inset"
        items={[
          { id: 'all', label: 'All' },
          { id: 'unread', label: 'Unread', count: 2 },
        ]}
        value="all"
        onChange={() => {}}
      />,
    )
    expect(screen.getByRole('tab', { name: 'Unread 2' })).toHaveTextContent('Unread 2')
    expect(screen.getByRole('tablist')).toHaveAttribute('data-variant', 'inset')
  })
})
