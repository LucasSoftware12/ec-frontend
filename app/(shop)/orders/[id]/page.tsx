'use client'

import { useSearchParams } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { CheckCircle2, XCircle, AlertCircle, ShoppingBag } from 'lucide-react'
import Link from 'next/link'
import { useEffect } from 'react'
import { useCartStore } from '@/store/useCartStore'

export default function OrderPage({ params }: { params: { id: string } }) {
  const searchParams = useSearchParams()
  const status = searchParams.get('status')
  const clearCart = useCartStore((state) => state.clearCart)

  useEffect(() => {
    if (status === 'success') {
      clearCart()
    }
  }, [status, clearCart])

  const renderContent = () => {
    switch (status) {
      case 'success':
        return (
          <div className="flex flex-col items-center text-center space-y-4">
            <CheckCircle2 className="w-16 h-16 text-green-500" />
            <h2 className="text-2xl font-bold text-green-700">¡Pago Exitoso!</h2>
            <p className="text-gray-600">Tu orden #{params.id} ha sido procesada correctamente. Te hemos enviado un email con los detalles.</p>
          </div>
        )
      case 'failure':
        return (
          <div className="flex flex-col items-center text-center space-y-4">
            <XCircle className="w-16 h-16 text-red-500" />
            <h2 className="text-2xl font-bold text-red-700">Error en el Pago</h2>
            <p className="text-gray-600">Hubo un problema al procesar tu pago. Por favor intenta nuevamente.</p>
          </div>
        )
      case 'pending':
        return (
          <div className="flex flex-col items-center text-center space-y-4">
            <AlertCircle className="w-16 h-16 text-yellow-500" />
            <h2 className="text-2xl font-bold text-yellow-700">Pago Pendiente</h2>
            <p className="text-gray-600">Tu pago está siendo procesado. Te avisaremos cuando se confirme.</p>
          </div>
        )
      default:
        return (
          <div className="flex flex-col items-center text-center space-y-4">
            <ShoppingBag className="w-16 h-16 text-blue-500" />
            <h2 className="text-2xl font-bold text-blue-700">Detalles de la Orden</h2>
            <p className="text-gray-600">Orden #{params.id}</p>
          </div>
        )
    }
  }

  return (
    <div className="container mx-auto px-4 py-16 flex justify-center items-center min-h-[60vh]">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-center">Estado del Pedido</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {renderContent()}

          <div className="pt-6 flex justify-center">
            <Button asChild className="w-full">
              <Link href="/">Volver a la Tienda</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
