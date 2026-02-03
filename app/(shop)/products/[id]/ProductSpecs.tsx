import React from 'react';
import { Product } from '@/types/product';

interface ProductSpecsProps {
  product: Product;
}

// Helper para generar specs basados en la categoría/nombre (Simulación para demo)
const getSpecs = (product: Product) => {
  const name = product.name.toLowerCase();
  
  if (name.includes('macbook') || name.includes('laptop') || name.includes('notebook')) {
    return [
      { label: 'Marca', value: 'Apple / ASUS / Dell' },
      { label: 'Procesador', value: 'Intel Core i9 / M3 Max' },
      { label: 'RAM', value: '32 GB DDR5' },
      { label: 'Almacenamiento', value: '1 TB SSD NVMe' },
      { label: 'Pantalla', value: '16" Retina / OLED 120Hz' },
      { label: 'Gráficos', value: 'NVIDIA RTX 4070 / Apple GPU' },
      { label: 'Sistema Operativo', value: 'macOS / Windows 11 Pro' },
      { label: 'Conectividad', value: 'Wi-Fi 6E, Bluetooth 5.3' },
      { label: 'Batería', value: 'Hasta 18 horas' },
      { label: 'Peso', value: '1.6 kg' },
    ];
  }

  if (name.includes('monitor')) {
    return [
      { label: 'Tamaño de pantalla', value: '27" / 34" Ultrawide' },
      { label: 'Resolución', value: '4K UHD (3840 x 2160) / WQHD' },
      { label: 'Tasa de refresco', value: '144Hz / 240Hz' },
      { label: 'Panel', value: 'IPS / OLED' },
      { label: 'Tiempo de respuesta', value: '1ms (GtG) / 0.03ms' },
      { label: 'Color', value: '100% sRGB, HDR10' },
      { label: 'Entradas', value: '2x HDMI 2.1, 1x DisplayPort 1.4, USB-C' },
      { label: 'Ajuste', value: 'Altura, Inclinación, Giro' },
    ];
  }

  if (name.includes('mouse') || name.includes('teclado') || name.includes('headphone') || name.includes('audífonos')) {
    return [
      { label: 'Conectividad', value: 'Inalámbrico 2.4GHz / Bluetooth' },
      { label: 'Batería', value: 'Recargable USB-C (Hasta 70h)' },
      { label: 'Sensor', value: 'Óptico 26K DPI (Mouse)' },
      { label: 'Switches', value: 'Mecánicos Rojos/Marrones (Teclado)' },
      { label: 'Iluminación', value: 'RGB Chroma Personalizable' },
      { label: 'Compatibilidad', value: 'PC, Mac, PS5, Xbox' },
      { label: 'Material', value: 'Aluminio / Plástico PBT' },
    ];
  }

  // Default / Componentes
  return [
    { label: 'Marca', value: 'Premium Tech Brand' },
    { label: 'Modelo', value: product.name.split(' ').slice(0, 2).join(' ') + '-X' },
    { label: 'Dimensiones', value: '46.9 x 28.5 x 40 cm' },
    { label: 'Peso', value: '2.5 kg' },
    { label: 'Garantía', value: '2 Años Oficial' },
    { label: 'País de Origen', value: 'Importado' },
    { label: 'Color', value: 'Negro Mate / Blanco' },
    { label: 'Material', value: 'Aleación de Aluminio / Vidrio Templado' },
  ];
};

export default function ProductSpecs({ product }: ProductSpecsProps) {
  const specs = getSpecs(product);

  return (
    <div className="mt-8">
      <h3 className="text-xl font-bold mb-4">Detalles Técnicos y Especificaciones</h3>
      <div className="overflow-hidden rounded-lg border border-white/10">
        <table className="w-full text-sm text-left">
          <tbody>
            {specs.map((spec, index) => (
              <tr 
                key={index} 
                className={`border-b border-white/5 last:border-0 hover:bg-white/5 transition-colors`}
              >
                <th className="py-3 px-4 font-medium text-muted-foreground w-1/3 border-r border-white/10 bg-white/5">
                  {spec.label}
                </th>
                <td className="py-3 px-4 text-gray-200 font-medium">
                  {spec.value}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      <div className="mt-6 p-4 bg-blue-500/10 rounded-lg text-sm text-blue-200/80 border border-blue-500/20">
        <p><strong>Nota:</strong> Las especificaciones pueden variar según la configuración regional. Las imágenes son ilustrativas.</p>
      </div>
    </div>
  );
}
