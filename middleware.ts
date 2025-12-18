import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { decodeJwt } from 'jose'

export function middleware(request: NextRequest) {
  const token = request.cookies.get('auth_token')?.value
  const { pathname } = request.nextUrl

  console.log(`[Middleware] Path: ${pathname}, Token present: ${!!token}`)

  // 1. Rutas protegidas de Admin
  if (pathname.startsWith('/admin')) {
    if (!token) {
      console.log('[Middleware] No token for admin route, redirecting to login')
      return NextResponse.redirect(new URL('/login', request.url))
    }

    try {
      const payload = decodeJwt(token)
      // Asumimos que el backend envía 'role' en el payload
      const role = (payload.role as string) || 'USER'
      console.log(`[Middleware] Admin route access attempt. Role: ${role}`)

      if (role !== 'ADMIN') {
        console.log('[Middleware] Insufficient permissions, redirecting to home')
        // Usuario logueado pero sin permisos -> Redirigir a tienda
        return NextResponse.redirect(new URL('/', request.url))
      }
    } catch (error) {
      console.error('[Middleware] Token verification failed:', error)
      // Token inválido
      return NextResponse.redirect(new URL('/login', request.url))
    }
  }

  // 2. Rutas de Autenticación (Login/Register)
  // Si ya está logueado, redirigir según rol
  if (pathname === '/login' || pathname === '/register') {
    if (token) {
      try {
        const payload = decodeJwt(token)
        const role = (payload.role as string) || 'USER'

        if (role === 'ADMIN') {
          return NextResponse.redirect(new URL('/admin', request.url))
        } else {
          return NextResponse.redirect(new URL('/', request.url))
        }
      } catch (error) {
        // Token inválido, dejar pasar al login
      }
    }
  }

  // 3. Rutas protegidas de Cliente (ej: checkout, profile)
  // Agrega aquí rutas que requieran login pero no sean admin
  const clientProtectedRoutes = ['/checkout', '/profile', '/orders']
  if (clientProtectedRoutes.some((route) => pathname.startsWith(route))) {
    if (!token) {
      return NextResponse.redirect(new URL('/login', request.url))
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/admin/:path*', '/login', '/register', '/checkout/:path*', '/profile/:path*', '/orders/:path*'],
}
