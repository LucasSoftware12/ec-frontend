import React from 'react'
import { Metadata } from 'next'
import ProductCard from '@/components/products/ProductCard'
import { ProductService } from '@/services/product.service'

export const metadata: Metadata = {
  title: 'Productos - EcommerceStore',
  description: 'Descubre toda nuestra colección de productos de calidad con los mejores precios.',
}

export default async function ProductsPage() {
  const { products } = await ProductService.getAll()

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="space-y-6">
        <div className="text-center space-y-4">
          <h1 className="text-3xl lg:text-4xl font-bold">Todos los Productos</h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">Explora nuestra amplia selección de productos de calidad</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
          {products.length === 0 && <div className="col-span-full text-center py-12 text-muted-foreground">No se encontraron productos disponibles.</div>}
        </div>
      </div>
    </div>
  )
}
