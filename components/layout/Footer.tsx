import React from 'react';
import Link from 'next/link';
import { Facebook, Twitter, Instagram, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-[#0f1117] border-t border-gray-800 text-gray-300">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-blue-600 to-cyan-600 flex items-center justify-center shadow-lg shadow-blue-900/20">
                <span className="text-white font-bold text-sm">S</span>
              </div>
              <span className="font-bold text-xl text-white tracking-tight">Store</span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed">
              Tu tienda en línea de confianza con productos de calidad y precios increíbles.
              Comprometidos con la excelencia en servicio al cliente.
            </p>
            <div className="flex space-x-4">
              <Link href="#" className="text-gray-500 hover:text-white transition-colors">
                <Facebook className="h-5 w-5" />
              </Link>
              <Link href="#" className="text-gray-500 hover:text-white transition-colors">
                <Twitter className="h-5 w-5" />
              </Link>
              <Link href="#" className="text-gray-500 hover:text-white transition-colors">
                <Instagram className="h-5 w-5" />
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg text-white">Enlaces Rápidos</h3>
            <nav className="flex flex-col space-y-2">
              <Link href="/" className="text-gray-500 hover:text-cyan-400 transition-colors text-sm">
                Inicio
              </Link>
              <Link href="/products" className="text-gray-500 hover:text-cyan-400 transition-colors text-sm">
                Productos
              </Link>
              <Link href="/categories" className="text-gray-500 hover:text-cyan-400 transition-colors text-sm">
                Categorías
              </Link>
              <Link href="/about" className="text-gray-500 hover:text-cyan-400 transition-colors text-sm">
                Nosotros
              </Link>
              <Link href="/contact" className="text-gray-500 hover:text-cyan-400 transition-colors text-sm">
                Contacto
              </Link>
            </nav>
          </div>

          {/* Customer Service */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg text-white">Servicio al Cliente</h3>
            <nav className="flex flex-col space-y-2">
              <Link href="/help" className="text-gray-500 hover:text-cyan-400 transition-colors text-sm">
                Centro de Ayuda
              </Link>
              <Link href="/returns" className="text-gray-500 hover:text-cyan-400 transition-colors text-sm">
                Devoluciones
              </Link>
              <Link href="/shipping" className="text-gray-500 hover:text-cyan-400 transition-colors text-sm">
                Envíos
              </Link>
              <Link href="/faq" className="text-gray-500 hover:text-cyan-400 transition-colors text-sm">
                Preguntas Frecuentes
              </Link>
              <Link href="/privacy" className="text-gray-500 hover:text-cyan-400 transition-colors text-sm">
                Política de Privacidad
              </Link>
            </nav>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg text-white">Contacto</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Phone className="h-4 w-4 text-cyan-500" />
                <span className="text-gray-400 text-sm">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-4 w-4 text-cyan-500" />
                <span className="text-gray-400 text-sm">info@store.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="h-4 w-4 text-cyan-500" />
                <span className="text-gray-400 text-sm">123 Commerce St, Ciudad</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-500 text-sm">
              © 2024 Store. Todos los derechos reservados.
            </p>
            <div className="flex space-x-6 text-sm">
              <Link href="/terms" className="text-gray-500 hover:text-white transition-colors">
                Términos de Servicio
              </Link>
              <Link href="/privacy" className="text-gray-500 hover:text-white transition-colors">
                Privacidad
              </Link>
              <Link href="/cookies" className="text-gray-500 hover:text-white transition-colors">
                Cookies
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;