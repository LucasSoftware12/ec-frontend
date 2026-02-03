'use client'

import React, { useState, useEffect } from 'react'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger, SheetFooter } from '@/components/ui/sheet'
import { MoreHorizontal, Eye, Search, ChevronLeft, ChevronRight, Filter, XCircle, CheckCircle, Clock, Truck, Package } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { OrderService } from '@/services/order.service'
import { Order, OrderStatus } from '@/types/order'
import { useToast } from '@/hooks/use-toast'
import { format } from 'date-fns'
import { es } from 'date-fns/locale'
import { getOrderStatusLabel, ORDER_STATUS_LABELS } from '@/lib/translations'

export default function AdminOrderTable() {
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)
  const [total, setTotal] = useState(0)
  const [page, setPage] = useState(1)
  const [lastPage, setLastPage] = useState(1)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<string>('all')
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null)
  const [isSheetOpen, setIsSheetOpen] = useState(false)
  const { toast } = useToast()

  const fetchOrders = async () => {
    setLoading(true)
    try {
      const data = await OrderService.getAll({
        page,
        limit: 10,
        search,
        status: statusFilter === 'all' ? undefined : statusFilter,
      })
      setOrders(data.orders)
      setTotal(data.total)
      setLastPage(data.lastPage)
    } catch (error) {
      console.error('Error fetching orders:', error)
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'No se pudieron cargar las órdenes',
      })
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    const debounce = setTimeout(() => {
      fetchOrders()
    }, 300)
    return () => clearTimeout(debounce)
  }, [page, search, statusFilter])

  const handleStatusUpdate = async (id: string, newStatus: OrderStatus) => {
    try {
      await OrderService.updateStatus(id, newStatus)
      toast({
        title: 'Estado actualizado',
        description: `La orden ha sido marcada como ${getOrderStatusLabel(newStatus)}`,
      })
      fetchOrders()
      if (selectedOrder && selectedOrder.id === id) {
        setSelectedOrder({ ...selectedOrder, status: newStatus })
      }
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'No se pudo actualizar el estado de la orden',
      })
    }
  }

  const getStatusColor = (status: OrderStatus) => {
    switch (status) {
      case 'PAID':
      case 'COMPLETED':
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

  const getStatusIcon = (status: OrderStatus) => {
    switch (status) {
      case 'PAID':
      case 'COMPLETED':
      case 'DELIVERED':
        return <CheckCircle className="w-3 h-3 mr-1" />
      case 'PENDING':
      case 'PROCESSING':
        return <Clock className="w-3 h-3 mr-1" />
      case 'SHIPPED':
        return <Truck className="w-3 h-3 mr-1" />
      case 'CANCELLED':
      case 'FAILED':
      case 'REFUNDED':
        return <XCircle className="w-3 h-3 mr-1" />
      default:
        return null
    }
  }

  const formatCurrency = (amount: number) => {
    // Assuming amount is in cents
    return new Intl.NumberFormat('es-AR', {
      style: 'currency',
      currency: 'ARS',
    }).format(amount / 100)
  }

  return (
    <div className="space-y-4">
      {/* Header Actions */}
      <div className="flex flex-col sm:flex-row gap-4 justify-end items-center">
        <div className="flex gap-2">
          {/* Reservation for future global order actions */}
        </div>
      </div>

      {/* Filters - Standardized */}
      <div className="flex flex-col sm:flex-row gap-4 bg-white p-4 rounded-lg border shadow-sm">
        <div className="relative flex-1">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
          <Input 
            placeholder="Buscar por ID de orden o usuario..." 
            value={search} 
            onChange={(e) => {
              setSearch(e.target.value)
              setPage(1)
            }} 
            className="pl-8 w-full" 
          />
        </div>
        <div className="flex items-center gap-2 w-full md:w-auto">
          <Select value={statusFilter} onValueChange={(v) => {
            setStatusFilter(v)
            setPage(1)
          }}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Estado" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos</SelectItem>
              {Object.entries(ORDER_STATUS_LABELS).map(([status, label]) => (
                <SelectItem key={status} value={status}>
                  {label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Table - Standardized Wrapper */}
      <div className="rounded-lg border bg-white overflow-hidden shadow-sm">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[100px]">Orden #</TableHead>
              <TableHead>Fecha</TableHead>
              <TableHead>Cliente</TableHead>
              <TableHead>Estado</TableHead>
              <TableHead className="text-right">Total</TableHead>
              <TableHead className="text-right">Acciones</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={6} className="h-24 text-center">
                  Cargando órdenes...
                </TableCell>
              </TableRow>
            ) : orders.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="h-24 text-center text-muted-foreground">
                  No se encontraron órdenes.
                </TableCell>
              </TableRow>
            ) : (
              orders.map((order) => (
                <TableRow key={order.id}>
                  <TableCell className="font-medium font-mono text-xs">{order.id.substring(0, 8)}...</TableCell>
                  <TableCell>{format(new Date(order.createdAt), 'dd MMM yyyy', { locale: es })}</TableCell>
                  <TableCell>
                    <div className="flex flex-col">
                      <span className="font-medium">{order.fullName || 'Sin Nombre'}</span>
                      <span className="text-xs text-gray-500">{order.email || order.userId}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className={`${getStatusColor(order.status)} flex w-fit items-center`}>
                      {getStatusIcon(order.status)}
                      {getOrderStatusLabel(order.status)}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right font-medium">{formatCurrency(order.total)}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => {
                          setSelectedOrder(order)
                          setIsSheetOpen(true)
                        }}
                      >
                        <Eye className="h-4 w-4" />
                      </Button>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" className="h-8 w-8 p-0">
                            <span className="sr-only">Abrir menú</span>
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuLabel>Acciones</DropdownMenuLabel>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem
                            onClick={() => {
                              setSelectedOrder(order)
                              setIsSheetOpen(true)
                            }}
                          >
                            Ver detalles completos
                          </DropdownMenuItem>
                          {order.status !== 'CANCELLED' && order.status !== 'DELIVERED' && (
                            <DropdownMenuItem onClick={() => handleStatusUpdate(order.id, 'CANCELLED')} className="text-red-600">
                              Cancelar Orden
                            </DropdownMenuItem>
                          )}
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>

        {/* Standardized Pagination Footer */}
        <div className="flex items-center justify-between p-4 border-t bg-white">
          <div className="text-sm text-gray-500">
            Mostrando {(page - 1) * 10 + 1} a {Math.min(page * 10, total)} de {total} resultados
          </div>
          <div className="flex items-center gap-2">
            <Button 
              variant="outline" 
              size="sm" 
              onClick={() => setPage((p) => Math.max(1, p - 1))} 
              disabled={page === 1}
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <span className="text-sm font-medium">
              Página {page} de {lastPage}
            </span>
            <Button 
              variant="outline" 
              size="sm" 
              onClick={() => setPage((p) => Math.min(lastPage, p + 1))} 
              disabled={page === lastPage}
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Order Details Sheet */}
      <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
        <SheetContent className="sm:max-w-xl overflow-y-auto">
          <SheetHeader className="mb-6">
            <SheetTitle>Detalles de la Orden</SheetTitle>
            <SheetDescription>Orden #{selectedOrder?.id}</SheetDescription>
          </SheetHeader>

          {selectedOrder && (
            <div className="space-y-6">
              {/* Status & Date */}
              <div className="grid grid-cols-2 gap-4 p-4 bg-gray-50 rounded-lg">
                <div>
                  <p className="text-xs text-gray-500 uppercase font-semibold">Fecha</p>
                  <p className="text-sm">{format(new Date(selectedOrder.createdAt), 'PPP p', { locale: es })}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase font-semibold">Estado</p>
                  <Badge variant="outline" className={`${getStatusColor(selectedOrder.status)} mt-1`}>
                    {getOrderStatusLabel(selectedOrder.status)}
                  </Badge>
                </div>
                <div className="col-span-2">
                  <p className="text-xs text-gray-500 uppercase font-semibold">ID de Usuario</p>
                  <p className="text-sm font-mono text-gray-700 break-all">{selectedOrder.userId}</p>
                </div>
              </div>

              {/* Customer Info */}
              <div>
                <h3 className="text-sm font-semibold mb-3 flex items-center">
                  <Eye className="w-4 h-4 mr-2" />
                  Información del Cliente
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 border rounded-lg p-4 bg-white shadow-sm">
                  <div className="space-y-1">
                    <p className="text-xs text-muted-foreground uppercase font-medium">Nombre Completo</p>
                    <p className="text-sm font-medium">{selectedOrder.fullName || 'No especificado'}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs text-muted-foreground uppercase font-medium">Email</p>
                    <p className="text-sm font-medium">{selectedOrder.email || 'No especificado'}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs text-muted-foreground uppercase font-medium">Teléfono</p>
                    <p className="text-sm font-medium">{selectedOrder.phone || 'No especificado'}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs text-muted-foreground uppercase font-medium">DNI/ID</p>
                    <p className="text-sm font-medium font-mono">{selectedOrder.dni || 'No especificado'}</p>
                  </div>
                  <div className="col-span-1 md:col-span-2 space-y-1 border-t pt-2">
                    <p className="text-xs text-muted-foreground uppercase font-medium">Dirección de Envío</p>
                    <p className="text-sm font-medium">
                      {selectedOrder.address}, {selectedOrder.city}, {selectedOrder.province}, {selectedOrder.country} ({selectedOrder.postalCode})
                    </p>
                  </div>
                  <div className="col-span-1 md:col-span-2 space-y-1 border-t pt-2">
                    <p className="text-xs text-muted-foreground uppercase font-medium">ID de Usuario (Sistema)</p>
                    <p className="text-xs font-mono text-gray-400 break-all">{selectedOrder.userId}</p>
                  </div>
                </div>
              </div>

              {/* Items */}
              <div>
                <h3 className="text-sm font-semibold mb-3 flex items-center">
                  <Package className="w-4 h-4 mr-2" />
                  Items ({selectedOrder.items?.length || 0})
                </h3>
                <div className="border rounded-lg divide-y">
                  {selectedOrder.items?.map((item) => (
                    <div key={item.id} className="p-3 flex justify-between items-center">
                      <div>
                        <p className="font-medium text-sm">{item.name}</p>
                        <p className="text-xs text-gray-500">SKU: {item.sku}</p>
                        <p className="text-xs text-gray-500">
                          {item.quantity} x {formatCurrency(item.unitPrice)}
                        </p>
                      </div>
                      <p className="font-medium text-sm">{formatCurrency(item.total)}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Summary */}
              <div>
                <h3 className="text-sm font-semibold mb-3">Resumen Financiero</h3>
                <div className="bg-gray-50 p-4 rounded-lg space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Subtotal</span>
                    <span>{formatCurrency(selectedOrder.subtotal)}</span>
                  </div>
                  {selectedOrder.discountTotal > 0 && (
                    <div className="flex justify-between text-sm text-green-600">
                      <span>Descuentos</span>
                      <span>-{formatCurrency(selectedOrder.discountTotal)}</span>
                    </div>
                  )}
                  {selectedOrder.shippingTotal > 0 && (
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Envío</span>
                      <span>{formatCurrency(selectedOrder.shippingTotal)}</span>
                    </div>
                  )}
                  {selectedOrder.taxTotal > 0 && (
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Impuestos</span>
                      <span>{formatCurrency(selectedOrder.taxTotal)}</span>
                    </div>
                  )}
                  <div className="border-t pt-2 mt-2 flex justify-between font-bold text-lg">
                    <span>Total</span>
                    <span>{formatCurrency(selectedOrder.total)}</span>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="pt-4 border-t">
                <h3 className="text-sm font-semibold mb-3">Acciones Rápidas</h3>
                <div className="flex flex-wrap gap-2">
                  {selectedOrder.status === 'PENDING' && (
                    <Button size="sm" onClick={() => handleStatusUpdate(selectedOrder.id, 'PAID')} className="bg-green-600 hover:bg-green-700">
                      Marcar como Pagado
                    </Button>
                  )}
                  {(selectedOrder.status === 'PAID' || selectedOrder.status === 'PROCESSING') && (
                    <Button size="sm" onClick={() => handleStatusUpdate(selectedOrder.id, 'SHIPPED')} className="bg-purple-600 hover:bg-purple-700">
                      Marcar como Enviado
                    </Button>
                  )}
                  {selectedOrder.status === 'SHIPPED' && (
                    <Button size="sm" onClick={() => handleStatusUpdate(selectedOrder.id, 'DELIVERED')} className="bg-blue-600 hover:bg-blue-700">
                      Marcar como Entregado
                    </Button>
                  )}
                  {['PENDING', 'PAID', 'PROCESSING'].includes(selectedOrder.status) && (
                    <Button size="sm" variant="destructive" onClick={() => handleStatusUpdate(selectedOrder.id, 'CANCELLED')}>
                      Cancelar Orden
                    </Button>
                  )}
                </div>
              </div>
            </div>
          )}

          <SheetFooter className="mt-8">
            <Button variant="outline" onClick={() => setIsSheetOpen(false)}>
              Cerrar
            </Button>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </div>
  )
}
