import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import ProductCard from '@/components/products/ProductCard';
import { ProductService } from '@/services/product.service';

const FeaturedProducts = async () => {
  const { products } = await ProductService.getAll();
  // Filter featured products or just take the first 4 if 'featured' flag is not reliable yet
  const featuredProducts = products.slice(0, 4); 

  return (
    <section className="py-24 bg-[#0f1117] relative">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0f1117] to-[#1a1d26]/50 pointer-events-none"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="space-y-4 max-w-2xl">
            <h2 className="text-3xl lg:text-5xl font-bold text-white tracking-tight">
              Productos <span className="text-cyan-400">Destacados</span>
            </h2>
            <p className="text-gray-400 text-lg">
              Equípate con lo mejor. Nuestra selección premium de hardware y accesorios para el gamer exigente.
            </p>
          </div>
          <Link href="/products">
            <Button variant="outline" className="border-gray-700 bg-[#1a1d26] text-white hover:bg-[#252833] hover:text-cyan-400 hover:border-cyan-500/50">
              Ver Todo el Catálogo
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
          {featuredProducts.length === 0 && (
            <div className="col-span-full text-center py-20 bg-[#1a1d26] rounded-2xl border border-dashed border-gray-800">
              <p className="text-gray-500 text-lg">Cargando la mejor selección...</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;