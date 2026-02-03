'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Search, ShoppingCart, User, Menu, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { useAuthStore } from '@/store/useAuthStore'
import { useCartStore } from '@/store/useCartStore'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const { items, getCart } = useCartStore()
  const { user, isAuthenticated, logout } = useAuthStore()
  const router = useRouter()

  React.useEffect(() => {
    if (isAuthenticated) {
      getCart()
    }
  }, [isAuthenticated, getCart])

  const itemCount = items.reduce((acc, item) => acc + item.quantity, 0)

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-800 bg-[#0f1117]/80 backdrop-blur-md supports-[backdrop-filter]:bg-[#0f1117]/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 group">
            <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-blue-600 to-cyan-600 flex items-center justify-center shadow-lg shadow-blue-900/20 group-hover:scale-105 transition-transform">
              <span className="text-white font-bold text-sm">S</span>
            </div>
            <span className="font-bold text-xl text-white tracking-tight">Store</span>
          </Link>

          {/* Navigation - Desktop */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-sm font-medium text-gray-300 hover:text-cyan-400 transition-colors">
              Inicio
            </Link>
            <Link href="/products" className="text-sm font-medium text-gray-300 hover:text-cyan-400 transition-colors">
              Productos
            </Link>
            <Link href="/categories" className="text-sm font-medium text-gray-300 hover:text-cyan-400 transition-colors">
              Categorías
            </Link>
            <Link href="/about" className="text-sm font-medium text-gray-300 hover:text-cyan-400 transition-colors">
              Nosotros
            </Link>
          </nav>

          {/* Search Bar - Desktop */}
          <div className="hidden md:flex flex-1 max-w-md mx-6">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 h-4 w-4" />
              <Input 
                type="search" 
                placeholder="Buscar productos..." 
                value={searchQuery} 
                onChange={(e) => setSearchQuery(e.target.value)} 
                className="pl-10 bg-[#1a1d26] border-gray-800 text-white placeholder-gray-500 focus:border-cyan-500 focus:ring-cyan-500/20" 
              />
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center space-x-4">
            {/* Search Icon - Mobile */}
            <Button variant="ghost" size="icon" className="md:hidden text-gray-400 hover:text-white hover:bg-white/10">
              <Search className="h-5 w-5" />
            </Button>

            {/* User Account */}
            {isAuthenticated ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="relative text-gray-400 hover:text-white hover:bg-white/10" aria-label="Menú de usuario">
                    <User className="h-5 w-5" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="bg-[#1a1d26] border-gray-800 text-gray-200">
                  <DropdownMenuLabel className="text-white">Mi Cuenta</DropdownMenuLabel>
                  <DropdownMenuSeparator className="bg-gray-800" />
                  <DropdownMenuItem disabled className="font-medium opacity-70">
                    {user?.email}
                  </DropdownMenuItem>
                  <DropdownMenuSeparator className="bg-gray-800" />
                  <DropdownMenuItem onClick={() => router.push('/orders')} className="cursor-pointer focus:bg-[#252833] focus:text-white">
                    Mis Órdenes
                  </DropdownMenuItem>
                  {user?.role === 'ADMIN' && (
                    <DropdownMenuItem onClick={() => router.push('/admin/orders')} className="cursor-pointer focus:bg-[#252833] focus:text-white">
                      Administración de Pedidos
                    </DropdownMenuItem>
                  )}
                  <DropdownMenuSeparator className="bg-gray-800" />
                  <DropdownMenuItem
                    className="text-red-400 cursor-pointer focus:text-red-300 focus:bg-red-900/20"
                    onClick={() => {
                      logout()
                      router.push('/login')
                    }}
                  >
                    Cerrar sesión
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Link href="/login">
                <Button variant="ghost" size="icon" className="text-gray-400 hover:text-white hover:bg-white/10" aria-label="Iniciar sesión">
                  <User className="h-5 w-5" />
                </Button>
              </Link>
            )}
            {/* Cart */}
            <Link href="/cart">
              <Button variant="ghost" size="icon" className="relative text-gray-400 hover:text-white hover:bg-white/10">
                <ShoppingCart className="h-5 w-5" />
                {itemCount > 0 && <Badge className="absolute -top-2 -right-2 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs bg-cyan-500 text-white border-none">{itemCount}</Badge>}
              </Button>
            </Link>

            {/* Mobile Menu Button */}
            <Button variant="ghost" size="icon" className="md:hidden text-gray-400 hover:text-white hover:bg-white/10" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden pb-4 pt-2 border-t border-gray-800 animate-in slide-in-from-top-2">
            <div className="flex flex-col space-y-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 h-4 w-4" />
                <Input 
                  type="search" 
                  placeholder="Buscar productos..." 
                  value={searchQuery} 
                  onChange={(e) => setSearchQuery(e.target.value)} 
                  className="pl-10 bg-[#1a1d26] border-gray-800 text-white placeholder-gray-500 focus:border-cyan-500" 
                />
              </div>
              <nav className="flex flex-col space-y-3">
                <Link href="/" className="text-sm font-medium text-gray-300 hover:text-cyan-400 transition-colors" onClick={() => setIsMenuOpen(false)}>
                  Inicio
                </Link>
                <Link href="/products" className="text-sm font-medium text-gray-300 hover:text-cyan-400 transition-colors" onClick={() => setIsMenuOpen(false)}>
                  Productos
                </Link>
                <Link href="/categories" className="text-sm font-medium text-gray-300 hover:text-cyan-400 transition-colors" onClick={() => setIsMenuOpen(false)}>
                  Categorías
                </Link>
                <Link href="/about" className="text-sm font-medium text-gray-300 hover:text-cyan-400 transition-colors" onClick={() => setIsMenuOpen(false)}>
                  Nosotros
                </Link>
              </nav>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}

export default Header
