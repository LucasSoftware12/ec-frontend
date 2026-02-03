import React from 'react';
import Image from 'next/image';
import { Shield, Truck, Users, Award, Target, Zap } from 'lucide-react';

export const metadata = {
  title: 'Nosotros - Store',
  description: 'Conoce más sobre Store, tu destino número uno para tecnología y gaming.',
};

export default function AboutPage() {
  return (
    <div className="bg-[#0f1117] text-white">
      {/* Hero Section */}
      <section className="relative py-24 overflow-hidden">
         <div className="absolute top-0 left-0 w-full h-full z-0 overflow-hidden">
            <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[100px] opacity-40 animate-pulse"></div>
            <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-cyan-500/10 rounded-full blur-[100px] opacity-40"></div>
          </div>
        <div className="container relative z-10 mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <h1 className="text-5xl lg:text-7xl font-bold font-outfit tracking-tight leading-tight">
              Revolucionando tu <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-cyan-400">
                Experiencia Digital
              </span>
            </h1>
            <p className="text-xl text-gray-400 leading-relaxed max-w-2xl mx-auto">
              En <strong className="text-white">Store</strong>, no solo vendemos tecnología; potenciamos tu pasión. Desde setups de alto rendimiento hasta gadgets esenciales, somos tu aliado en el mundo digital.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 border-y border-gray-800 bg-[#1a1d26]/30 backdrop-blur-sm">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            <div className="space-y-2">
              <h3 className="text-4xl lg:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-br from-blue-400 to-cyan-400">5+</h3>
              <p className="text-gray-400 font-medium">Años de Experiencia</p>
            </div>
            <div className="space-y-2">
              <h3 className="text-4xl lg:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-br from-blue-400 to-cyan-400">10k+</h3>
              <p className="text-gray-400 font-medium">Clientes Felices</p>
            </div>
            <div className="space-y-2">
              <h3 className="text-4xl lg:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-br from-blue-400 to-cyan-400">24/7</h3>
              <p className="text-gray-400 font-medium">Soporte Técnico</p>
            </div>
            <div className="space-y-2">
              <h3 className="text-4xl lg:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-br from-blue-400 to-cyan-400">100%</h3>
              <p className="text-gray-400 font-medium">Garantía Asegurada</p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-2xl opacity-30 blur-xl group-hover:opacity-50 transition duration-1000" />
              <img
                src="https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Team working"
                className="relative rounded-2xl shadow-2xl w-full object-cover h-[600px] grayscale hover:grayscale-0 transition duration-700"
              />
            </div>
            <div className="space-y-10">
              <div className="space-y-6">
                <h2 className="text-3xl lg:text-5xl font-bold font-outfit">Nuestra Misión</h2>
                <p className="text-lg text-gray-400 leading-relaxed">
                  Democratizar el acceso a la tecnología de punta. Creemos que todos merecen tener las herramientas necesarias para crear, jugar y trabajar al máximo nivel, sin complicaciones ni costos ocultos.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {[
                  { icon: Shield, title: "Confianza Total", desc: "Productos originales con garantía oficial directa de fabricante." },
                  { icon: Truck, title: "Envíos Rápidos", desc: "Logística optimizada para que recibas tu pedido en tiempo récord." },
                  { icon: Target, title: "Asesoría Expert", desc: "Equipo especializado listo para guiarte en tu compra ideal." },
                  { icon: Zap, title: "Innovación", desc: "Siempre a la vanguardia con los últimos lanzamientos del mercado." }
                ].map((item, idx) => (
                  <div key={idx} className="p-6 rounded-2xl bg-[#1a1d26] border border-gray-800 hover:border-cyan-500/50 hover:bg-[#20242f] transition-all group">
                    <item.icon className="w-8 h-8 text-cyan-500 mb-4 group-hover:scale-110 transition-transform" />
                    <h3 className="font-bold text-lg mb-2 text-white">{item.title}</h3>
                    <p className="text-sm text-gray-400">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-blue-900/5 z-0"></div>
        <div className="container relative z-10 mx-auto px-4 text-center space-y-8">
          <h2 className="text-3xl lg:text-5xl font-bold font-outfit">¿Listo para mejorar tu setup?</h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Explora nuestro catálogo y encuentra exactamente lo que necesitas para llevar tu experiencia al siguiente nivel.
          </p>
          <a 
            href="/products" 
            className="inline-flex items-center justify-center px-10 py-4 text-lg font-bold text-white bg-gradient-to-r from-blue-600 to-cyan-600 rounded-full hover:from-blue-500 hover:to-cyan-500 transition-all shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:scale-105"
          >
            Ver Productos
          </a>
        </div>
      </section>
    </div>
  );
}
