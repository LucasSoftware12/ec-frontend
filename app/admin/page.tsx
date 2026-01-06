import React from 'react'
import Link from 'next/link'
import { Package, Users, ShoppingCart, TrendingUp } from 'lucide-react'

export default function AdminDashboard() {
  const stats = [
    {
      title: 'Productos Totales',
      value: '120',
      icon: Package,
      change: '+12% este mes',
      color: 'bg-blue-500',
      href: '/admin/products',
    },
    {
      title: 'Usuarios Activos',
      value: '2,345',
      icon: Users,
      change: '+5% este mes',
      color: 'bg-green-500',
      href: '/admin/users',
    },
    {
      title: 'Ordenes Pendientes',
      value: '45',
      icon: ShoppingCart,
      change: '-2% este mes',
      color: 'bg-orange-500',
      href: '/admin/orders',
    },
    {
      title: 'Ingresos Mensuales',
      value: '$12,450',
      icon: TrendingUp,
      change: '+18% este mes',
      color: 'bg-purple-500',
      href: '/admin',
    },
  ]

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <Link key={index} href={stat.href} className="block p-6 bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className={`p-3 rounded-lg ${stat.color} bg-opacity-10`}>
                <stat.icon className={`h-6 w-6 ${stat.color.replace('bg-', 'text-')}`} />
              </div>
              <span className={`text-xs font-medium px-2 py-1 rounded-full ${stat.change.includes('+') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                {stat.change}
              </span>
            </div>
            <h3 className="text-gray-500 text-sm font-medium">{stat.title}</h3>
            <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Actividad Reciente</h2>
          <div className="text-center py-12 text-gray-500">Gráfico de actividad en desarrollo...</div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Últimas Ordenes</h2>
          <div className="text-center py-12 text-gray-500">Tabla de ordenes en desarrollo...</div>
        </div>
      </div>
    </div>
  )
}
