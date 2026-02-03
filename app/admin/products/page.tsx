import React from 'react'
import AdminProductTable from '@/components/AdminProductTable'

export default function AdminProductsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-gray-900">Gestión de Productos</h1>
        <p className="text-gray-500 mt-1">Administra el inventario, precios y categorías de tus productos</p>
      </div>
      <AdminProductTable />
    </div>
  )
}
