'use client'

import React from 'react'
import AdminOrderTable from '@/components/AdminOrderTable'

export default function AdminOrdersPage() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Gestión de Órdenes</h1>
          <p className="text-gray-500 mt-1">Administra y procesa las órdenes de los clientes</p>
        </div>
      </div>

      <AdminOrderTable />
    </div>
  )
}
