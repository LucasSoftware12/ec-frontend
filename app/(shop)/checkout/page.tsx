'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useCartStore } from '@/store/useCartStore'
import CheckoutStepper from '@/components/checkout/CheckoutStepper'

export default function CheckoutPage() {
  const { items } = useCartStore()
  const router = useRouter()

  useEffect(() => {
    // Redirect to cart if empty
    if (items.length === 0) {
      router.push('/cart')
    }
  }, [items, router])

  if (items.length === 0) {
    return null // Or a loading spinner while redirecting
  }

  return (
    <div className="container mx-auto px-4 py-12 min-h-[80vh]">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold tracking-tight">Finalizar Compra</h1>
        <p className="text-muted-foreground mt-2">Completa tus datos para procesar el pedido</p>
      </div>
      
      <CheckoutStepper />
    </div>
  )
}
