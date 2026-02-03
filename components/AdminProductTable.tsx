'use client'

import React, { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { MoreHorizontal, Pencil, Trash, Eye, Plus, Search, ChevronLeft, ChevronRight, AlertTriangle, Download, RefreshCcw, Upload } from 'lucide-react'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { ProductService, ProductParams } from '@/services/product.service'
import { Product } from '@/types/product'
import { useToast } from '@/hooks/use-toast'
import { Badge } from '@/components/ui/badge'

export default function AdminProductTable() {
  const router = useRouter()
  const { toast } = useToast()
  const fileInputRef = React.useRef<HTMLInputElement>(null)

  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [importing, setImporting] = useState(false)
  const [total, setTotal] = useState(0)
  const [page, setPage] = useState(1)
  const [lastPage, setLastPage] = useState(1)

  // Filter states
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState<string>('all')
  const [status, setStatus] = useState<string>('all')
  const [activeTab, setActiveTab] = useState('active')
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)
  const [deleteId, setDeleteId] = useState<string | null>(null)
  const [detailsDialogOpen, setDetailsDialogOpen] = useState(false)
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)

  const fetchProducts = async () => {
    setLoading(true)
    try {
      const isActiveParam = activeTab === 'deleted' ? undefined : status === 'all' ? 'all' : status === 'active'
      const params: ProductParams = {
        page,
        limit: 10,
        search: search || undefined,
        categoryId: category !== 'all' ? category : undefined,
        isActive: isActiveParam,
        deleted: activeTab === 'deleted',
      }

      const data = await ProductService.getAll(params)
      setProducts(data.products)
      setTotal(data.total)
      setLastPage(data.lastPage)
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'No se pudieron cargar los productos',
      })
    } finally {
      setLoading(false)
    }
  }

  const handleViewDetails = (product: Product) => {
    setSelectedProduct(product)
    setDetailsDialogOpen(true)
  }

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchProducts()
    }, 500)
    return () => clearTimeout(timer)
  }, [page, search, category, status, activeTab])

  const handleDeleteClick = (id: string) => {
    setDeleteId(id)
    setDeleteDialogOpen(true)
  }

  const handleRestore = async (id: string) => {
    try {
      await ProductService.restore(id)
      toast({
        title: 'Producto restaurado',
        description: 'El producto ha sido activado nuevamente',
      })
      fetchProducts()
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'No se pudo restaurar el producto',
      })
    }
  }

  const confirmDelete = async (type: 'logical' | 'physical') => {
    if (!deleteId) return

    // If we are in deleted tab, default to physical delete if logical was requested but that doesn't make sense
    // Actually, AdminUserTable logic: if deleted tab -> hard delete. if active tab -> soft delete.
    // AdminProductTable confirmDelete is called with explicit type by the Dialog currently (I need to check Dialog)
    // I should update confirmDelete to ignore type param and rely on activeTab if I change the Dialog,
    // OR keep it flexible.
    // Let's adapt it to use activeTab logic if type is not strictly provided, or just override.

    const finalType = activeTab === 'deleted' ? 'physical' : 'logical'

    try {
      const result = await ProductService.delete(deleteId, finalType)
      if (result.success) {
        toast({
          title: 'Producto eliminado',
          description: `El producto ha sido eliminado ${finalType === 'logical' ? 'lógicamente' : 'físicamente'}`,
        })
        fetchProducts()
      } else {
        throw new Error(result.message || 'Falló la eliminación')
      }
    } catch (error: any) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: error.message || 'No se pudo eliminar el producto',
      })
    } finally {
      setDeleteDialogOpen(false)
      setDeleteId(null)
    }
  }

  const handleExportCSV = async () => {
    try {
      toast({
        title: 'Generando CSV',
        description: 'Por favor espere mientras se descargan todos los productos...',
      })

      // Fetch all products for export (limit high enough)
      const data = await ProductService.getAll({ limit: 1000 })
      const allProducts = data.products

      const headers = ['ID', 'Nombre', 'Descripción', 'Precio', 'Stock', 'Categoría', 'Estado', 'Imagen']
      const csvContent = [
        headers.join(','),
        ...allProducts.map((p) =>
          [p.id, `"${p.name.replace(/"/g, '""')}"`, `"${p.description.replace(/"/g, '""')}"`, p.price, p.stock, p.category, p.isActive ? 'Activo' : 'Inactivo', p.image].join(',')
        ),
      ].join('\n')

      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
      const url = URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.setAttribute('href', url)
      link.setAttribute('download', `productos_${new Date().toISOString().split('T')[0]}.csv`)
      link.style.visibility = 'hidden'
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)

      toast({
        title: 'Exportación completada',
        description: 'El archivo CSV ha sido descargado.',
      })
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'No se pudo exportar los productos',
      })
    }
  }

  const handleImportCSV = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setImporting(true)
    const reader = new FileReader()

    reader.onload = async (event) => {
      try {
        const text = event.target?.result as string
        if (!text) throw new Error('El archivo está vacío')

        const lines = text.split(/\r?\n/).filter((line) => line.trim() !== '')
        if (lines.length < 2) throw new Error('El archivo no tiene suficientes datos')

        const headers = lines[0].split(',').map((h) => h.trim().toLowerCase())
        const rows = lines.slice(1)

        const requiredHeaders = ['nombre', 'precio', 'categoría']
        const hasRequired = requiredHeaders.every((h) => headers.includes(h))

        if (!hasRequired) {
          throw new Error('Formato CSV inválido. Debe incluir: Nombre, Precio, Categoría')
        }

        let successCount = 0
        let errorCount = 0

        for (const row of rows) {
          const values = row.split(',').map((v) => v.trim())
          const productData: any = {}

          headers.forEach((header, index) => {
            const value = values[index]
            if (header === 'nombre') productData.name = value
            if (header === 'descripción' || header === 'descripcion') productData.description = value
            if (header === 'precio') productData.price = parseFloat(value)
            if (header === 'stock') productData.stock = parseInt(value, 10)
            if (header === 'categoría' || header === 'categoria') productData.categoryName = value
          })

          if (productData.name && !isNaN(productData.price)) {
            try {
              await ProductService.create(productData)
              successCount++
            } catch (err) {
              console.error('Error al importar fila:', row, err)
              errorCount++
            }
          } else {
            errorCount++
          }
        }

        toast({
          title: 'Importación finalizada',
          description: `Se crearon ${successCount} productos con éxito. ${errorCount} errores.`,
          variant: errorCount > 0 ? 'default' : 'default',
        })
        fetchProducts()
      } catch (error: any) {
        toast({
          variant: 'destructive',
          title: 'Error de importación',
          description: error.message,
        })
      } finally {
        setImporting(false)
        if (fileInputRef.current) fileInputRef.current.value = ''
      }
    }

    reader.readAsText(file)
  }

  return (
    <div className="space-y-4">
      {/* Header Actions */}
      <div className="flex flex-col sm:flex-row gap-4 justify-end items-center">
        <div className="flex gap-2">
          <input
            type="file"
            accept=".csv"
            className="hidden"
            ref={fileInputRef}
            onChange={handleImportCSV}
          />
          <Button variant="outline" onClick={() => fileInputRef.current?.click()} disabled={importing}>
            <Upload className="mr-2 h-4 w-4" /> {importing ? 'Importando...' : 'Importar CSV'}
          </Button>
          <Button variant="outline" onClick={handleExportCSV}>
            <Download className="mr-2 h-4 w-4" /> Exportar CSV
          </Button>
          <Button onClick={() => router.push('/admin/products/new')}>
            <Plus className="mr-2 h-4 w-4" /> Nuevo Producto
          </Button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4 bg-white p-4 rounded-lg border shadow-sm">
        <div className="relative flex-1">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
          <Input placeholder="Buscar por nombre..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-8" />
        </div>
        <Select value={status} onValueChange={setStatus}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Estado" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todos</SelectItem>
            <SelectItem value="active">Activo</SelectItem>
            <SelectItem value="inactive">Inactivo</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Tabs defaultValue="active" value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="mb-4">
          <TabsTrigger value="active">Activos</TabsTrigger>
        <TabsTrigger value="deleted">Papelera</TabsTrigger>
      </TabsList>

      {/* Table */}
      <div className="bg-white rounded-lg border overflow-hidden shadow-sm">
        <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[80px]">Imagen</TableHead>
                <TableHead>Nombre</TableHead>
                <TableHead>Categoría</TableHead>
                <TableHead>Precio</TableHead>
                <TableHead>Stock</TableHead>
                <TableHead>Estado</TableHead>
                {activeTab === 'deleted' && <TableHead>Eliminado En</TableHead>}
                {activeTab !== 'deleted' && <TableHead>Fecha Creación</TableHead>}
                <TableHead className="text-right">Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={7} className="text-center py-10">
                    Cargando...
                  </TableCell>
                </TableRow>
              ) : products.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} className="text-center py-10">
                    No se encontraron productos
                  </TableCell>
                </TableRow>
              ) : (
                products.map((product) => (
                  <TableRow key={product.id}>
                    <TableCell>
                      <div className="relative w-12 h-12 rounded-md overflow-hidden">
                        <Image src={product.image} alt={product.name} fill className="object-cover" />
                      </div>
                    </TableCell>
                    <TableCell className="font-medium">
                      <div className="flex flex-col">
                        <span>{product.name}</span>
                        <span className="text-xs text-gray-500 truncate max-w-[200px]">{product.description}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className="capitalize">
                        {product.category}
                      </Badge>
                    </TableCell>
                    <TableCell>${product.price.toFixed(2)}</TableCell>
                    <TableCell>
                      <span className={product.stock < 10 ? 'text-red-600 font-medium' : 'text-green-600'}>{product.stock}</span>
                    </TableCell>
                    <TableCell>
                      <Badge variant={product.isActive ? 'default' : 'secondary'}>{product.isActive ? 'Activo' : 'Inactivo'}</Badge>
                    </TableCell>
                    {activeTab === 'deleted' && <TableCell>{product.deletedAt ? new Date(product.deletedAt).toLocaleDateString() : '-'}</TableCell>}
                    {activeTab !== 'deleted' && <TableCell>{product.createdAt ? new Date(product.createdAt).toLocaleDateString() : '-'}</TableCell>}
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" className="h-8 w-8 p-0">
                            <span className="sr-only">Abrir menú</span>
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuLabel>Acciones</DropdownMenuLabel>
                          {activeTab === 'active' ? (
                            <>
                              <DropdownMenuItem onClick={() => handleViewDetails(product)}>
                                <Eye className="mr-2 h-4 w-4" /> Ver Detalles
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => router.push(`/admin/products/${product.id}`)}>
                                <Pencil className="mr-2 h-4 w-4" /> Editar
                              </DropdownMenuItem>
                              <DropdownMenuSeparator />
                              <DropdownMenuItem className="text-red-600" onClick={() => handleDeleteClick(product.id)}>
                                <Trash className="mr-2 h-4 w-4" /> Mover a papelera
                              </DropdownMenuItem>
                            </>
                          ) : (
                            <>
                              <DropdownMenuItem onClick={() => handleRestore(product.id)}>
                                <RefreshCcw className="mr-2 h-4 w-4" /> Restaurar
                              </DropdownMenuItem>
                              <DropdownMenuSeparator />
                              <DropdownMenuItem className="text-red-600" onClick={() => handleDeleteClick(product.id)}>
                                <Trash className="mr-2 h-4 w-4" /> Eliminar permanentemente
                              </DropdownMenuItem>
                            </>
                          )}
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>

          {/* Pagination */}
          <div className="flex items-center justify-between p-4 border-t">
            <div className="text-sm text-gray-500">
              Mostrando {(page - 1) * 10 + 1} a {Math.min(page * 10, total)} de {total} resultados
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page === 1}>
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <span className="text-sm font-medium">
                Página {page} de {lastPage}
              </span>
              <Button variant="outline" size="sm" onClick={() => setPage((p) => Math.min(lastPage, p + 1))} disabled={page === lastPage}>
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </Tabs>

      <Dialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{activeTab === 'deleted' ? '¿Eliminar permanentemente?' : '¿Mover a papelera?'}</DialogTitle>
            <DialogDescription>
              {activeTab === 'deleted'
                ? 'Esta acción no se puede deshacer. Esto eliminará permanentemente el producto y sus datos asociados.'
                : 'El producto dejará de ser visible para los clientes pero podrá ser restaurado desde la papelera.'}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteDialogOpen(false)}>
              Cancelar
            </Button>
            <Button variant="destructive" onClick={() => confirmDelete(activeTab === 'deleted' ? 'physical' : 'logical')}>
              {activeTab === 'deleted' ? 'Eliminar permanentemente' : 'Mover a papelera'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <Dialog open={detailsDialogOpen} onOpenChange={setDetailsDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Detalles del Producto</DialogTitle>
            <DialogDescription>Información resumida del producto seleccionado</DialogDescription>
          </DialogHeader>
          {selectedProduct && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="sm:col-span-1">
                <div className="relative w-full aspect-square rounded-md overflow-hidden">
                  <Image src={selectedProduct.image} alt={selectedProduct.name} fill className="object-cover" />
                </div>
              </div>
              <div className="sm:col-span-2 space-y-3">
                <div className="flex items-center gap-2">
                  <h3 className="text-lg font-semibold">{selectedProduct.name}</h3>
                  <Badge variant="outline" className="capitalize">
                    {selectedProduct.category}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground">{selectedProduct.description}</p>
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <span className="text-xs text-muted-foreground">Precio</span>
                    <div className="text-base font-medium">${selectedProduct.price.toFixed(2)}</div>
                  </div>
                  <div className="space-y-1">
                    <span className="text-xs text-muted-foreground">Stock</span>
                    <div className={selectedProduct.stock < 10 ? 'text-red-600 font-medium' : 'text-green-600'}>{selectedProduct.stock}</div>
                  </div>
                  <div className="space-y-1">
                    <span className="text-xs text-muted-foreground">Estado</span>
                    <Badge variant={selectedProduct.isActive ? 'default' : 'secondary'}>{selectedProduct.isActive ? 'Activo' : 'Inactivo'}</Badge>
                  </div>
                  {selectedProduct.sale && (
                    <div className="space-y-1">
                      <span className="text-xs text-muted-foreground">Promoción</span>
                      <Badge variant="destructive">Oferta</Badge>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setDetailsDialogOpen(false)}>
              Cerrar
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
