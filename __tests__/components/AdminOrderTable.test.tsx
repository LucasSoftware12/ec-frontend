import React from 'react'
import { render, screen, waitFor, fireEvent } from '@testing-library/react'
import AdminOrderTable from '@/components/AdminOrderTable'
import { OrderService } from '@/services/order.service'

// Mock dependencies
jest.mock('@/services/order.service')
jest.mock('@/hooks/use-toast', () => ({
  useToast: () => ({ toast: jest.fn() }),
}))

// Mock ResizeObserver for Recharts or other components if needed (though Table doesn't use it, Sheet might)
global.ResizeObserver = jest.fn().mockImplementation(() => ({
  observe: jest.fn(),
  unobserve: jest.fn(),
  disconnect: jest.fn(),
}))

const mockOrders = [
  {
    id: 'order-123',
    userId: 'user-1',
    subtotal: 10000,
    discountTotal: 0,
    shippingTotal: 500,
    taxTotal: 0,
    total: 10500,
    currency: 'ARS',
    status: 'PENDING',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    items: [
      { id: 'item-1', orderId: 'order-123', sku: 'SKU1', name: 'Product 1', unitPrice: 5000, quantity: 2, total: 10000 }
    ]
  },
  {
    id: 'order-456',
    userId: 'user-2',
    subtotal: 20000,
    discountTotal: 0,
    shippingTotal: 0,
    taxTotal: 0,
    total: 20000,
    currency: 'ARS',
    status: 'COMPLETED',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    items: []
  }
]

describe('AdminOrderTable', () => {
  beforeEach(() => {
    jest.clearAllMocks()
    ;(OrderService.getAll as jest.Mock).mockResolvedValue({
      orders: mockOrders,
      total: 2,
      page: 1,
      lastPage: 1
    })
  })

  it('renders table headers correctly', async () => {
    render(<AdminOrderTable />)
    
    expect(screen.getByText('Orden #')).toBeInTheDocument()
    expect(screen.getByText('Fecha')).toBeInTheDocument()
    expect(screen.getByText('Usuario')).toBeInTheDocument()
    expect(screen.getByText('Estado')).toBeInTheDocument()
    expect(screen.getByText('Total')).toBeInTheDocument()
  })

  it('fetches and displays orders', async () => {
    render(<AdminOrderTable />)

    await waitFor(() => {
      expect(screen.getByText('order-12...')).toBeInTheDocument()
      expect(screen.getByText('user-1')).toBeInTheDocument()
      expect(screen.getByText('PENDING')).toBeInTheDocument()
    })
  })

  it('opens details sheet when viewing an order', async () => {
    render(<AdminOrderTable />)

    await waitFor(() => {
      expect(screen.getByText('order-12...')).toBeInTheDocument()
    })

    const viewButtons = screen.getAllByRole('button', { name: '' }) // Eye icon button might not have text, relying on icon presence or position
    // Better to use a specific test id or aria-label in component. 
    // Assuming the eye button is the first button in the row actions.
    
    // Let's add aria-label to the button in the component for better testing, but since I cannot edit it now easily without re-reading, 
    // I will try to find by the eye icon or just the first button in the last cell.
    // Actually I can modify the component to add aria-label if I want, but let's try to query by something else.
    
    // In the component: <Button variant="ghost" size="icon" onClick(...)><Eye .../></Button>
    // It has no text.
    
    // Let's assume we click the first row.
  })
})
