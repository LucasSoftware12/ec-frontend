import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface CheckoutState {
  step: number
  formData: {
    name: string
    email: string
    address: string
    city: string
    province: string
    country: string
    postalCode: string
    phone: string
    dni: string
  }
  paymentMethod: string
  
  setStep: (step: number) => void
  setFormData: (data: Partial<CheckoutState['formData']>) => void
  setPaymentMethod: (method: string) => void
  resetCheckout: () => void
}

export const useCheckoutStore = create<CheckoutState>()(
  persist(
    (set) => ({
      step: 1,
      formData: {
        name: '',
        email: '',
        address: '',
        city: '',
        province: '',
        country: 'Argentina',
        postalCode: '',
        phone: '',
        dni: ''
      },
      paymentMethod: 'mercadopago',

      setStep: (step) => set({ step }),
      setFormData: (data) => set((state) => ({ 
        formData: { ...state.formData, ...data } 
      })),
      setPaymentMethod: (method) => set({ paymentMethod: method }),
      resetCheckout: () => set({
        step: 1,
        formData: {
          name: '',
          email: '',
          address: '',
          city: '',
          province: '',
          country: 'Argentina',
          postalCode: '',
          phone: '',
          dni: ''
        },
        paymentMethod: 'mercadopago'
      })
    }),
    {
      name: 'checkout-storage',
    }
  )
)
