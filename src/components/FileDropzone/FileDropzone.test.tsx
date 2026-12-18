import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { FileDropzone } from './FileDropzone.tsx'
import { matchesAccept } from './matchesAccept.ts'

const pdf = (size = 1000) => new File([new Uint8Array(size)], 'certificate.pdf', { type: 'application/pdf' })
const zip = new File(['x'], 'archive.zip', { type: 'application/zip' })

const props = {
  label: 'Attach a file (optional)',
  hint: 'PDF or image up to 5 MB.',
  accept: 'application/pdf,image/*',
  maxSize: 5000,
}

describe('FileDropzone', () => {
  it('est un champ fichier nommé par son titre et décrit par l’aide', () => {
    render(<FileDropzone {...props} />)
    const input = screen.getByLabelText('Attach a file (optional)')
    expect(input).toHaveAttribute('type', 'file')
    expect(input).toHaveAttribute('accept', 'application/pdf,image/*')
    expect(input).toHaveAccessibleDescription('PDF or image up to 5 MB.')
  })

  it('retient un fichier choisi et affiche son nom à la place de l’aide', () => {
    const onFiles = vi.fn()
    render(<FileDropzone {...props} onFiles={onFiles} />)
    const file = pdf()
    fireEvent.change(screen.getByLabelText('Attach a file (optional)'), { target: { files: [file] } })
    expect(onFiles).toHaveBeenCalledWith([file])
    expect(screen.getByText('certificate.pdf')).toBeInTheDocument()
    expect(screen.queryByText('PDF or image up to 5 MB.')).not.toBeInTheDocument()
  })

  it('accepte un fichier déposé et écarte ceux hors type ou trop lourds', () => {
    const onFiles = vi.fn()
    const onReject = vi.fn()
    const { container } = render(<FileDropzone {...props} multiple onFiles={onFiles} onReject={onReject} />)
    const ok = pdf()
    const big = pdf(6000)
    fireEvent.drop(container.firstElementChild!, { dataTransfer: { files: [ok, big, zip] } })
    expect(onFiles).toHaveBeenCalledWith([ok])
    expect(onReject).toHaveBeenCalledWith([big, zip])
  })

  it('n’affiche que le titre en version compacte', () => {
    const { container } = render(<FileDropzone {...props} compact />)
    expect(container.firstElementChild).toHaveAttribute('data-compact', 'true')
    expect(screen.queryByText('PDF or image up to 5 MB.')).not.toBeInTheDocument()
    expect(screen.getByLabelText('Attach a file (optional)')).not.toHaveAttribute('aria-describedby')
  })

  it('ignore les dépôts quand elle est désactivée', () => {
    const onFiles = vi.fn()
    const { container } = render(<FileDropzone {...props} disabled onFiles={onFiles} />)
    expect(screen.getByLabelText('Attach a file (optional)')).toBeDisabled()
    fireEvent.drop(container.firstElementChild!, { dataTransfer: { files: [pdf()] } })
    expect(onFiles).not.toHaveBeenCalled()
  })
})

describe('matchesAccept', () => {
  it('reconnaît les types exacts, génériques et les extensions', () => {
    expect(matchesAccept(pdf(), 'application/pdf')).toBe(true)
    expect(matchesAccept(new File([''], 'a.png', { type: 'image/png' }), 'image/*')).toBe(true)
    expect(matchesAccept(zip, '.zip')).toBe(true)
    expect(matchesAccept(zip, 'application/pdf,image/*')).toBe(false)
    expect(matchesAccept(zip)).toBe(true)
  })
})
