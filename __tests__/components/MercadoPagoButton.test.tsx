import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import MercadoPagoButton from '@/components/checkout/MercadoPagoButton'
import { PaymentService } from '@/services/payment.service'

// Mock SDK
jest.mock('@mercadopago/sdk-react', () => ({
  initMercadoPago: jest.fn(),
  Wallet: () => <div data-testid="mp-wallet">Wallet Brick</div>
}))

// Mock Service
jest.mock('@/services/payment.service', () => ({
  PaymentService: {
    createPreference: jest.fn()
  }
}))

// Mock Toast
jest.mock('@/hooks/use-toast', () => ({
  useToast: () => ({ toast: jest.fn() })
}))

describe('MercadoPagoButton', () => {
  const defaultProps = {
    orderId: '123',
    amount: 100,
    items: [],
    payer: { email: 'test@test.com', name: 'Test' }
  }

  it('renders button initially', () => {
    render(<MercadoPagoButton {...defaultProps} />)
    expect(screen.getByText('Proceder al Checkout')).toBeInTheDocument()
  })

  it('calls createPreference on click and shows Wallet', async () => {
    (PaymentService.createPreference as jest.Mock).mockResolvedValue({ id: 'pref_123' })
    
    render(<MercadoPagoButton {...defaultProps} />)
    
    fireEvent.click(screen.getByText('Proceder al Checkout'))
    
    await waitFor(() => {
      expect(PaymentService.createPreference).toHaveBeenCalled()
      expect(screen.getByTestId('mp-wallet')).toBeInTheDocument()
    })
  })
})
