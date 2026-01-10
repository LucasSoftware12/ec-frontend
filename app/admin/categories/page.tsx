import React from 'react'
import AdminCategoryTable from '@/components/AdminCategoryTable'

export default function AdminCategoriesPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight">Gestión de Categorías</h1>
      </div>
      <AdminCategoryTable />
    </div>
  )
}
