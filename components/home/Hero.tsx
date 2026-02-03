import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight, ShoppingBag, Truck, Shield, Star, Zap } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-[#0f1117] min-h-[90vh] flex items-center">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full z-0 overflow-hidden">
        <div className="absolute top-[-10%] right-[-5%] w-[800px] h-[800px] bg-blue-600/10 rounded-full blur-[120px] opacity-40 animate-pulse"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[800px] h-[800px] bg-cyan-500/10 rounded-full blur-[120px] opacity-40"></div>
        <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] opacity-[0.03]"></div>
      </div>

      <div className="container relative z-10 mx-auto px-4 py-20 lg:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          
          {/* Content */}
          <div className="space-y-10 text-center lg:text-left">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-[#1a1d26] border border-gray-800 text-cyan-400 text-sm font-medium mb-4 animate-in fade-in slide-in-from-bottom-4 duration-500 shadow-xl shadow-cyan-900/10">
              <Zap className="w-4 h-4 mr-2 text-yellow-500 fill-yellow-500" />
              <span>Setup Gamer 2024 Ready</span>
            </div>

            <h1 className="text-5xl lg:text-8xl font-black tracking-tight leading-[0.95] animate-in fade-in slide-in-from-bottom-8 duration-700 delay-100 text-white">
              DESATA TU <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 via-cyan-400 to-emerald-400">
                PODER REAL
              </span>
            </h1>
            
            <p className="text-xl text-gray-400 leading-relaxed max-w-2xl mx-auto lg:mx-0 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200">
              Eleva tu nivel con hardware premium. Desde periféricos de alta precisión hasta sistemas completos diseñados para la victoria.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-5 justify-center lg:justify-start pt-4 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-300">
              <Link href="/products">
                <Button size="lg" className="w-full sm:w-auto text-lg px-8 h-16 shadow-lg shadow-blue-500/25 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white border-0 font-bold tracking-wide rounded-xl transition-all hover:scale-105 hover:shadow-cyan-500/30">
                  EXPLORAR TIENDA
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/categories">
                <Button
                  variant="outline"
                  size="lg"
                  className="w-full sm:w-auto text-lg px-8 h-16 border-gray-700 bg-[#1a1d26] text-white hover:bg-[#252833] hover:text-cyan-400 hover:border-cyan-500/50 rounded-xl transition-all hover:scale-105"
                >
                  VER CATEGORÍAS
                </Button>
              </Link>
            </div>

            <div className="pt-10 flex items-center justify-center lg:justify-start gap-8 text-sm text-gray-400 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-500 border-t border-gray-800/50 mt-8">
              <div className="flex items-center gap-4">
                <div className="flex -space-x-3">
                  {[1,2,3,4].map(i => (
                    <div key={i} className="w-10 h-10 rounded-full border-2 border-[#0f1117] bg-gray-800 flex items-center justify-center overflow-hidden">
                       <img src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="User" />
                    </div>
                  ))}
                </div>
                <div className="flex flex-col">
                   <div className="flex text-yellow-500 space-x-0.5">
                     <Star className="w-4 h-4 fill-current" />
                     <Star className="w-4 h-4 fill-current" />
                     <Star className="w-4 h-4 fill-current" />
                     <Star className="w-4 h-4 fill-current" />
                     <Star className="w-4 h-4 fill-current" />
                   </div>
                   <span className="font-medium text-gray-300 mt-1">+2.5k Gamers Satisfechos</span>
                </div>
              </div>
            </div>
          </div>

          {/* Hero Image / Visuals */}
          <div className="relative animate-in fade-in zoom-in-95 duration-1000 delay-300 hidden lg:block">
            <div className="relative rounded-[3rem] overflow-hidden shadow-2xl transition-transform duration-500 ring-1 ring-white/10 group">
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/20 to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10 pointer-events-none"></div>
              <img
                src="https://images.pexels.com/photos/777001/pexels-photo-777001.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Gaming Setup"
                className="w-full h-[650px] object-cover scale-100 group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0f1117] via-transparent to-transparent opacity-80"></div>
              
              <div className="absolute bottom-10 left-10 right-10 text-white p-6 backdrop-blur-xl bg-[#0f1117]/60 rounded-3xl border border-white/10 shadow-2xl">
                 <p className="font-medium text-xl leading-relaxed">"La calidad de construcción y el rendimiento son simplemente de otro nivel. Recomendado al 100%."</p>
                 <div className="mt-6 flex items-center gap-4">
                    <img src="https://i.pravatar.cc/100?img=5" className="w-12 h-12 rounded-full border-2 border-cyan-500" alt="Reviewer" />
                    <div>
                      <p className="text-base font-bold text-white">Alex 'Shooter' R.</p>
                      <p className="text-xs text-cyan-400 font-mono uppercase tracking-wider">Pro Gamer</p>
                    </div>
                 </div>
              </div>
            </div>

            {/* Floating Elements */}
            <div className="absolute -top-12 -right-12 bg-[#1a1d26] border border-gray-700 p-5 rounded-2xl shadow-2xl shadow-black/50 animate-bounce duration-[4000ms] z-20">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-green-500/20 rounded-full">
                   <Truck className="h-6 w-6 text-green-400" />
                </div>
                <div>
                  <p className="font-bold text-white">Envío Gratis</p>
                  <p className="text-xs text-gray-400">En pedidos > $50</p>
                </div>
              </div>
            </div>
            
             <div className="absolute -bottom-8 -left-8 bg-[#1a1d26] border border-gray-700 p-5 rounded-2xl shadow-2xl shadow-black/50 animate-pulse duration-[3000ms] z-20">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-cyan-500/20 rounded-full">
                   <Shield className="h-6 w-6 text-cyan-400" />
                </div>
                <div>
                  <p className="font-bold text-white">Garantía Total</p>
                  <p className="text-xs text-gray-400">3 años de cobertura</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;