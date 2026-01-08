'use client'

import { useCheckoutStore } from '@/store/useCheckoutStore'
import { useHasMounted } from '@/hooks/useHasMounted'
import StepInfo from './steps/StepInfo'
import StepPayment from './steps/StepPayment'
import StepConfirmation from './steps/StepConfirmation'
import { Check } from 'lucide-react'
import { cn } from '@/lib/utils'

export default function CheckoutStepper() {
  const { step } = useCheckoutStore()
  const hasMounted = useHasMounted()

  if (!hasMounted) {
    return <div className="w-full h-96 flex items-center justify-center">Cargando...</div>
  }

  const steps = [
    { number: 1, title: 'Información' },
    { number: 2, title: 'Pago' },
    { number: 3, title: 'Confirmación' },
  ]

  return (
    <div className="w-full max-w-4xl mx-auto">
      {/* Stepper Header */}
      <div className="relative flex justify-between mb-8 px-4 sm:px-12">
        <div className="absolute top-1/2 left-0 w-full h-1 bg-gray-200 -z-10 -translate-y-1/2" />
        <div
          className="absolute top-1/2 left-0 h-1 bg-primary -z-10 -translate-y-1/2 transition-all duration-300 ease-in-out"
          style={{ width: `${((step - 1) / (steps.length - 1)) * 100}%` }}
        />

        {steps.map((s) => (
          <div key={s.number} className="flex flex-col items-center bg-background px-2">
            <div
              className={cn(
                'w-8 h-8 rounded-full flex items-center justify-center border-2 transition-colors duration-300',
                step >= s.number ? 'bg-primary border-primary text-primary-foreground' : 'bg-background border-gray-300 text-gray-400'
              )}
            >
              {step > s.number ? <Check className="w-5 h-5" /> : s.number}
            </div>
            <span className={cn('text-xs mt-2 font-medium transition-colors duration-300', step >= s.number ? 'text-primary' : 'text-gray-400')}>{s.title}</span>
          </div>
        ))}
      </div>

      {/* Steps Content */}
      <div className="mt-8">
        {step === 1 && <StepInfo />}
        {step === 2 && <StepPayment />}
        {step === 3 && <StepConfirmation />}
      </div>
    </div>
  )
}
