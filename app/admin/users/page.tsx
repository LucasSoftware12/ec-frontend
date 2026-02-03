import React from 'react'
import AdminUserTable from '@/components/AdminUserTable'

export default function AdminUsersPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-gray-900">Gestión de Usuarios</h1>
        <p className="text-gray-500 mt-1">Administra las cuentas de usuario, roles y permisos del sistema</p>
      </div>
      <AdminUserTable />
    </div>
  )
}
