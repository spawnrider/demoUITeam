import { fireEvent, render, screen, within } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { DataTable, type DataTableColumn } from './DataTable.tsx'

interface Item {
  id: string
  name: string
  days: number
}

const rows: Item[] = [
  { id: '1', name: 'Casual leave', days: 2 },
  { id: '2', name: 'Sick leave', days: 1 },
]

const columns: DataTableColumn<Item>[] = [
  { key: 'name', header: 'Leave type', width: 170, emphasis: 'primary' },
  { key: 'days', header: 'Days', align: 'end' },
]

const base = { columns, rows, getRowId: (row: Item) => row.id, caption: 'My applications' }

describe('DataTable', () => {
  it('rend un tableau nommé par sa légende, avec en-têtes de colonnes', () => {
    render(<DataTable {...base} />)
    const table = screen.getByRole('table', { name: 'My applications' })
    expect(within(table).getAllByRole('columnheader').map((th) => th.textContent)).toEqual(['Leave type', 'Days'])
    expect(within(table).getAllByRole('row')).toHaveLength(3)
    expect(screen.getByRole('cell', { name: 'Casual leave' })).toHaveAttribute('data-emphasis', 'primary')
  })

  it('affiche la valeur de la clé par défaut et le rendu personnalisé sinon', () => {
    render(
      <DataTable
        {...base}
        columns={[...columns, { key: 'label', header: 'Label', render: (row) => <strong>{row.name}!</strong> }]}
      />,
    )
    expect(screen.getByRole('cell', { name: '2' })).toBeInTheDocument()
    expect(screen.getByText('Sick leave!')).toBeInTheDocument()
  })

  it('applique la largeur et l’alignement des colonnes', () => {
    render(<DataTable {...base} />)
    expect(screen.getByRole('columnheader', { name: 'Leave type' })).toHaveStyle({ width: '170px' })
    expect(screen.getByRole('columnheader', { name: 'Days' }).className).toMatch(/alignEnd/)
  })

  it('passe en disposition fluide avec des largeurs relatives et une largeur minimale', () => {
    render(
      <DataTable
        {...base}
        columns={[
          { key: 'name', header: 'Leave type', width: '60%', minWidth: 120 },
          { key: 'days', header: 'Days' },
        ]}
      />,
    )
    expect(screen.getByRole('table')).toHaveAttribute('data-layout', 'fluid')
    expect(screen.getByRole('columnheader', { name: 'Leave type' })).toHaveStyle({ width: '60%' })
    expect(screen.getByRole('cell', { name: 'Casual leave' }).firstElementChild).toHaveStyle({ minWidth: '120px' })
  })

  it('garde la disposition fixe avec des largeurs en px', () => {
    render(<DataTable {...base} />)
    expect(screen.getByRole('table')).not.toHaveAttribute('data-layout')
  })

  it('marque la ligne sélectionnée', () => {
    render(<DataTable {...base} selectedId="2" />)
    const [, first, second] = screen.getAllByRole('row')
    expect(second).toHaveAttribute('aria-current', 'true')
    expect(second).toHaveAttribute('data-selected')
    expect(first).not.toHaveAttribute('aria-current')
  })

  it('rend les lignes activables à la souris et au clavier', () => {
    const onRowClick = vi.fn()
    render(<DataTable {...base} onRowClick={onRowClick} />)
    const [, first, second] = screen.getAllByRole('row')
    expect(first).toHaveAttribute('tabindex', '0')
    fireEvent.click(first)
    fireEvent.keyDown(second, { key: 'Enter' })
    fireEvent.keyDown(second, { key: ' ' })
    expect(onRowClick.mock.calls.map(([row]) => row.id)).toEqual(['1', '2', '2'])
  })

  it('ignore les touches venues d’un contrôle de la ligne', () => {
    const onRowClick = vi.fn()
    render(
      <DataTable
        {...base}
        onRowClick={onRowClick}
        columns={[...columns, { key: 'action', header: 'Action', render: () => <button type="button">Approve</button> }]}
      />,
    )
    fireEvent.keyDown(screen.getAllByRole('button', { name: 'Approve' })[0], { key: 'Enter' })
    expect(onRowClick).not.toHaveBeenCalled()
  })

  it('sans onRowClick, les lignes ne sont pas focalisables', () => {
    render(<DataTable {...base} />)
    expect(screen.getAllByRole('row')[1]).not.toHaveAttribute('tabindex')
  })

  it('affiche des lignes de squelettes pendant le chargement', () => {
    const { container } = render(<DataTable {...base} loading loadingRows={3} />)
    expect(screen.queryByRole('table')).not.toBeInTheDocument()
    expect(screen.getByRole('status')).toHaveTextContent('Loading My applications')
    expect(container.firstElementChild).toHaveAttribute('aria-busy', 'true')
    expect(container.querySelectorAll('[aria-hidden="true"] > span')).toHaveLength(6)
  })

  it('affiche le slot vide quand il n’y a aucune ligne', () => {
    render(<DataTable {...base} rows={[]} empty={<p>No applications yet</p>} />)
    expect(screen.queryByRole('table')).not.toBeInTheDocument()
    expect(screen.getByText('No applications yet')).toBeInTheDocument()
  })

  it('garde le tableau sans slot vide', () => {
    render(<DataTable {...base} rows={[]} />)
    expect(screen.getAllByRole('row')).toHaveLength(1)
  })

  it('affiche le pied après le tableau', () => {
    render(<DataTable {...base} footer={<nav aria-label="Pagination" />} />)
    expect(screen.getByRole('navigation', { name: 'Pagination' })).toBeInTheDocument()
  })
})
