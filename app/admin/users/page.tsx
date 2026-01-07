import React from 'react'
import AdminUserTable from '@/components/AdminUserTable'

export default function AdminUsersPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight">Gestión de Usuarios</h1>
      </div>
      <AdminUserTable />
    </div>
  )
}
