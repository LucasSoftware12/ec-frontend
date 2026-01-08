import { useAuthStore } from '@/store/useAuthStore'

const API_URL = 'http://localhost:8080'

export interface CreatePreferenceParams {
  orderId: string
  amount: number
  description?: string
  customerEmail: string
  customerName?: string
}

export const PaymentService = {
  async createPreference(params: CreatePreferenceParams) {
    // In a real app, we should check if we have a token.
    // For this demo/cart page which might be public or using a mock user:
    const token = useAuthStore.getState().accessToken || 'mock-token'

    const response = await fetch(`${API_URL}/payment/preference`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(params),
    })

    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.message || 'Failed to create preference')
    }

    return response.json()
  },
}
