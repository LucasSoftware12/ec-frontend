'use client'

import React from 'react'
import { Package, Users, ShoppingCart, TrendingUp } from 'lucide-react'
import { DashboardStats } from '@/services/dashboard.service'

interface DashboardStatsCardsProps {
  stats: DashboardStats
  loading: boolean
}

export const DashboardStatsCards: React.FC<DashboardStatsCardsProps> = ({ stats, loading }) => {
  const statItems = [
    {
      title: 'Productos Totales',
      value: stats.totalProducts.toString(),
      icon: Package,
      change: `+${stats.productsChange}% este mes`,
      color: 'bg-blue-500',
    },
    {
      title: 'Usuarios Activos',
      value: stats.activeUsers.toString(),
      icon: Users,
      change: `+${stats.usersChange}% este mes`,
      color: 'bg-green-500',
    },
    {
      title: 'Ordenes Pendientes',
      value: stats.pendingOrders.toString(),
      icon: ShoppingCart,
      change: `${stats.ordersChange}% este mes`,
      color: 'bg-orange-500',
    },
    {
      title: 'Ingresos Mensuales',
      value: `$${stats.monthlyRevenue.toLocaleString()}`,
      icon: TrendingUp,
      change: `+${stats.revenueChange}% este mes`,
      color: 'bg-purple-500',
    },
  ]

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="h-32 bg-gray-100 animate-pulse rounded-xl"></div>
        ))}
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {statItems.map((stat, index) => (
        <div key={index} className="block p-6 bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <div className={`p-3 rounded-lg ${stat.color} bg-opacity-10`}>
              <stat.icon className={`h-6 w-6 ${stat.color.replace('bg-', 'text-')}`} />
            </div>
            <span className={`text-sm font-medium ${stat.change.includes('+') ? 'text-green-600' : 'text-red-600'} bg-green-50 px-2 py-1 rounded-full`}>
              {stat.change}
            </span>
          </div>
          <h3 className="text-gray-500 text-sm font-medium">{stat.title}</h3>
          <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
        </div>
      ))}
    </div>
  )
}
