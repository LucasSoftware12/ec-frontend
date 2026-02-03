'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ShoppingCart, Star, Heart, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Product } from '@/types/product';
import { useCartStore } from '@/store/useCartStore';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCartStore();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addToCart(product);
  };

  return (
    <div className="group relative bg-[#1a1d26] rounded-2xl border border-gray-800 shadow-lg hover:shadow-cyan-500/20 hover:border-cyan-500/50 transition-all duration-300 overflow-hidden hover:-translate-y-1">
      {/* Sale Badge */}
      {product.sale && (
        <Badge className="absolute top-3 left-3 z-10 bg-red-500 text-white hover:bg-red-600 border-none shadow-lg shadow-red-500/20 animate-pulse">
          Oferta
        </Badge>
      )}

      {/* Wishlist Button */}
      <Button
        variant="secondary"
        size="icon"
        className="absolute top-3 right-3 z-10 opacity-0 translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 rounded-full shadow-md bg-[#252833] text-gray-400 hover:text-red-500 hover:bg-[#252833]"
      >
        <Heart className="h-4 w-4" />
      </Button>

      <Link href={`/products/${product.id}`} className="block h-full flex flex-col">
        {/* Product Image */}
        <div className="relative aspect-square overflow-hidden bg-[#20242f] p-4 group-hover:bg-[#252833] transition-colors">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-contain mix-blend-normal group-hover:scale-110 transition-transform duration-500 ease-in-out"
          />
        </div>

        {/* Product Info */}
        <div className="p-5 space-y-4 flex-1 flex flex-col">
          <div className="space-y-1">
            <h3 className="font-bold text-base line-clamp-1 text-white group-hover:text-cyan-400 transition-colors tracking-wide">
              {product.name}
            </h3>
            <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed">
              {product.description}
            </p>
          </div>

          <div className="mt-auto pt-2 flex items-center justify-between">
            {/* Price */}
            <div className="flex flex-col">
              <span className="font-bold text-xl text-white">
                ${product.price}
              </span>
              {product.originalPrice && (
                <span className="text-xs text-gray-500 line-through">
                  ${product.originalPrice}
                </span>
              )}
            </div>

            {/* Rating */}
            <div className="flex items-center space-x-1 bg-[#252833] px-2 py-1 rounded-md border border-gray-800">
               <Star className="h-3 w-3 text-yellow-500 fill-yellow-500" />
               <span className="text-xs font-semibold text-gray-300">{product.rating}</span>
            </div>
          </div>
        </div>
      </Link>

      {/* Add to Cart Button */}
      <div className="p-5 pt-0 mt-auto">
        <Button
          onClick={handleAddToCart}
          className="w-full rounded-xl shadow-lg shadow-blue-900/20 bg-blue-600 hover:bg-cyan-600 text-white font-medium transition-all duration-300 group-hover:shadow-cyan-500/25"
        >
          <Plus className="h-4 w-4 mr-2" />
          Agregar al Carrito
        </Button>
      </div>
    </div>
  );
};

export default ProductCard;