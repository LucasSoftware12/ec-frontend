'use client'

import React, { useState, useEffect } from 'react'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { MoreHorizontal, Pencil, Trash, Search, ChevronLeft, ChevronRight, CheckCircle, XCircle, RefreshCcw, AlertTriangle } from 'lucide-react'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { UserService, UserParams } from '@/services/user.service'
import { User } from '@/types/user'
import { useToast } from '@/hooks/use-toast'
import { Badge } from '@/components/ui/badge'
import { Label } from '@/components/ui/label'

export default function AdminUserTable() {
  const { toast } = useToast()

  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState(true)
  const [total, setTotal] = useState(0)
  const [page, setPage] = useState(1)
  const [lastPage, setLastPage] = useState(1)

  // Filter states
  const [search, setSearch] = useState('')
  const [role, setRole] = useState<string>('all')
  const [activeTab, setActiveTab] = useState('active')

  // Actions
  const [editDialogOpen, setEditDialogOpen] = useState(false)
  const [editingUser, setEditingUser] = useState<User | null>(null)
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)
  const [deleteId, setDeleteId] = useState<string | null>(null)

  // Edit form state
  const [editFormData, setEditFormData] = useState({
    name: '',
    role: 'USER' as 'ADMIN' | 'USER',
    isActive: true,
  })

  const fetchUsers = async () => {
    setLoading(true)
    try {
      const params: UserParams = {
        page,
        limit: 10,
        search: search || undefined,
        role: role !== 'all' ? role : undefined,
        deleted: activeTab === 'deleted',
      }

      const data = await UserService.getAll(params)

      if (Array.isArray(data)) {
        setUsers(data)
        setTotal(data.length)
        setLastPage(1)
      } else if (data && data.users) {
        setUsers(data.users)
        setTotal(data.total)
        setLastPage(data.lastPage)
      } else {
        setUsers([])
        setTotal(0)
        setLastPage(1)
      }
    } catch (error) {
      console.error('Error fetching users:', error)
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'No se pudieron cargar los usuarios',
      })
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchUsers()
    }, 500)
    return () => clearTimeout(timer)
  }, [page, search, role, activeTab])

  const handleDeleteClick = (id: string) => {
    setDeleteId(id)
    setDeleteDialogOpen(true)
  }

  const confirmDelete = async () => {
    if (!deleteId) return

    try {
      if (activeTab === 'deleted') {
        await UserService.hardDelete(deleteId)
        toast({
          title: 'Usuario eliminado permanentemente',
          description: 'El usuario ha sido eliminado de la base de datos',
        })
      } else {
        await UserService.delete(deleteId)
        toast({
          title: 'Usuario desactivado',
          description: 'El usuario ha sido movido a la papelera',
        })
      }
      fetchUsers()
    } catch (error: any) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'No se pudo eliminar el usuario',
      })
    } finally {
      setDeleteDialogOpen(false)
      setDeleteId(null)
    }
  }

  const handleRestore = async (user: User) => {
    try {
      await UserService.restore(user.id)
      fetchUsers()
      toast({
        title: 'Usuario restaurado',
        description: 'El usuario ha sido activado nuevamente',
      })
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'No se pudo restaurar el usuario',
      })
    }
  }

  const handleEditClick = (user: User) => {
    setEditingUser(user)
    setEditFormData({
      name: user.name || '',
      role: (user.role as 'ADMIN' | 'USER') || 'USER',
      isActive: user.isActive,
    })
    setEditDialogOpen(true)
  }

  const saveEdit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!editingUser) return

    try {
      await UserService.update(editingUser.id, editFormData)
      toast({
        title: 'Usuario actualizado',
        description: 'Los datos del usuario han sido actualizados',
      })
      fetchUsers()
      setEditDialogOpen(false)
      setEditingUser(null)
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'No se pudo actualizar el usuario',
      })
    }
  }

  const toggleStatus = async (user: User) => {
    try {
      await UserService.update(user.id, { isActive: !user.isActive })
      fetchUsers()
      toast({
        title: 'Estado actualizado',
        description: `Usuario ${!user.isActive ? 'activado' : 'desactivado'}`,
      })
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'No se pudo cambiar el estado',
      })
    }
  }

  return (
    <div className="space-y-4">
      {/* Header Actions */}
      <div className="flex flex-col sm:flex-row gap-4 justify-end items-center">
        <div className="flex gap-2">
          {/* Reservation for future global user actions */}
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4 bg-white p-4 rounded-lg border shadow-sm">
        <div className="relative flex-1">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
          <Input 
            placeholder="Buscar por nombre o email..." 
            value={search} 
            onChange={(e) => {
              setSearch(e.target.value)
              setPage(1)
            }} 
            className="pl-8 w-full" 
          />
        </div>
        <div className="flex-none">
          <Select value={role} onValueChange={(v) => {
            setRole(v)
            setPage(1)
          }}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Filtrar por rol" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos los roles</SelectItem>
              <SelectItem value="ADMIN">Administrador</SelectItem>
              <SelectItem value="USER">Usuario</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <Tabs defaultValue="active" value={activeTab} onValueChange={(v) => {
        setActiveTab(v)
        setPage(1)
      }} className="w-full">
        <TabsList className="mb-4">
          <TabsTrigger value="active">Activos</TabsTrigger>
          <TabsTrigger value="deleted">Papelera</TabsTrigger>
        </TabsList>

      <div className="bg-white rounded-lg border overflow-hidden shadow-sm">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nombre</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Rol</TableHead>
                <TableHead>Estado</TableHead>
                {activeTab === 'deleted' && <TableHead>Eliminado En</TableHead>}
                {activeTab !== 'deleted' && <TableHead>Fecha Registro</TableHead>}
                <TableHead className="text-right">Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={7} className="h-24 text-center">
                    Cargando...
                  </TableCell>
                </TableRow>
              ) : users.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} className="h-24 text-center">
                    No se encontraron usuarios.
                  </TableCell>
                </TableRow>
              ) : (
                users.map((user) => (
                  <TableRow key={user.id}>
                    <TableCell className="font-medium">{user.name || 'Sin nombre'}</TableCell>
                    <TableCell>{user.email}</TableCell>
                    <TableCell>
                      <Badge variant={user.role === 'ADMIN' ? 'default' : 'secondary'}>{user.role}</Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant={user.isActive ? 'outline' : 'destructive'} className={user.isActive ? 'text-green-600 border-green-600' : ''}>
                        {user.isActive ? 'Activo' : 'Inactivo'}
                      </Badge>
                    </TableCell>
                    {activeTab === 'deleted' && <TableCell>{user.deletedAt ? new Date(user.deletedAt).toLocaleDateString() : '-'}</TableCell>}
                    {activeTab !== 'deleted' && <TableCell>{new Date(user.createdAt).toLocaleDateString()}</TableCell>}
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
                              <DropdownMenuItem onClick={() => handleEditClick(user)}>
                                <Pencil className="mr-2 h-4 w-4" />
                                Editar
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => toggleStatus(user)}>
                                {user.isActive ? <XCircle className="mr-2 h-4 w-4" /> : <CheckCircle className="mr-2 h-4 w-4" />}
                                {user.isActive ? 'Desactivar' : 'Activar'}
                              </DropdownMenuItem>
                              <DropdownMenuSeparator />
                              <DropdownMenuItem onClick={() => handleDeleteClick(user.id)} className="text-red-600">
                                <Trash className="mr-2 h-4 w-4" />
                                Mover a papelera
                              </DropdownMenuItem>
                            </>
                          ) : (
                            <>
                              <DropdownMenuItem onClick={() => handleRestore(user)}>
                                <RefreshCcw className="mr-2 h-4 w-4" />
                                Restaurar
                              </DropdownMenuItem>
                              <DropdownMenuSeparator />
                              <DropdownMenuItem onClick={() => handleDeleteClick(user.id)} className="text-red-600">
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

          {/* Pagination Footer */}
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
                ? 'Esta acción no se puede deshacer. El usuario será eliminado definitivamente de la base de datos.'
                : 'El usuario dejará de tener acceso al sistema, pero podrá ser restaurado posteriormente.'}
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

      <Dialog open={editDialogOpen} onOpenChange={setEditDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Editar Usuario</DialogTitle>
          </DialogHeader>
          <form onSubmit={saveEdit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Nombre</Label>
              <Input id="name" name="name" value={editFormData.name} onChange={(e) => setEditFormData({ ...editFormData, name: e.target.value })} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="role">Rol</Label>
              <Select name="role" value={editFormData.role} onValueChange={(value) => setEditFormData({ ...editFormData, role: value as 'ADMIN' | 'USER' })}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="USER">Usuario</SelectItem>
                  <SelectItem value="ADMIN">Administrador</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="isActive"
                name="isActive"
                checked={editFormData.isActive}
                onChange={(e) => setEditFormData({ ...editFormData, isActive: e.target.checked })}
                className="h-4 w-4 rounded border-gray-300"
              />
              <Label htmlFor="isActive">Activo</Label>
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setEditDialogOpen(false)}>
                Cancelar
              </Button>
              <Button type="submit">Guardar</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}
