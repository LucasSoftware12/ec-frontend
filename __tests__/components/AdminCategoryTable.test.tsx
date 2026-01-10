import React from 'react'
import { render, screen, waitFor, fireEvent } from '@testing-library/react'
import AdminCategoryTable from '@/components/AdminCategoryTable'
import { CategoryService } from '@/services/category.service'

// Mock dependencies
jest.mock('@/services/category.service')
jest.mock('@/hooks/use-toast', () => ({
  useToast: () => ({ toast: jest.fn() }),
}))

const mockCategories = [
  {
    id: 'cat-1',
    name: 'Electronics',
    description: 'Gadgets and devices',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'cat-2',
    name: 'Clothing',
    description: 'Apparel and fashion',
    createdAt: new Date().toISOString(),
  }
]

describe('AdminCategoryTable', () => {
  beforeEach(() => {
    jest.clearAllMocks()
    ;(CategoryService.getAll as jest.Mock).mockResolvedValue(mockCategories)
  })

  it('renders table headers correctly', async () => {
    render(<AdminCategoryTable />)
    
    expect(screen.getByText('Nombre')).toBeInTheDocument()
    expect(screen.getByText('Descripción')).toBeInTheDocument()
    expect(screen.getByText('Fecha Creación')).toBeInTheDocument()
    expect(screen.getByText('Acciones')).toBeInTheDocument()
  })

  it('fetches and displays categories', async () => {
    render(<AdminCategoryTable />)

    await waitFor(() => {
      expect(screen.getByText('Electronics')).toBeInTheDocument()
      expect(screen.getByText('Gadgets and devices')).toBeInTheDocument()
      expect(screen.getByText('Clothing')).toBeInTheDocument()
    })
  })

  it('opens create dialog when New Category button is clicked', async () => {
    render(<AdminCategoryTable />)

    const createButton = screen.getByText('Nueva Categoría')
    fireEvent.click(createButton)

    await waitFor(() => {
      expect(screen.getByRole('dialog')).toBeInTheDocument()
      expect(screen.getByText('Ingresa los detalles de la nueva categoría.')).toBeInTheDocument()
    })
  })

  it('filters categories by search', async () => {
    render(<AdminCategoryTable />)

    await waitFor(() => {
      expect(screen.getByText('Electronics')).toBeInTheDocument()
    })

    const searchInput = screen.getByPlaceholderText('Buscar categorías...')
    fireEvent.change(searchInput, { target: { value: 'Clothing' } })

    expect(screen.queryByText('Electronics')).not.toBeInTheDocument()
    expect(screen.getByText('Clothing')).toBeInTheDocument()
  })
})
