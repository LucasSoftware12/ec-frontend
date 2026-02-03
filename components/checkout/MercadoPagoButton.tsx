'use client'

import { useState, useEffect } from 'react'
import { initMercadoPago, Wallet } from '@mercadopago/sdk-react'
import { Button } from '@/components/ui/button'
import { PaymentService } from '@/services/payment.service'
import { Loader2, ArrowRight } from 'lucide-react'
import { useToast } from '@/hooks/use-toast'

// Using env var for Public Key.
const MP_PUBLIC_KEY = process.env.NEXT_PUBLIC_MP_PUBLIC_KEY

export default function MercadoPagoButton({ orderId, amount, items, payer }: { orderId: string; amount: number; items: any[]; payer: { email: string; name: string } }) {
  const [loading, setLoading] = useState(false)
  const [preferenceId, setPreferenceId] = useState<string | null>(null)
  const { toast } = useToast()

  useEffect(() => {
    if (MP_PUBLIC_KEY) {
      try {
        initMercadoPago(MP_PUBLIC_KEY, { locale: 'es-AR' })
      } catch (e) {
        console.error('Error initializing MercadoPago:', e)
      }
    }
  }, [])

  const handleCheckout = async () => {
    if (!MP_PUBLIC_KEY) return
    setLoading(true)
    try {
      const data = await PaymentService.createPreference({
        orderId,
        amount,
        description: `Compra de ${items.length} productos`,
        customerEmail: payer.email,
        customerName: payer.name,
      })

      setPreferenceId(data.id)
    } catch (error: any) {
      console.error(error)
      toast({
        title: 'Error al iniciar el pago',
        description: error.message,
        variant: 'destructive',
      })
    } finally {
      setLoading(false)
    }
  }

  if (preferenceId) {
    return (
      <div className="w-full">
        <h3 className="mb-4 text-lg font-medium">Seleccione su método de pago:</h3>
        <Wallet
          initialization={{ preferenceId }}
          onReady={() => console.log('Wallet Brick is ready')}
          onError={(error) => {
            console.error('Wallet Brick error:', error)
            toast({
              title: 'Error de carga',
              description: `No se pudo cargar la billetera de pagos. ${error?.message || ''}`,
              variant: 'destructive',
            })
          }}
        />
      </div>
    )
  }

  return (
    <Button className="w-full bg-blue-600 hover:bg-blue-700" size="lg" onClick={handleCheckout} disabled={loading}>
      {loading ? (
        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
      ) : (
        <>
          Proceder al Checkout
          <ArrowRight className="ml-2 h-4 w-4" />
        </>
      )}
    </Button>
  )
}
