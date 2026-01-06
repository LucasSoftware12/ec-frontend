'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { Button } from '@/components/ui/button'
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { useToast } from '@/hooks/use-toast'
import { ProductService } from '@/services/product.service'
import { CategoryService, Category } from '@/services/category.service'
import { Loader2, ArrowLeft, Save } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'
import { use } from 'react'

const productSchema = z.object({
  name: z.string().min(3, 'El nombre debe tener al menos 3 caracteres'),
  description: z.string().min(10, 'La descripción debe tener al menos 10 caracteres'),
  price: z.string().refine((val) => !isNaN(Number(val)) && Number(val) > 0, {
    message: 'El precio debe ser un número válido mayor a 0',
  }),
  stock: z.string().refine((val) => !isNaN(Number(val)) && Number(val) >= 0, {
    message: 'El stock debe ser un número válido mayor o igual a 0',
  }),
  image: z.string().url('Debe ser una URL válida').optional().or(z.literal('')),
  categoryId: z.string().min(1, 'Selecciona una categoría'),
})

export default function EditProductPage({ params }: { params: Promise<{ id: string }> }) {
  // Unwrap params using React.use() as recommended in Next.js 15+ (or await if async component, but this is client component so we use promise unwrapping pattern or hook)
  // Actually params in client components are promises in newer Next.js versions but often passed as props.
  // Let's use the hook pattern `use(params)` if available or just await it if we can.
  // Since it's a client component, we should treat params as a Promise.

  const [unwrappedParams, setUnwrappedParams] = useState<{ id: string } | null>(null)

  useEffect(() => {
    params.then(setUnwrappedParams)
  }, [params])

  const router = useRouter()
  const { toast } = useToast()
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [categories, setCategories] = useState<Category[]>([])
  const [imagePreview, setImagePreview] = useState<string | null>(null)

  const form = useForm<z.infer<typeof productSchema>>({
    resolver: zodResolver(productSchema),
    defaultValues: {
      name: '',
      description: '',
      price: '',
      stock: '0',
      image: '',
      categoryId: '',
    },
  })

  useEffect(() => {
    if (!unwrappedParams) return

    const fetchData = async () => {
      try {
        const [categoriesData, productData] = await Promise.all([CategoryService.getAll(), ProductService.getById(unwrappedParams.id)])

        setCategories(categoriesData)

        if (productData) {
          form.reset({
            name: productData.name,
            description: productData.description,
            price: productData.price.toString(),
            stock: productData.stock.toString(),
            image: productData.image || '',
            categoryId: productData.categoryId || (productData.category ? categoriesData.find((c) => c.name === productData.category)?.id : '') || '',
          })
          if (productData.image) setImagePreview(productData.image)
        } else {
          toast({
            variant: 'destructive',
            title: 'Error',
            description: 'Producto no encontrado',
          })
          router.push('/admin/products')
        }
      } catch (error) {
        console.error(error)
        toast({
          variant: 'destructive',
          title: 'Error',
          description: 'Error al cargar datos',
        })
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [unwrappedParams, form, router, toast])

  const onSubmit = async (values: z.infer<typeof productSchema>) => {
    if (!unwrappedParams) return
    setSaving(true)
    try {
      await ProductService.update(unwrappedParams.id, {
        ...values,
        price: Number(values.price),
        stock: Number(values.stock),
      })

      toast({
        title: 'Éxito',
        description: 'Producto actualizado correctamente',
      })
      router.push('/admin/products')
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'No se pudo actualizar el producto',
      })
    } finally {
      setSaving(false)
    }
  }

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const url = e.target.value
    if (url) setImagePreview(url)
    else setImagePreview(null)
    form.setValue('image', url)
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center h-96">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    )
  }

  return (
    <div className="space-y-6 max-w-2xl mx-auto py-6">
      <div className="flex items-center gap-4">
        <Link href="/admin/products">
          <Button variant="ghost" size="icon">
            <ArrowLeft className="h-4 w-4" />
          </Button>
        </Link>
        <h1 className="text-2xl font-bold">Editar Producto</h1>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Nombre del Producto</FormLabel>
                <FormControl>
                  <Input placeholder="Ej: iPhone 15 Pro" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="description"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Descripción</FormLabel>
                <FormControl>
                  <Textarea placeholder="Detalles del producto..." className="min-h-[100px]" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <div className="grid grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="price"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Precio</FormLabel>
                  <FormControl>
                    <Input type="number" step="0.01" placeholder="0.00" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="stock"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Stock Actual</FormLabel>
                  <FormControl>
                    <Input type="number" placeholder="0" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <FormField
            control={form.control}
            name="categoryId"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Categoría</FormLabel>
                <Select onValueChange={field.onChange} value={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecciona una categoría" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {categories.map((category) => (
                      <SelectItem key={category.id} value={category.id}>
                        {category.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="image"
            render={({ field }) => (
              <FormItem>
                <FormLabel>URL de la Imagen</FormLabel>
                <FormControl>
                  <Input placeholder="https://ejemplo.com/imagen.jpg" {...field} onChange={handleImageChange} />
                </FormControl>
                <FormDescription>Por ahora solo soportamos URLs externas.</FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />

          {imagePreview && (
            <div className="mt-4">
              <p className="text-sm text-muted-foreground mb-2">Vista previa:</p>
              <div className="relative h-48 w-48 border rounded-md overflow-hidden">
                <Image src={imagePreview} alt="Preview" fill className="object-cover" unoptimized onError={() => setImagePreview(null)} />
              </div>
            </div>
          )}

          <div className="flex justify-end gap-4 pt-4">
            <Link href="/admin/products">
              <Button type="button" variant="outline">
                Cancelar
              </Button>
            </Link>
            <Button type="submit" disabled={saving}>
              {saving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              <Save className="mr-2 h-4 w-4" />
              Guardar Cambios
            </Button>
          </div>
        </form>
      </Form>
    </div>
  )
}
