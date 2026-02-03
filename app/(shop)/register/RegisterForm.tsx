'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useToast } from '@/hooks/use-toast'
import { useRouter } from 'next/navigation'
import { useAuthStore } from '@/store/useAuthStore'
import Cookies from 'js-cookie'
import { Loader2, User, Mail, Lock, ArrowRight, CheckCircle2, Eye, EyeOff } from 'lucide-react'

export default function RegisterForm() {
  const login = useAuthStore((state) => state.login)
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    acceptTerms: false,
  })
  const [loading, setLoading] = useState(false)
  const [focusedField, setFocusedField] = useState<string | null>(null)
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const { toast } = useToast()
  const router = useRouter()

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const firstName = formData.firstName.trim()
    const lastName = formData.lastName.trim()
    const email = formData.email.trim().toLowerCase()
    const password = formData.password
    const confirmPassword = formData.confirmPassword
    const acceptTerms = formData.acceptTerms

    if (!firstName || !lastName) {
      toast({ title: 'Nombre inválido', description: 'Completa nombre y apellido', variant: 'destructive' })
      return
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast({ title: 'Correo inválido', description: 'Ingresa un correo válido', variant: 'destructive' })
      return
    }
    if (!password || password.length < 6) {
      toast({ title: 'Contraseña débil', description: 'Debe tener al menos 6 caracteres', variant: 'destructive' })
      return
    }
    if (password !== confirmPassword) {
      toast({ title: 'Contraseñas no coinciden', description: 'Verifica las contraseñas', variant: 'destructive' })
      return
    }
    if (!acceptTerms) {
      toast({ title: 'Términos y privacidad', description: 'Debes aceptar para continuar', variant: 'destructive' })
      return
    }

    const name = `${firstName} ${lastName}`.trim()

    setLoading(true)
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8080'}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password, name }),
      })

      if (!res.ok) {
        let msg = 'Error en el registro'
        try {
          const data = await res.json()
          msg = data?.message || msg
        } catch {}
        toast({ title: 'Registro fallido', description: msg, variant: 'destructive' })
        return
      }

      const data = await res.json()
      const token = data?.accessToken
      const user = data?.user
      if (token && user) {
        // Guardar cookie
        Cookies.set('auth_token', token, { expires: 1 })
        // Actualizar store
        login(user, token)

        toast({ title: 'Registro exitoso', description: `Bienvenido, ${user.name || user.email}` })
        router.push('/')
        return
      }
      toast({ title: 'Registro incompleto', description: 'Respuesta inválida del servidor', variant: 'destructive' })
    } catch {
      toast({ title: 'Error de conexión', description: 'No se pudo contactar al servidor', variant: 'destructive' })
    } finally {
      setLoading(false)
    }
  }

  return (
    <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="group">
          <label htmlFor="firstName" className="block text-sm font-medium text-gray-400 mb-2">
            Nombre
          </label>
          <div className="relative">
            <div className={`
              absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none transition-colors duration-200
              ${focusedField === 'firstName' ? 'text-cyan-400' : 'text-gray-500'}
            `}>
              <User className="h-5 w-5" />
            </div>
            <input
              id="firstName"
              name="firstName"
              type="text"
              required
              value={formData.firstName}
              onChange={handleChange}
              onFocus={() => setFocusedField('firstName')}
              onBlur={() => setFocusedField(null)}
              className="block w-full pl-10 pr-3 py-3 border border-gray-800 rounded-lg 
                       bg-[#1a1d26] text-white placeholder-gray-600
                       focus:outline-none focus:ring-1 focus:ring-cyan-500 focus:border-cyan-500
                       transition-all duration-200 sm:text-sm shadow-sm"
              placeholder="Tu nombre"
            />
          </div>
        </div>

        <div className="group">
          <label htmlFor="lastName" className="block text-sm font-medium text-gray-400 mb-2">
            Apellido
          </label>
          <div className="relative">
            <div className={`
              absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none transition-colors duration-200
              ${focusedField === 'lastName' ? 'text-cyan-400' : 'text-gray-500'}
            `}>
              <User className="h-5 w-5" />
            </div>
            <input
              id="lastName"
              name="lastName"
              type="text"
              required
              value={formData.lastName}
              onChange={handleChange}
              onFocus={() => setFocusedField('lastName')}
              onBlur={() => setFocusedField(null)}
              className="block w-full pl-10 pr-3 py-3 border border-gray-800 rounded-lg 
                       bg-[#1a1d26] text-white placeholder-gray-600
                       focus:outline-none focus:ring-1 focus:ring-cyan-500 focus:border-cyan-500
                       transition-all duration-200 sm:text-sm shadow-sm"
              placeholder="Tu apellido"
            />
          </div>
        </div>
      </div>

      <div className="group">
        <label htmlFor="email" className="block text-sm font-medium text-gray-400 mb-2">
          Correo electrónico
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
            value={formData.email}
            onChange={handleChange}
            onFocus={() => setFocusedField('email')}
            onBlur={() => setFocusedField(null)}
            className="block w-full pl-10 pr-3 py-3 border border-gray-800 rounded-lg 
                     bg-[#1a1d26] text-white placeholder-gray-600
                     focus:outline-none focus:ring-1 focus:ring-cyan-500 focus:border-cyan-500
                     transition-all duration-200 sm:text-sm shadow-sm"
            placeholder="tu@email.com"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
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
              required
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

        <div className="group">
          <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-400 mb-2">
            Confirmar
          </label>
          <div className="relative">
            <div className={`
              absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none transition-colors duration-200
              ${focusedField === 'confirmPassword' ? 'text-cyan-400' : 'text-gray-500'}
            `}>
              <CheckCircle2 className="h-5 w-5" />
            </div>
            <input
              id="confirmPassword"
              name="confirmPassword"
              type={showConfirmPassword ? 'text' : 'password'}
              required
              value={formData.confirmPassword}
              onChange={handleChange}
              onFocus={() => setFocusedField('confirmPassword')}
              onBlur={() => setFocusedField(null)}
              className="block w-full pl-10 pr-10 py-3 border border-gray-800 rounded-lg 
                       bg-[#1a1d26] text-white placeholder-gray-600
                       focus:outline-none focus:ring-1 focus:ring-cyan-500 focus:border-cyan-500
                       transition-all duration-200 sm:text-sm shadow-sm"
              placeholder="••••••••"
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-500 hover:text-gray-300 transition-colors focus:outline-none"
            >
              {showConfirmPassword ? (
                <EyeOff className="h-5 w-5" />
              ) : (
                <Eye className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>
      </div>

      <div className="flex items-center">
        <input
          id="acceptTerms"
          name="acceptTerms"
          type="checkbox"
          required
          checked={formData.acceptTerms}
          onChange={handleChange}
          className="h-4 w-4 text-cyan-500 focus:ring-cyan-500 border-gray-700 rounded bg-[#1a1d26]"
        />
        <label htmlFor="acceptTerms" className="ml-2 block text-sm text-gray-400">
          Acepto los{' '}
          <Link href="/terms" className="text-cyan-500 hover:text-cyan-400 transition-colors">
            términos y condiciones
          </Link>{' '}
          y la{' '}
          <Link href="/privacy" className="text-cyan-500 hover:text-cyan-400 transition-colors">
            política de privacidad
          </Link>
        </label>
      </div>

      <div>
        <button
          type="submit"
          disabled={loading}
          className="group relative w-full flex justify-center items-center py-3 px-4 border border-transparent 
                 rounded-lg shadow-lg text-sm font-bold text-white uppercase tracking-wide
                 bg-gradient-to-r from-blue-600 to-cyan-600 
                 hover:from-blue-500 hover:to-cyan-500
                 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-cyan-500 
                 focus:ring-offset-[#0f1117]
                 transition-all duration-200 transform hover:scale-[1.01] active:scale-[0.99]
                 disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none"
        >
          {loading ? (
             <>
               <Loader2 className="mr-2 h-4 w-4 animate-spin" />
               Creando cuenta...
             </>
           ) : (
             <>
               Crear cuenta
               <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
             </>
           )}
        </button>
      </div>

      <div className="text-center text-sm text-gray-400">
        ¿Ya tienes una cuenta?{' '}
        <Link href="/login" className="font-medium text-cyan-500 hover:text-cyan-400 transition-colors">
          Inicia sesión
        </Link>
      </div>
    </form>
  )
}
