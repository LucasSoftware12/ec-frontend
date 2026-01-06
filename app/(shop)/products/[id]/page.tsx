import React from 'react';
import { notFound } from 'next/navigation';
import { ProductService } from '@/services/product.service';
import ProductDetails from './ProductDetails';
import { Metadata } from 'next';

interface Props {
  params: {
    id: string;
  };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = await ProductService.getById(params.id);

  if (!product) {
    return {
      title: 'Producto no encontrado',
    };
  }

  return {
    title: `${product.name} - EcommerceStore`,
    description: product.description,
  };
}

export default async function ProductPage({ params }: Props) {
  const product = await ProductService.getById(params.id);

  if (!product) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <ProductDetails product={product} />
    </div>
  );
}
