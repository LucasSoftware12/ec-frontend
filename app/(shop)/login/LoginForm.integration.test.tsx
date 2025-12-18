import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import LoginForm from './LoginForm'
import { useToast } from '@/hooks/use-toast'
import { useRouter } from 'next/navigation'

jest.mock('next/navigation', () => ({ useRouter: jest.fn() }))
jest.mock('@/hooks/use-toast', () => ({ useToast: jest.fn() }))

describe('LoginForm integration', () => {
  const mockPush = jest.fn()
  const mockToast = jest.fn()

  beforeEach(() => {
    ;(useRouter as jest.Mock).mockReturnValue({ push: mockPush })
    ;(useToast as jest.Mock).mockReturnValue({ toast: mockToast })
    jest.clearAllMocks()
  })

  it('muestra error claro cuando las credenciales son incorrectas', async () => {
    global.fetch = jest.fn().mockResolvedValue({
      ok: false,
      status: 401,
      json: async () => ({ error: 'Credenciales inválidas' }),
    })

    render(<LoginForm />)
    fireEvent.change(screen.getByLabelText(/correo electrónico/i), { target: { value: 'bad@example.com' } })
    fireEvent.change(screen.getByLabelText(/contraseña/i), { target: { value: 'wrong' } })
    fireEvent.click(screen.getByRole('button', { name: /iniciar sesión/i }))

    await waitFor(() => {
      expect(mockToast).toHaveBeenCalledWith(
        expect.objectContaining({ title: expect.any(String), variant: 'destructive' })
      )
    })
  })

  it('redirige correctamente cuando el rol es ADMIN', async () => {
    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => ({ accessToken: 'token', user: { role: 'ADMIN', email: 'a@b.com', id: '1' } }),
    })

    render(<LoginForm />)
    fireEvent.change(screen.getByLabelText(/correo electrónico/i), { target: { value: 'admin@example.com' } })
    fireEvent.change(screen.getByLabelText(/contraseña/i), { target: { value: 'password' } })
    fireEvent.click(screen.getByRole('button', { name: /iniciar sesión/i }))

    await waitFor(() => {
      expect(mockPush).toHaveBeenCalledWith('/admin')
    })
  })
})

