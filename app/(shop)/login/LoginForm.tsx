'use client'

import Link from 'next/link'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useToast } from '@/hooks/use-toast'
import { Loader2, Mail, Lock, ArrowRight, Eye, EyeOff } from 'lucide-react'
import { useAuthStore } from '@/store/useAuthStore'
import Cookies from 'js-cookie'

export default function LoginForm() {
  const router = useRouter()
  const { toast } = useToast()
  const login = useAuthStore((state) => state.login)
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  })
  const [isLoading, setIsLoading] = useState(false)
  const [focusedField, setFocusedField] = useState<string | null>(null)
  const [showPassword, setShowPassword] = useState(false)

  const ensureCsrfToken = () => {
    const existing = Cookies.get('csrf_token')
    if (!existing && typeof window !== 'undefined') {
      const arr = new Uint8Array(16)
      crypto.getRandomValues(arr)
      const token = Array.from(arr)
        .map((b) => b.toString(16).padStart(2, '0'))
        .join('')
      Cookies.set('csrf_token', token, {
        sameSite: 'Strict',
        secure: process.env.NODE_ENV === 'production',
        path: '/',
      })
    }
  }

  // Preparar CSRF al montar
  useState(() => {
    ensureCsrfToken()
    return undefined
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      const csrf = Cookies.get('csrf_token') || ''
      const res = await fetch(`/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'X-CSRF-Token': csrf },
        body: JSON.stringify(formData),
      })

      const data = await res.json()

      if (!res.ok) {
        // Mensajes claros por estado
        if (res.status === 401) throw new Error('Credenciales incorrectas')
        if (res.status === 403) throw new Error('Verificación CSRF fallida. Actualiza la página e inténtalo nuevamente.')
        if (res.status >= 500) throw new Error('Problema en el servidor. Intenta más tarde.')
        throw new Error(data.error || 'Error al iniciar sesión')
      }

      // Actualizar estado global con Zustand
      if (data.accessToken && data.user) {
        login(data.user, data.accessToken)

        toast({
          title: '¡Bienvenido de nuevo!',
          description: 'Has iniciado sesión correctamente.',
        })

        // Redirección basada en rol
        if (data.user.role === 'ADMIN') {
          router.push('/admin')
        } else {
          router.push('/')
        }
      } else {
        throw new Error('Respuesta del servidor incompleta')
      }
    } catch (error: any) {
      toast({
        variant: 'destructive',
        title: 'Error de inicio de sesión',
        description:
          error?.message?.includes('fetch') || error?.message?.includes('NetworkError')
            ? 'Problema de conexión. Verifica tu red e inténtalo nuevamente.'
            : error.message || 'Credenciales incorrectas o error del servidor.',
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <form className="space-y-6" onSubmit={handleSubmit}>
      <div className="space-y-5">
        <div className="group">
          <label htmlFor="email" className="block text-sm font-medium text-gray-400 mb-2">
             Correo Electrónico
          </label>
          <div className="relative">
            <div className={`
              absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none transition-colors duration-200
              ${focusedField === 'email' ? 'text-cyan-400' : 'text-gray-500'}
            `}>
              <Mail className="h-5 w-5" />
            </div>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
              disabled={isLoading}
              value={formData.email}
              onChange={handleChange}
              onFocus={() => setFocusedField('email')}
              onBlur={() => setFocusedField(null)}
              className="block w-full pl-10 pr-3 py-3 border border-gray-800 rounded-lg 
                       bg-[#1a1d26] text-white placeholder-gray-600
                       focus:outline-none focus:ring-1 focus:ring-cyan-500 focus:border-cyan-500
                       transition-all duration-200 sm:text-sm shadow-sm"
              placeholder="nombre@empresa.com"
            />
          </div>
        </div>

        <div className="group">
          <label htmlFor="password" className="block text-sm font-medium text-gray-400 mb-2">
             Contraseña
          </label>
          <div className="relative">
            <div className={`
              absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none transition-colors duration-200
              ${focusedField === 'password' ? 'text-cyan-400' : 'text-gray-500'}
            `}>
              <Lock className="h-5 w-5" />
            </div>
            <input
              id="password"
              name="password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="current-password"
              required
              disabled={isLoading}
              value={formData.password}
              onChange={handleChange}
              onFocus={() => setFocusedField('password')}
              onBlur={() => setFocusedField(null)}
              className="block w-full pl-10 pr-10 py-3 border border-gray-800 rounded-lg 
                       bg-[#1a1d26] text-white placeholder-gray-600
                       focus:outline-none focus:ring-1 focus:ring-cyan-500 focus:border-cyan-500
                       transition-all duration-200 sm:text-sm shadow-sm"
              placeholder="••••••••"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-500 hover:text-gray-300 transition-colors focus:outline-none"
            >
              {showPassword ? (
                <EyeOff className="h-5 w-5" />
              ) : (
                <Eye className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center">
          <input 
            id="remember-me" 
            name="remember-me" 
            type="checkbox" 
            className="h-4 w-4 text-cyan-500 focus:ring-cyan-500 border-gray-700 rounded bg-[#1a1d26]" 
          />
          <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-400 hover:text-gray-300 transition-colors cursor-pointer">
            Recordarme
          </label>
        </div>

        <div className="text-sm">
          <Link href="/forgotpassword" className="font-medium text-cyan-500 hover:text-cyan-400 transition-colors">
            Recuperar contraseña
          </Link>
        </div>
      </div>

      <button
        type="submit"
        disabled={isLoading || !formData.email || !formData.password}
        className="group relative w-full flex justify-center items-center py-3 px-4 border border-transparent 
                 rounded-lg shadow-lg text-sm font-bold text-white uppercase tracking-wide
                 bg-gradient-to-r from-blue-600 to-cyan-600 
                 hover:from-blue-500 hover:to-cyan-500
                 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-cyan-500 
                 focus:ring-offset-[#0f1117]
                 transition-all duration-200 transform hover:scale-[1.01] active:scale-[0.99]
                 disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none"
      >
        {isLoading ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Autenticando...
          </>
        ) : (
          <>
            Ingresar
            <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </>
        )}
      </button>

      <div className="relative my-8">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-gray-800"></div>
        </div>
        <div className="relative flex justify-center text-sm">
          <span className="px-2 bg-[#0f1117] text-gray-500">o accede con</span>
        </div>
      </div>

      <div>
        <button
          type="button"
          className="w-full inline-flex justify-center items-center py-3 px-4 rounded-lg 
                   border border-gray-700 shadow-sm bg-[#1a1d26] 
                   text-sm font-medium text-gray-300 
                   hover:bg-[#252833] hover:text-white
                   focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-cyan-500
                   focus:ring-offset-[#0f1117]
                   transition-all duration-200"
        >
          <svg className="w-5 h-5 mr-3" viewBox="0 0 24 24">
            <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
            <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
            <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
            <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
          </svg>
          Google
        </button>
      </div>

      <div className="text-center mt-6">
        <p className="text-sm text-gray-400">
          ¿No tienes una cuenta?{' '}
          <Link href="/register" className="font-medium text-blue-400 hover:text-blue-300 transition-colors">
            Crear cuenta
          </Link>
        </p>
      </div>
    </form>
  )
}
