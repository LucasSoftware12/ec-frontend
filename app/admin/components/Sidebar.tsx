'use client'

import React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { LayoutDashboard, ShoppingCart, Package, Users, FileText, Percent, Settings, HelpCircle, Link as LinkIcon, Layers } from 'lucide-react'

const menuItems = [
  { icon: LayoutDashboard, label: 'Panel de Control', href: '/admin' },
  { icon: ShoppingCart, label: 'Órdenes', href: '/admin/orders' },
  { icon: Package, label: 'Productos', href: '/admin/products' },
  { icon: Layers, label: 'Categorías', href: '/admin/categories' },
  { icon: Users, label: 'Usuarios', href: '/admin/users' },
  { icon: FileText, label: 'Reportes', href: '/admin/reports' },
  { icon: Percent, label: 'Descuentos', href: '/admin/discounts' },
]

const otherItems = [
  { icon: LinkIcon, label: 'Integraciones', href: '/admin/integrations' },
  { icon: HelpCircle, label: 'Ayuda', href: '/admin/help' },
  { icon: Settings, label: 'Configuración', href: '/admin/settings' },
]

export const AdminSidebar = () => {
  const pathname = usePathname()

  return (
    <aside className="w-64 bg-white border-r min-h-screen flex flex-col fixed left-0 top-0">
      <div className="p-6 flex items-center gap-3">
        <div className="h-10 w-10 rounded-xl bg-blue-600 flex items-center justify-center shadow-sm">
          <span className="text-white font-bold text-xl">E</span>
        </div>
        <span className="text-xl font-bold text-gray-900 tracking-tight">EcommerceStore</span>
      </div>

      <nav className="flex-1 px-4 space-y-8 overflow-y-auto">
        <div>
          <ul className="space-y-1">
            {menuItems.map((item) => {
              const isActive = pathname === item.href
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                      isActive ? 'bg-blue-600 text-white shadow-md' : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
                    }`}
                  >
                    <item.icon className={`h-5 w-5 ${isActive ? 'text-white' : 'text-gray-400'}`} />
                    <span className="font-medium">{item.label}</span>
                  </Link>
                </li>
              )
            })}
          </ul>
        </div>

        <div>
          <ul className="space-y-1">
            {otherItems.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-500 hover:bg-gray-50 hover:text-gray-900 transition-colors">
                  <item.icon className="h-5 w-5 text-gray-400" />
                  <span className="font-medium">{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </aside>
  )
}
