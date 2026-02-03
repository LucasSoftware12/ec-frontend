import React from 'react';

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { Card, CardContent } from '@/components/ui/card';

const brands = [
  { name: 'Apple', logo: 'https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg' },
  { name: 'Asus', logo: 'https://upload.wikimedia.org/wikipedia/commons/2/2e/ASUS_Logo.svg' },
  { name: 'Dell', logo: 'https://upload.wikimedia.org/wikipedia/commons/4/48/Dell_Logo.svg' },
  { name: 'Lenovo', logo: 'https://upload.wikimedia.org/wikipedia/commons/b/b8/Lenovo_logo_2015.svg' },
  { name: 'Logitech', logo: 'https://upload.wikimedia.org/wikipedia/commons/1/17/Logitech_logo.svg' },
  { name: 'Nvidia', logo: 'https://upload.wikimedia.org/wikipedia/commons/2/21/Nvidia_logo.svg' },
  { name: 'Intel', logo: 'https://upload.wikimedia.org/wikipedia/commons/8/85/Intel_logo_2023.svg' },
  { name: 'AMD', logo: 'https://upload.wikimedia.org/wikipedia/commons/7/7c/AMD_Logo.svg' },
  { name: 'HP', logo: 'https://upload.wikimedia.org/wikipedia/commons/a/ad/HP_logo_2012.svg' },
  { name: 'Microsoft', logo: 'https://upload.wikimedia.org/wikipedia/commons/9/96/Microsoft_logo_%282012%29.svg' },
];

const BrandsCarousel = () => {
  return (
    <section className="py-24 bg-[#0f1117] border-t border-gray-900">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl font-bold text-white tracking-tight">Marcas <span className="text-cyan-400">Oficiales</span></h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            Solo trabajamos con los gigantes de la tecnología para garantizarte calidad extrema
          </p>
        </div>

        <div className="flex justify-center w-full">
          <Carousel
            opts={{
              align: 'start',
              loop: true,
            }}
            className="w-full max-w-6xl"
          >
            <CarouselContent className="-ml-2 md:-ml-4">
              {brands.map((brand) => (
                <CarouselItem key={brand.name} className="pl-2 md:pl-4 basis-1/2 md:basis-1/4 lg:basis-1/5">
                  <div className="p-1">
                    <div className="flex items-center justify-center p-8 aspect-[4/3] rounded-2xl bg-[#1a1d26] border border-gray-800 hover:border-cyan-500/50 hover:bg-[#20242f] hover:shadow-lg hover:shadow-cyan-500/10 transition-all duration-300 group cursor-pointer">
                       <div className="relative w-full h-full grayscale group-hover:grayscale-0 transition-all duration-500 opacity-50 group-hover:opacity-100 flex items-center justify-center">
                       <img
                           src={brand.logo}
                           alt={brand.name}
                           className="w-full h-full object-contain filter invert opacity-80 group-hover:invert-0 group-hover:opacity-100 transition-all"
                         />
                       </div>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden md:flex bg-[#1a1d26] border-gray-700 text-white hover:bg-cyan-600 hover:border-cyan-600" />
            <CarouselNext className="hidden md:flex bg-[#1a1d26] border-gray-700 text-white hover:bg-cyan-600 hover:border-cyan-600" />
          </Carousel>
        </div>
      </div>
    </section>
  );
};

export default BrandsCarousel;
