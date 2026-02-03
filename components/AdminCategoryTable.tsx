'use client'

import React, { useState, useEffect } from 'react'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { MoreHorizontal, Pencil, Trash, Search, Plus, RefreshCcw, CheckCircle, XCircle, ChevronLeft, ChevronRight } from 'lucide-react'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { CategoryService, Category } from '@/services/category.service'
import { useToast } from '@/hooks/use-toast'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'

export default function AdminCategoryTable() {
  const { toast } = useToast()

  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [activeTab, setActiveTab] = useState('active')

  // Pagination states (matching ProductTable)
  const [page, setPage] = useState(1)
  const [total, setTotal] = useState(0)
  const [lastPage, setLastPage] = useState(1)

  // Actions
  const [createDialogOpen, setCreateDialogOpen] = useState(false)
  const [editDialogOpen, setEditDialogOpen] = useState(false)
  const [editingCategory, setEditingCategory] = useState<Category | null>(null)
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)
  const [deleteId, setDeleteId] = useState<string | null>(null)

  // Form states
  const [formData, setFormData] = useState({
    name: '',
    description: '',
  })

  const fetchCategories = async () => {
    setLoading(true)
    try {
      // Adjusted to use mock pagination logic for now as CategoryService.getAll returns array normally
      const data = await CategoryService.getAll({ deleted: activeTab === 'deleted' })
      
      // Filter by search client-side
      const filtered = data.filter(
        (cat) => cat.name.toLowerCase().includes(search.toLowerCase()) || (cat.description && cat.description.toLowerCase().includes(search.toLowerCase()))
      )
      
      setTotal(filtered.length)
      setLastPage(Math.ceil(filtered.length / 10) || 1)
      
      // Manual pagination for client-side display
      const paginated = filtered.slice((page - 1) * 10, page * 10)
      setCategories(paginated)
    } catch (error) {
      console.error('Error fetching categories:', error)
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'No se pudieron cargar las categorías',
      })
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchCategories()
  }, [activeTab, search, page])

  const handleDeleteClick = (id: string) => {
    setDeleteId(id)
    setDeleteDialogOpen(true)
  }

  const handleRestore = async (id: string) => {
    try {
      await CategoryService.restore(id)
      toast({
        title: 'Categoría restaurada',
        description: 'La categoría ha sido activada nuevamente',
      })
      fetchCategories()
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'No se pudo restaurar la categoría',
      })
    }
  }

  const toggleStatus = async (category: Category) => {
    try {
      await CategoryService.update(category.id, { isActive: !category.isActive })
      fetchCategories()
      toast({
        title: 'Estado actualizado',
        description: `Categoría ${!category.isActive ? 'activada' : 'desactivada'}`,
      })
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'No se pudo cambiar el estado',
      })
    }
  }

  const confirmDelete = async () => {
    if (!deleteId) return

    try {
      if (activeTab === 'deleted') {
        await CategoryService.hardDelete(deleteId)
        toast({
          title: 'Categoría eliminada permanentemente',
          description: 'La categoría ha sido eliminada de la base de datos',
        })
      } else {
        await CategoryService.delete(deleteId)
        toast({
          title: 'Categoría eliminada',
          description: 'La categoría ha sido movida a la papelera',
        })
      }
      fetchCategories()
    } catch (error: any) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'No se pudo eliminar la categoría',
      })
    } finally {
      setDeleteDialogOpen(false)
      setDeleteId(null)
    }
  }

  const handleEditClick = (category: Category) => {
    setEditingCategory(category)
    setFormData({
      name: category.name,
      description: category.description || '',
    })
    setEditDialogOpen(true)
  }

  const handleCreateClick = () => {
    setFormData({
      name: '',
      description: '',
    })
    setCreateDialogOpen(true)
  }

  const saveCreate = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      await CategoryService.create(formData)
      toast({
        title: 'Categoría creada',
        description: 'La nueva categoría ha sido creada exitosamente',
      })
      fetchCategories()
      setCreateDialogOpen(false)
      setFormData({ name: '', description: '' })
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'No se pudo crear la categoría',
      })
    }
  }

  const saveEdit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!editingCategory) return

    try {
      await CategoryService.update(editingCategory.id, formData)
      toast({
        title: 'Categoría actualizada',
        description: 'Los datos de la categoría han sido actualizados',
      })
      fetchCategories()
      setEditDialogOpen(false)
      setEditingCategory(null)
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'No se pudo actualizar la categoría',
      })
    }
  }

  return (
    <div className="space-y-4">
      {/* Header Actions */}
      <div className="flex flex-col sm:flex-row gap-4 justify-end items-center">
        <div className="flex gap-2">
          <Button onClick={handleCreateClick}>
            <Plus className="mr-2 h-4 w-4" /> Nueva Categoría
          </Button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4 bg-white p-4 rounded-lg border shadow-sm">
        <div className="relative flex-1">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
          <Input 
            placeholder="Buscar categorías..." 
            value={search} 
            onChange={(e) => {
              setSearch(e.target.value)
              setPage(1)
            }} 
            className="pl-8 w-full" 
          />
        </div>
        {/* Placeholder to match spacing of other tables if needed, or leave as is if flex-1 fills it */}
      </div>

      <Tabs defaultValue="active" value={activeTab} onValueChange={(v) => {
        setActiveTab(v)
        setPage(1)
      }} className="w-full">
        <TabsList className="mb-4">
          <TabsTrigger value="active">Activos</TabsTrigger>
          <TabsTrigger value="deleted">Papelera</TabsTrigger>
        </TabsList>

        {/* Table Container */}
        <div className="bg-white rounded-lg border overflow-hidden shadow-sm">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nombre</TableHead>
                <TableHead>Descripción</TableHead>
                {activeTab === 'deleted' && <TableHead>Eliminado En</TableHead>}
                {activeTab !== 'deleted' && <TableHead>Fecha Creación</TableHead>}
                <TableHead className="text-right">Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={activeTab === 'deleted' ? 4 : 4} className="h-24 text-center">
                    Cargando...
                  </TableCell>
                </TableRow>
              ) : categories.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={activeTab === 'deleted' ? 4 : 4} className="h-24 text-center">
                    No se encontraron categorías.
                  </TableCell>
                </TableRow>
              ) : (
                categories.map((category) => (
                  <TableRow key={category.id}>
                    <TableCell className="font-medium">{category.name}</TableCell>
                    <TableCell>{category.description || '-'}</TableCell>
                    {activeTab === 'deleted' && <TableCell>{category.deletedAt ? new Date(category.deletedAt).toLocaleDateString() : '-'}</TableCell>}
                    {activeTab !== 'deleted' && <TableCell>{category.createdAt ? new Date(category.createdAt).toLocaleDateString() : '-'}</TableCell>}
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
                              <DropdownMenuItem onClick={() => handleEditClick(category)}>
                                <Pencil className="mr-2 h-4 w-4" />
                                Editar
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => toggleStatus(category)}>
                                {category.isActive ? (
                                  <>
                                    <XCircle className="mr-2 h-4 w-4" />
                                    Desactivar
                                  </>
                                ) : (
                                  <>
                                    <CheckCircle className="mr-2 h-4 w-4" />
                                    Activar
                                  </>
                                )}
                              </DropdownMenuItem>
                              <DropdownMenuSeparator />
                              <DropdownMenuItem onClick={() => handleDeleteClick(category.id)} className="text-red-600">
                                <Trash className="mr-2 h-4 w-4" />
                                Mover a papelera
                              </DropdownMenuItem>
                            </>
                          ) : (
                            <>
                              <DropdownMenuItem onClick={() => handleRestore(category.id)}>
                                <RefreshCcw className="mr-2 h-4 w-4" />
                                Restaurar
                              </DropdownMenuItem>
                              <DropdownMenuSeparator />
                              <DropdownMenuItem onClick={() => handleDeleteClick(category.id)} className="text-red-600">
                                <Trash className="mr-2 h-4 w-4" />
                                Eliminar permanentemente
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

          {/* Standardized Pagination Footer */}
          <div className="flex items-center justify-between p-4 border-t">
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
      </Tabs>

      {/* Create Dialog */}
      <Dialog open={createDialogOpen} onOpenChange={setCreateDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Nueva Categoría</DialogTitle>
            <DialogDescription>Ingresa los detalles de la nueva categoría.</DialogDescription>
          </DialogHeader>
          <form onSubmit={saveCreate}>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="create-name" className="text-right text-sm">
                  Nombre
                </Label>
                <Input id="create-name" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="col-span-3" required />
              </div>
              <div className="grid grid-cols-4 items-start gap-4">
                <Label htmlFor="create-desc" className="text-right text-sm pt-2">
                  Descripción
                </Label>
                <Textarea id="create-desc" value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} className="col-span-3 min-h-[100px]" />
              </div>
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setCreateDialogOpen(false)}>
                Cancelar
              </Button>
              <Button type="submit">Crear Categoría</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Edit Dialog */}
      <Dialog open={editDialogOpen} onOpenChange={setEditDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Editar Categoría</DialogTitle>
            <DialogDescription>Modifica los detalles de la categoría.</DialogDescription>
          </DialogHeader>
          <form onSubmit={saveEdit}>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="edit-name" className="text-right">
                  Nombre
                </Label>
                <Input id="edit-name" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="col-span-3" required />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="edit-desc" className="text-right">
                  Descripción
                </Label>
                <Textarea id="edit-desc" value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} className="col-span-3" />
              </div>
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setEditDialogOpen(false)}>
                Cancelar
              </Button>
              <Button type="submit">Guardar Cambios</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{activeTab === 'deleted' ? '¿Eliminar permanentemente?' : '¿Mover a papelera?'}</DialogTitle>
            <DialogDescription>
              {activeTab === 'deleted'
                ? 'Esta acción no se puede deshacer. La categoría será eliminada definitivamente de la base de datos.'
                : 'La categoría dejará de estar visible, pero podrá ser restaurada desde la papelera.'}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteDialogOpen(false)}>
              Cancelar
            </Button>
            <Button variant="destructive" onClick={confirmDelete}>
              {activeTab === 'deleted' ? 'Eliminar permanentemente' : 'Mover a papelera'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
