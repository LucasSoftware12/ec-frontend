import React from 'react'
import AdminCategoryTable from '@/components/AdminCategoryTable'

export default function AdminCategoriesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-gray-900">Gestión de Categorías</h1>
        <p className="text-gray-500 mt-1">Organiza tus productos en categorías lógicas para los clientes</p>
      </div>
      <AdminCategoryTable />
    </div>
  )
}
