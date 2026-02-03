'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuthStore } from '@/store/useAuthStore'
import { useCartStore } from '@/store/useCartStore'
import { OrderService } from '@/services/order.service'
import { Order, OrderItem, OrderStatus } from '@/types/order'
import { Product } from '@/types/product'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { Skeleton } from '@/components/ui/skeleton'
import { useToast } from '@/hooks/use-toast'
import { format } from 'date-fns'
import { es } from 'date-fns/locale'
import { getOrderStatusLabel } from '@/lib/translations'
import { Search, Package, Calendar, DollarSign, ExternalLink, RefreshCw, ChevronLeft, ChevronRight, ShoppingBag, Truck } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'

export default function MyOrdersPage() {
  const router = useRouter()
  const { user, accessToken } = useAuthStore()
  const { addToCart } = useCartStore()
  const { toast } = useToast()

  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)
  const [total, setTotal] = useState(0)
  const [page, setPage] = useState(1)
  const [lastPage, setLastPage] = useState(1)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<string>('all')
  const [dateFilter, setDateFilter] = useState<string>('all')

  // Auth check
  useEffect(() => {
    if (!accessToken && !loading) {
      router.push('/auth/login?redirect=/orders')
    }
  }, [accessToken, loading, router])

  const fetchOrders = async () => {
    setLoading(true)
    try {
      let fromDate: string | undefined
      if (dateFilter === '30days') {
        const d = new Date()
        d.setDate(d.getDate() - 30)
        fromDate = d.toISOString()
      } else if (dateFilter === '3months') {
        const d = new Date()
        d.setMonth(d.getMonth() - 3)
        fromDate = d.toISOString()
      } else if (dateFilter === 'year') {
        const d = new Date()
        d.setFullYear(d.getFullYear() - 1)
        fromDate = d.toISOString()
      }

      const data = await OrderService.getMyOrders({
        page,
        limit: 10,
        search,
        status: statusFilter === 'all' ? undefined : statusFilter,
        fromDate,
      })
      setOrders(data.orders)
      setTotal(data.total)
      setLastPage(data.lastPage)
    } catch (error) {
      console.error('Error fetching orders:', error)
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'No se pudieron cargar tus órdenes.',
      })
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (accessToken) {
      const debounce = setTimeout(() => {
        fetchOrders()
      }, 300)
      return () => clearTimeout(debounce)
    }
  }, [page, search, statusFilter, accessToken])

  const handleBuyAgain = async (items: OrderItem[]) => {
    try {
      toast({
        title: 'Añadiendo al carrito...',
        description: 'Por favor espera.',
      })

      for (const item of items) {
        // Construct a partial product object sufficient for addToCart
        const product: Product = {
          id: item.sku, // Assuming SKU matches Product ID based on current system
          name: item.name,
          price: item.unitPrice,
          image: item.image || '/placeholder.jpg',
          description: '',
          category: '',
          stock: 999, // We don't know stock here, relying on cart service validation
          rating: 0,
          reviews: 0,
          featured: false,
          sale: false,
          images: [item.image || '/placeholder.jpg'],
        }
        await addToCart(product, item.quantity)
      }

      toast({
        title: 'Productos añadidos',
        description: 'Los productos de la orden se han añadido al carrito.',
      })
      router.push('/cart')
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'No se pudieron añadir los productos al carrito.',
      })
    }
  }

  const getStatusColor = (status: OrderStatus) => {
    switch (status) {
      case 'PAID':
      case 'DELIVERED':
        return 'bg-green-100 text-green-800 border-green-200 hover:bg-green-200'
      case 'PENDING':
      case 'PROCESSING':
        return 'bg-blue-100 text-blue-800 border-blue-200 hover:bg-blue-200'
      case 'SHIPPED':
        return 'bg-purple-100 text-purple-800 border-purple-200 hover:bg-purple-200'
      case 'CANCELLED':
      case 'FAILED':
      case 'REFUNDED':
        return 'bg-red-100 text-red-800 border-red-200 hover:bg-red-200'
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200 hover:bg-gray-200'
    }
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('es-AR', {
      style: 'currency',
      currency: 'ARS',
    }).format(amount)
  }

  if (!accessToken) return null // Prevent flash before redirect

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Mis Órdenes</h1>
        <p className="text-gray-600">Revisa el historial de tus compras y su estado actual.</p>
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
          <Input placeholder="Buscar por número de orden..." className="pl-8" value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-full md:w-[200px]">
            <SelectValue placeholder="Estado" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todos los estados</SelectItem>
            <SelectItem value="PENDING">Pendiente</SelectItem>
            <SelectItem value="PAID">Pagado</SelectItem>
            <SelectItem value="PROCESSING">En Proceso</SelectItem>
            <SelectItem value="SHIPPED">Enviado</SelectItem>
            <SelectItem value="DELIVERED">Entregado</SelectItem>
            <SelectItem value="CANCELLED">Cancelado</SelectItem>
          </SelectContent>
        </Select>

        <Select value={dateFilter} onValueChange={setDateFilter}>
          <SelectTrigger className="w-full md:w-[200px]">
            <SelectValue placeholder="Período" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todo el historial</SelectItem>
            <SelectItem value="30days">Últimos 30 días</SelectItem>
            <SelectItem value="3months">Últimos 3 meses</SelectItem>
            <SelectItem value="year">Último año</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Orders List */}
      {loading && orders.length === 0 ? (
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <Card key={i} className="w-full">
              <CardHeader>
                <Skeleton className="h-6 w-1/4" />
              </CardHeader>
              <CardContent>
                <Skeleton className="h-24 w-full" />
              </CardContent>
            </Card>
          ))}
        </div>
      ) : orders.length === 0 ? (
        <Card className="text-center py-12">
          <CardContent>
            <div className="flex justify-center mb-4">
              <ShoppingBag className="h-16 w-16 text-gray-300" />
            </div>
            <h3 className="text-xl font-medium text-gray-900 mb-2">No tienes órdenes aún</h3>
            <p className="text-gray-500 mb-6">¡Explora nuestro catálogo y realiza tu primera compra!</p>
            <Button asChild>
              <Link href="/products">Ver Productos</Link>
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-6">
          {orders.map((order) => (
            <Card key={order.id} className="overflow-hidden border-gray-200 shadow-sm hover:shadow-md transition-shadow">
              <CardHeader className="bg-gray-50 border-b border-gray-100 py-4">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-gray-900">Orden #{order.id.slice(0, 8)}...</span>
                      <Badge className={getStatusColor(order.status)} variant="outline">
                        {getOrderStatusLabel(order.status)}
                      </Badge>
                    </div>
                    <div className="flex items-center text-sm text-gray-500 gap-4">
                      <div className="flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5" />
                        {format(new Date(order.createdAt), "d 'de' MMMM, yyyy", { locale: es })}
                      </div>
                      <div className="flex items-center gap-1 font-medium text-gray-900">
                        <DollarSign className="h-3.5 w-3.5" />
                        {formatCurrency(order.total)}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Button variant="outline" size="sm" asChild>
                      <Link href={`/orders/${order.id}`}>Ver Detalles</Link>
                    </Button>
                    {order.status === 'DELIVERED' || order.status === 'PAID' ? (
                      <Button size="sm" onClick={() => handleBuyAgain(order.items)}>
                        <RefreshCw className="mr-2 h-3.5 w-3.5" />
                        Comprar Nuevamente
                      </Button>
                    ) : null}
                    {order.status === 'SHIPPED' && (
                      <Button size="sm" variant="secondary" asChild>
                        <Link href="#" target="_blank">
                          <Truck className="mr-2 h-3.5 w-3.5" />
                          Seguimiento
                        </Link>
                      </Button>
                    )}
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="flex flex-wrap gap-4">
                  {order.items.slice(0, 4).map((item) => (
                    <div key={item.id} className="relative group">
                      <div className="h-20 w-20 rounded-md border border-gray-200 overflow-hidden bg-white">
                        <Image src={item.image || 'https://via.placeholder.com/150'} alt={item.name} width={80} height={80} className="h-full w-full object-cover object-center" />
                      </div>
                      <div className="absolute -top-2 -right-2 bg-gray-900 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">{item.quantity}</div>
                      {/* Tooltip for product name */}
                      <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 bg-gray-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 whitespace-nowrap z-10 pointer-events-none">
                        {item.name}
                      </div>
                    </div>
                  ))}
                  {order.items.length > 4 && (
                    <div className="h-20 w-20 rounded-md border border-gray-200 bg-gray-50 flex items-center justify-center text-gray-500 font-medium text-sm">
                      +{order.items.length - 4} más
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Pagination */}
      {lastPage > 1 && (
        <div className="flex justify-center items-center gap-4 mt-8">
          <Button variant="outline" size="icon" onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page === 1}>
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <span className="text-sm text-gray-600">
            Página {page} de {lastPage}
          </span>
          <Button variant="outline" size="icon" onClick={() => setPage((p) => Math.min(lastPage, p + 1))} disabled={page === lastPage}>
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      )}
    </div>
  )
}
