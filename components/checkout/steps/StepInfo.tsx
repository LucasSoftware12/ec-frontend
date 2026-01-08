import { useEffect } from 'react'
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
  postalCode: string
  phone: string
}

export default function StepInfo() {
  const { user } = useAuthStore()
  const { formData, setFormData, setStep } = useCheckoutStore()
  
  const { register, handleSubmit, setValue, formState: { errors } } = useForm<FormData>({
    defaultValues: formData
  })

  // Prefill with user data if available and form is empty
  useEffect(() => {
    if (user) {
      if (!formData.email) setValue('email', user.email)
      if (!formData.name && user.name) setValue('name', user.name)
    }
  }, [user, formData, setValue])

  const onSubmit = (data: FormData) => {
    setFormData(data)
    setStep(2)
  }

  return (
    <Card className="w-full max-w-2xl mx-auto shadow-none border-0 sm:border sm:shadow-sm">
      <CardHeader>
        <CardTitle>Información de Envío</CardTitle>
      </CardHeader>
      <CardContent>
        <form id="info-form" onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">Nombre Completo</Label>
              <Input 
                id="name" 
                {...register('name', { required: 'El nombre es obligatorio' })} 
                placeholder="Juan Pérez"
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
              <Label htmlFor="address">Dirección</Label>
              <Input 
                id="address" 
                {...register('address', { required: 'La dirección es obligatoria' })} 
                placeholder="Av. Corrientes 1234"
              />
              {errors.address && <span className="text-red-500 text-sm">{errors.address.message}</span>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="city">Ciudad</Label>
              <Input 
                id="city" 
                {...register('city', { required: 'La ciudad es obligatoria' })} 
                placeholder="Buenos Aires"
              />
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
        </form>
      </CardContent>
      <CardFooter className="flex justify-end">
        <Button type="submit" form="info-form" className="w-full sm:w-auto">
          Siguiente
        </Button>
      </CardFooter>
    </Card>
  )
}
