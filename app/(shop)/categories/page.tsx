import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ProductService } from '@/services/product.service';

const categoryImages: { [key: string]: string } = {
  'Notebooks': 'https://images.pexels.com/photos/18105/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=800',
  'Componentes': 'https://images.pexels.com/photos/2582937/pexels-photo-2582937.jpeg?auto=compress&cs=tinysrgb&w=800',
  'Periféricos': 'https://images.pexels.com/photos/5082560/pexels-photo-5082560.jpeg?auto=compress&cs=tinysrgb&w=800',
  'Monitores': 'https://images.pexels.com/photos/9072343/pexels-photo-9072343.jpeg?auto=compress&cs=tinysrgb&w=800',
  'default': 'https://images.pexels.com/photos/356056/pexels-photo-356056.jpeg?auto=compress&cs=tinysrgb&w=800'
};

export default async function CategoriesPage() {
  const categories = await ProductService.getCategories();

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold font-outfit mb-4">Nuestras Categorías</h1>
        <p className="text-muted-foreground text-lg">Explora todo nuestro catálogo organizado para ti.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {categories.map((category: any) => {
          const imageSrc = categoryImages[category.name] || categoryImages['default'];

          return (
            <Link 
              key={category.id} 
              href={`/products?categoryId=${category.id}`}
              className="group relative overflow-hidden rounded-2xl bg-white shadow-lg h-[300px] transition-all hover:scale-[1.02] hover:shadow-xl"
            >
              <div className="absolute inset-0">
                <img
                  src={imageSrc}
                  alt={category.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
              </div>

              <div className="absolute bottom-0 left-0 p-6 w-full">
                <h2 className="text-2xl font-bold text-white mb-2">{category.name}</h2>
                <p className="text-gray-200 text-sm line-clamp-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-4 group-hover:translate-y-0">
                  {category.description || 'Explora los mejores productos de esta categoría'}
                </p>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
