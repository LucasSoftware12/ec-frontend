

'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Star, ShoppingCart, Heart, Truck, Shield, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useCartStore } from '@/store/useCartStore';
import { Product } from '@/types/product';
import ProductSpecs from './ProductSpecs';

interface ProductDetailsProps {
  product: Product;
}

export default function ProductDetails({ product }: ProductDetailsProps) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCartStore();

  const handleAddToCart = () => {
    addToCart(product, quantity);
  };

  // Simular imágenes adicionales si solo hay una (para la demo UI vertical)
  const displayImages = product.images.length > 1 
    ? product.images 
    : [product.image, product.image, product.image, product.image].filter(Boolean);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
      {/* Columna Izquierda: Galería Vertical + Imagen Principal + Descripción Técnica */}
      <div className="lg:col-span-8 space-y-8">
        <div className="flex flex-col lg:flex-row gap-4">
          
          {/* Thumbnails Verticales (Izquierda) */}
          <div className="order-2 lg:order-1 flex lg:flex-col gap-4 overflow-x-auto lg:overflow-visible scrollbar-hide">
            {displayImages.map((image, index) => (
              <button
                key={index}
                onClick={() => setSelectedImage(index)}
                className={`relative flex-shrink-0 w-20 h-20 aspect-square rounded-lg overflow-hidden border-2 transition-all hover:opacity-100 ${
                  selectedImage === index 
                    ? 'border-blue-600 opacity-100 ring-2 ring-blue-600/20' 
                    : 'border-transparent opacity-70 hover:border-gray-300'
                }`}
              >
                <img src={image} alt={`${product.name} thumbnail ${index + 1}`} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>

          {/* Imagen Principal (Centro) */}
          <div className="order-1 lg:order-2 flex-grow relative aspect-square lg:aspect-[4/3] rounded-2xl overflow-hidden bg-white/5 border border-white/10 shadow-sm">
            <img 
              src={displayImages[selectedImage] || product.image} 
              alt={product.name} 
              className="w-full h-full object-contain p-4 mix-blend-multiply dark:mix-blend-normal" 
            />
            {product.sale && (
              <Badge className="absolute top-4 left-4 bg-red-500 hover:bg-red-600 text-lg px-3 py-1">
                Oferta
              </Badge>
            )}
          </div>
        </div>



        {/* Descripción Técnica (Abajo de la imagen) */}
        <div className="mt-8 pt-8 border-t">
          <h2 className="text-2xl font-bold mb-4 font-outfit">Descripción del Producto</h2>
          <div className="prose prose-blue max-w-none text-muted-foreground leading-relaxed">
            <p className="text-lg">{product.description}</p>
            <p>
              Experimenta el rendimiento definitivo con el <strong>{product.name}</strong>. Diseñado para usuarios exigentes, este producto combina tecnología de vanguardia con una durabilidad excepcional. Ideal para gaming, creación de contenido y productividad intensiva.
            </p>
          </div>
          
          {/* Nueva Tabla de Specs Detallada */}
          <ProductSpecs product={product} />

        </div>
      </div>

      {/* Columna Derecha: Información de Compra (Sticky) */}
      <div className="lg:col-span-4 space-y-6">
        <div className="sticky top-24 p-6 rounded-2xl border border-white/10 bg-[#1a1d26]/80 backdrop-blur-sm shadow-xl">
          <div className="space-y-4">
            <h1 className="text-3xl lg:text-4xl font-bold font-outfit leading-tight">{product.name}</h1>
            
            {/* Rating */}
            <div className="flex items-center space-x-2">
              <div className="flex items-center text-yellow-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className={`h-4 w-4 ${i < Math.floor(product.rating) ? 'fill-current' : 'text-gray-300'}`} />
                ))}
              </div>
              <span className="text-sm text-muted-foreground font-medium">
                {product.rating} ({product.reviews} reseñas)
              </span>
            </div>

            {/* Price */}
            <div className="pt-2 pb-4 border-b">
              <div className="flex items-baseline space-x-3">
                <span className="text-4xl font-bold text-blue-600">${product.price}</span>
                {product.originalPrice && (
                  <span className="text-lg text-muted-foreground line-through decoration-red-500/50">${product.originalPrice}</span>
                )}
              </div>
              {product.sale && (
                <p className="text-sm text-red-600 font-medium mt-1">
                  Ahorras ${product.originalPrice! - product.price} ({(
                    ((product.originalPrice! - product.price) / product.originalPrice!) * 100
                  ).toFixed(0)}%)
                </p>
              )}
            </div>

            <p className="text-sm text-muted-foreground">Impuestos incluidos. Envío calculado al finalizar la compra.</p>

            {/* Stock */}
            <div className="flex items-center justify-between py-2">
              <span className="font-medium text-sm">Disponibilidad:</span>
              <Badge variant={product.stock > 0 ? 'outline' : 'destructive'} className={product.stock > 0 ? 'text-green-600 border-green-600 bg-green-50' : ''}>
                {product.stock > 0 ? 'En Stock' : 'Agotado'}
              </Badge>
            </div>

            {/* Actions */}
            <div className="space-y-4 pt-4">
              <div className="flex items-center space-x-4">
                <span className="font-medium text-sm">Cantidad:</span>
                <div className="flex items-center border border-white/10 rounded-lg bg-white/5">
                  <Button variant="ghost" size="icon" onClick={() => setQuantity(Math.max(1, quantity - 1))} disabled={quantity <= 1} className="h-10 w-10">
                    -
                  </Button>
                  <span className="w-12 text-center font-medium">{quantity}</span>
                  <Button variant="ghost" size="icon" onClick={() => setQuantity(Math.min(product.stock, quantity + 1))} disabled={quantity >= product.stock} className="h-10 w-10">
                    +
                  </Button>
                </div>
              </div>

              <div className="flex gap-3">
                <Button size="lg" className="flex-1 h-12 text-base shadow-lg shadow-blue-600/20 hover:shadow-blue-600/40 transition-all font-semibold" onClick={handleAddToCart} disabled={product.stock === 0}>
                  <ShoppingCart className="mr-2 h-5 w-5" />
                  {product.stock === 0 ? 'Sin Stock' : 'Agregar al Carrito'}
                </Button>
                <Button size="icon" variant="outline" className="h-12 w-12 border-2">
                  <Heart className="h-5 w-5" />
                </Button>
              </div>
            </div>

            {/* Garantías */}
            <div className="space-y-3 pt-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-3">
                <Truck className="h-5 w-5 text-blue-600" />
                <span>Envío gratis en compras mayores a $50</span>
              </div>
              <div className="flex items-center gap-3">
                <Shield className="h-5 w-5 text-blue-600" />
                <span>Garantía oficial de 12 meses</span>
              </div>
              <div className="flex items-center gap-3">
                <RotateCcw className="h-5 w-5 text-blue-600" />
                <span>Devolución sin costo (30 días)</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
