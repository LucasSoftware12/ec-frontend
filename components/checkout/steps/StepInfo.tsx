import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { useAuthStore } from '@/store/useAuthStore'
import { useCheckoutStore } from '@/store/useCheckoutStore'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'

interface FormData {
  name: string
  email: string
  address: string
  city: string
  province: string
  postalCode: string
  phone: string
  dni: string
}

export default function StepInfo() {
  const { user } = useAuthStore()
  const { formData, setFormData, setStep } = useCheckoutStore()
  const [provinces, setProvinces] = useState<{ id: string, nombre: string }[]>([])
  const [cities, setCities] = useState<string[]>([])
  const [loadingProvinces, setLoadingProvinces] = useState(false)
  const [loadingCities, setLoadingCities] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [showDropdown, setShowDropdown] = useState(false)
  
  const { register, handleSubmit, setValue, getValues, watch, formState: { errors } } = useForm<FormData>({
    defaultValues: formData
  })

  const selectedProvince = watch('province')

  // Fetch Provinces on mount
  useEffect(() => {
    const fetchProvinces = async () => {
      setLoadingProvinces(true)
      try {
        const res = await fetch('https://apis.datos.gob.ar/georef/api/provincias?campos=id,nombre')
        const data = await res.json()
        setProvinces(data.provincias.sort((a: any, b: any) => a.nombre.localeCompare(b.nombre)))
      } catch (err) {
        console.error('Error fetching provinces:', err)
      } finally {
        setLoadingProvinces(false)
      }
    }
    fetchProvinces()
  }, [])

  // Sync cities and search term when province changes
  useEffect(() => {
    const fetchCities = async () => {
      if (!selectedProvince) {
        setCities([])
        setSearchTerm('')
        return
      }
      setLoadingCities(true)
      try {
        const res = await fetch(`https://apis.datos.gob.ar/georef/api/localidades?provincia=${encodeURIComponent(selectedProvince)}&campos=nombre&max=5000`)
        const data = await res.json()
        const cityNames = Array.from(new Set(data.localidades.map((l: any) => l.nombre))).sort() as string[]
        setCities(cityNames)
        
        // Sync search term with current form value
        const currentCity = getValues('city')
        if (currentCity) setSearchTerm(currentCity)
        else setSearchTerm('')

      } catch (err) {
        console.error('Error fetching cities:', err)
      } finally {
        setLoadingCities(false)
      }
    }
    fetchCities()
  }, [selectedProvince, setValue, getValues])

  // Prefill with user data if available and form is empty
  useEffect(() => {
    if (user) {
      const currentValues = getValues();
      if (!currentValues.email) setValue('email', user.email, { shouldValidate: true })
      if (!currentValues.name && user.name) setValue('name', user.name, { shouldValidate: true })
    }
  }, [user, setValue, getValues])

  const onSubmit = (data: FormData) => {
    console.log('StepInfo onSubmit data:', data)
    setFormData(data)
    setStep(2)
  }

  const filteredCities = cities.filter(city => 
    city.toLowerCase().includes(searchTerm.toLowerCase())
  ).slice(0, 50)

  return (
    <Card className="w-full max-w-2xl mx-auto shadow-none border-0 sm:border sm:shadow-sm">
      <CardHeader>
        <CardTitle>Información de Envío</CardTitle>
      </CardHeader>
      <form id="info-form" onSubmit={handleSubmit(onSubmit)}>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">Nombre Completo</Label>
              <Input 
                id="name" 
                {...register('name', { required: 'El nombre es obligatorio' })} 
                placeholder="Juan Pérez"
                readOnly={!!user?.name}
                className={!!user?.name ? "bg-gray-50 text-gray-500 cursor-not-allowed" : ""}
              />
              {errors.name && <span className="text-red-500 text-sm">{errors.name.message}</span>}
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input 
                id="email" 
                type="email"
                {...register('email', { required: 'El email es obligatorio' })} 
                placeholder="juan@ejemplo.com"
                readOnly={!!user?.email}
                className={!!user?.email ? "bg-gray-50 text-gray-500 cursor-not-allowed" : ""}
              />
              {errors.email && <span className="text-red-500 text-sm">{errors.email.message}</span>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone">Teléfono</Label>
              <Input 
                id="phone" 
                {...register('phone', { required: 'El teléfono es obligatorio' })} 
                placeholder="+54 11 1234-5678"
              />
              {errors.phone && <span className="text-red-500 text-sm">{errors.phone.message}</span>}
            </div>

            <div className="space-y-2">
                <Label htmlFor="dni">DNI / Identificación</Label>
                <Input 
                  id="dni" 
                  {...register('dni', { required: 'El DNI es obligatorio' })} 
                  placeholder="12345678"
                />
                {errors.dni && <span className="text-red-500 text-sm">{errors.dni.message}</span>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="address">Dirección</Label>
              <Input 
                id="address" 
                {...register('address', { required: 'La dirección es obligatoria' })} 
                placeholder="Av. Corrientes 1234"
              />
              {errors.address && <span className="text-red-500 text-sm">{errors.address.message}</span>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="province">Provincia</Label>
              <select
                id="province"
                {...register('province', { required: 'La provincia es obligatoria' })}
                disabled={loadingProvinces}
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <option value="">{loadingProvinces ? 'Cargando provincias...' : 'Selecciona una provincia'}</option>
                {provinces.map((prov: { id: string, nombre: string }) => (
                  <option key={prov.id} value={prov.nombre}>{prov.nombre}</option>
                ))}
              </select>
              {errors.province && <span className="text-red-500 text-sm">{errors.province.message}</span>}
            </div>

            <div className="space-y-2 relative">
              <Label htmlFor="city">Ciudad</Label>
              <Input 
                id="city-search"
                autoComplete="off"
                placeholder={loadingCities ? "Cargando..." : "Busca tu ciudad..."}
                value={searchTerm}
                disabled={!selectedProvince || loadingCities}
                onChange={(e) => {
                  setSearchTerm(e.target.value)
                  setShowDropdown(true)
                  if (e.target.value === '') {
                    setValue('city', '', { shouldValidate: true })
                  }
                }}
                onFocus={() => setShowDropdown(true)}
                onBlur={() => {
                  setTimeout(() => setShowDropdown(false), 200)
                }}
              />
              <input type="hidden" {...register('city', { required: 'La ciudad es obligatoria' })} />
              
              {showDropdown && selectedProvince && (
                <div className="absolute z-50 w-full mt-1 max-h-60 overflow-auto rounded-md border bg-popover text-popover-foreground shadow-md outline-none">
                  {filteredCities.length > 0 ? (
                    filteredCities.map((city: string) => (
                      <div
                        key={city}
                        className="relative flex w-full cursor-default select-none items-center rounded-sm py-1.5 px-2 text-sm outline-none hover:bg-accent hover:text-accent-foreground pointer-events-auto"
                        onClick={() => {
                          setValue('city', city, { shouldValidate: true })
                          setSearchTerm(city)
                          setShowDropdown(false)
                        }}
                      >
                        {city}
                      </div>
                    ))
                  ) : (
                    <div className="py-2 px-2 text-sm text-muted-foreground">No se encontraron ciudades</div>
                  )}
                </div>
              )}
              {errors.city && <span className="text-red-500 text-sm">{errors.city.message}</span>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="postalCode">Código Postal</Label>
              <Input 
                id="postalCode" 
                {...register('postalCode', { required: 'El código postal es obligatorio' })} 
                placeholder="1000"
              />
              {errors.postalCode && <span className="text-red-500 text-sm">{errors.postalCode.message}</span>}
            </div>
          </div>
        </CardContent>
        <CardFooter className="flex justify-end">
          <Button type="submit" className="w-full sm:w-auto">
            Siguiente
          </Button>
        </CardFooter>
      </form>
    </Card>
  )
}

