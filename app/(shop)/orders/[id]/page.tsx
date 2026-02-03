'use client'

import { useState, useEffect } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { OrderService } from '@/services/order.service'
import { Order, OrderStatus, OrderItem } from '@/types/order'
import { Product } from '@/types/product'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { Skeleton } from '@/components/ui/skeleton'
import { Badge } from '@/components/ui/badge'
import { useToast } from '@/hooks/use-toast'
import { useCartStore } from '@/store/useCartStore'
import { getOrderStatusLabel } from '@/lib/translations'
import { format } from 'date-fns'
import { es } from 'date-fns/locale'
import { 
  CheckCircle2, 
  XCircle, 
  AlertCircle, 
  ChevronLeft, 
  MapPin, 
  CreditCard,
  Truck,
  ShoppingBag,
  RefreshCw
} from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'

export default function OrderPage({ params }: { params: { id: string } }) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const statusParam = searchParams.get('status')
  const { clearCart } = useCartStore()
  const { toast } = useToast()

  const [order, setOrder] = useState<Order | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (statusParam === 'success') {
      clearCart()
    }
  }, [statusParam, clearCart])

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const data = await OrderService.getById(params.id)
        setOrder(data)
      } catch (error) {
        console.error('Error fetching order:', error)
        toast({
          variant: 'destructive',
          title: 'Error',
          description: 'No se pudo cargar la información de la orden.',
        })
      } finally {
        setLoading(false)
      }
    }

    if (params.id) {
      fetchOrder()
    }
  }, [params.id, toast])

  const getStatusColor = (status: OrderStatus) => {
    switch (status) {
      case 'PAID':
      case 'DELIVERED':
        return 'bg-green-100 text-green-800 border-green-200'
      case 'PENDING':
      case 'PROCESSING':
        return 'bg-blue-100 text-blue-800 border-blue-200'
      case 'SHIPPED':
        return 'bg-purple-100 text-purple-800 border-purple-200'
      case 'CANCELLED':
      case 'FAILED':
      case 'REFUNDED':
        return 'bg-red-100 text-red-800 border-red-200'
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('es-AR', {
      style: 'currency',
      currency: 'ARS',
    }).format(amount)
  }

  const renderPaymentStatus = () => {
    if (!statusParam) return null

    switch (statusParam) {
      case 'success':
        return (
          <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg flex items-start gap-4">
            <CheckCircle2 className="w-6 h-6 text-green-600 mt-0.5" />
            <div>
              <h3 className="font-semibold text-green-900">¡Pago Exitoso!</h3>
              <p className="text-green-700 text-sm">Tu orden ha sido procesada correctamente. Hemos enviado un correo de confirmación.</p>
            </div>
          </div>
        )
      case 'failure':
        return (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-4">
            <XCircle className="w-6 h-6 text-red-600 mt-0.5" />
            <div>
              <h3 className="font-semibold text-red-900">Error en el Pago</h3>
              <p className="text-red-700 text-sm">Hubo un problema al procesar tu pago. Por favor intenta nuevamente.</p>
            </div>
          </div>
        )
      case 'pending':
        return (
          <div className="mb-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg flex items-start gap-4">
            <AlertCircle className="w-6 h-6 text-yellow-600 mt-0.5" />
            <div>
              <h3 className="font-semibold text-yellow-900">Pago Pendiente</h3>
              <p className="text-yellow-700 text-sm">Tu pago está siendo procesado. Te avisaremos cuando se confirme.</p>
            </div>
          </div>
        )
      default:
        return null
    }
  }

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="flex items-center gap-4 mb-8">
          <Skeleton className="h-10 w-10 rounded-full" />
          <div className="space-y-2">
            <Skeleton className="h-8 w-64" />
            <Skeleton className="h-4 w-32" />
          </div>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          <div className="md:col-span-2 space-y-6">
            <Skeleton className="h-[400px] w-full" />
          </div>
          <div className="space-y-6">
            <Skeleton className="h-[200px] w-full" />
          </div>
        </div>
      </div>
    )
  }

  if (!order) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h2 className="text-2xl font-bold text-gray-900">Orden no encontrada</h2>
        <Button asChild className="mt-4">
          <Link href="/orders">Volver a mis órdenes</Link>
        </Button>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-5xl">
      <Button variant="ghost" className="mb-6 pl-0 hover:bg-transparent hover:text-primary" asChild>
        <Link href="/orders" className="flex items-center gap-2">
          <ChevronLeft className="h-4 w-4" />
          Volver a Mis Órdenes
        </Link>
      </Button>

      {renderPaymentStatus()}

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
            Orden #{order.id.slice(0, 8)}
            <Badge className={getStatusColor(order.status)} variant="outline">
              {getOrderStatusLabel(order.status)}
            </Badge>
          </h1>
          <p className="text-gray-500 mt-1">
            Realizada el {format(new Date(order.createdAt), "d 'de' MMMM, yyyy 'a las' HH:mm", { locale: es })}
          </p>
        </div>
        <div className="flex items-center gap-3">
          {(order.status === 'DELIVERED' || order.status === 'PAID') && (
            <Button onClick={() => handleBuyAgain(order.items)} variant="outline">
              <RefreshCw className="mr-2 h-4 w-4" />
              Comprar Nuevamente
            </Button>
          )}
          {order.status === 'SHIPPED' && order.trackingUrl && (
            <Button asChild>
              <Link href={order.trackingUrl} target="_blank">
                <Truck className="mr-2 h-4 w-4" />
                Seguir Envío
              </Link>
            </Button>
          )}
        </div>
      </div>

      <div className="grid gap-8 md:grid-cols-3">
        {/* Left Column - Order Items */}
        <div className="md:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ShoppingBag className="h-5 w-5" />
                Productos ({order.items.reduce((acc, item) => acc + item.quantity, 0)})
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="divide-y divide-gray-100">
                {order.items.map((item) => (
                  <div key={item.id} className="py-4 flex gap-4">
                    <div className="h-20 w-20 flex-shrink-0 overflow-hidden rounded-md border border-gray-200 bg-gray-50">
                      <Image
                        src={item.image || '/placeholder.jpg'}
                        alt={item.name}
                        width={80}
                        height={80}
                        className="h-full w-full object-cover object-center"
                      />
                    </div>
                    <div className="flex flex-1 flex-col justify-between">
                      <div className="flex justify-between">
                        <div>
                          <h3 className="text-sm font-medium text-gray-900">
                            {item.name}
                          </h3>
                          <p className="mt-1 text-sm text-gray-500">Cantidad: {item.quantity}</p>
                        </div>
                        <p className="text-sm font-medium text-gray-900">
                          {formatCurrency(item.unitPrice * item.quantity)}
                        </p>
                      </div>
                      <div className="mt-2 text-xs text-gray-500">
                        Precio unitario: {formatCurrency(item.unitPrice)}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Payment Info Card */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CreditCard className="h-5 w-5" />
                Información de Pago
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-sm text-gray-600">
                <p>Método de pago: Mercado Pago</p>
                <p>Estado: {getOrderStatusLabel(order.status)}</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Summary */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Resumen de Orden</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Subtotal</span>
                <span className="font-medium">{formatCurrency(order.subtotal)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Envío</span>
                <span className="font-medium">
                  {order.shippingTotal > 0 ? formatCurrency(order.shippingTotal) : 'Gratis'}
                </span>
              </div>
              {order.discountTotal > 0 && (
                <div className="flex justify-between text-sm text-green-600">
                  <span>Descuento</span>
                  <span>-{formatCurrency(order.discountTotal)}</span>
                </div>
              )}
              <Separator />
              <div className="flex justify-between text-lg font-bold">
                <span>Total</span>
                <span>{formatCurrency(order.total)}</span>
              </div>
            </CardContent>
            <CardFooter>
              <Button className="w-full" variant="outline" asChild>
                <Link href="/products">Seguir Comprando</Link>
              </Button>
            </CardFooter>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="h-5 w-5" />
                Envío
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600">
                {/* Note: Address is not currently in Order interface. Placeholder. */}
                La dirección de envío se confirmará en el correo electrónico.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}