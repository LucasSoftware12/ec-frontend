'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Mail, ArrowRight, Loader2, CheckCircle2 } from 'lucide-react';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simular llamada a API
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Aquí iría la lógica real de recuperación
    console.log('Recuperación para:', email);
    
    setIsLoading(false);
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <div className="mt-8 text-center space-y-6 animate-fade-in">
        <div className="bg-[#1a1d26] border border-gray-800 rounded-xl p-8 relative overflow-hidden group">
           <div className="absolute top-0 right-0 w-24 h-24 bg-green-500/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2"></div>
          
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-500/10 mb-6 group-hover:scale-110 transition-transform duration-300">
            <CheckCircle2 className="h-8 w-8 text-green-500" />
          </div>
          
          <h3 className="text-xl font-bold text-white mb-2">¡Correo enviado!</h3>
          <p className="text-gray-400 text-sm leading-relaxed">
            Hemos enviado las instrucciones para recuperar tu contraseña a <strong className="text-white">{email}</strong>.
            <br />Por favor, revisa tu bandeja de entrada.
          </p>
        </div>
        
        <Link
          href="/login"
          className="inline-flex items-center justify-center w-full py-3 px-4 rounded-lg 
                   border border-gray-700 shadow-sm bg-[#1a1d26] 
                   text-sm font-medium text-gray-300 
                   hover:bg-[#252833] hover:text-white hover:border-gray-600
                   focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-cyan-500
                   focus:ring-offset-[#0f1117]
                   transition-all duration-200"
        >
          Volver al inicio de sesión
        </Link>
      </div>
    );
  }

  return (
    <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
      <div className="group">
        <label htmlFor="email" className="block text-sm font-medium text-gray-400 mb-2">
          Correo electrónico
        </label>
        <div className="relative">
          <div className={`
            absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none transition-colors duration-200
            ${focusedField === 'email' ? 'text-cyan-400' : 'text-gray-500'}
          `}>
            <Mail className="h-5 w-5" />
          </div>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onFocus={() => setFocusedField('email')}
            onBlur={() => setFocusedField(null)}
            className="block w-full pl-10 pr-3 py-3 border border-gray-800 rounded-lg 
                     bg-[#1a1d26] text-white placeholder-gray-600
                     focus:outline-none focus:ring-1 focus:ring-cyan-500 focus:border-cyan-500
                     transition-all duration-200 sm:text-sm shadow-sm"
            placeholder="nombre@empresa.com"
            disabled={isLoading}
          />
        </div>
      </div>

      <div>
        <button
          type="submit"
          disabled={isLoading || !email}
          className="group relative w-full flex justify-center items-center py-3 px-4 border border-transparent 
                 rounded-lg shadow-lg text-sm font-bold text-white uppercase tracking-wide
                 bg-gradient-to-r from-blue-600 to-cyan-600 
                 hover:from-blue-500 hover:to-cyan-500
                 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-cyan-500 
                 focus:ring-offset-[#0f1117]
                 transition-all duration-200 transform hover:scale-[1.01] active:scale-[0.99]
                 disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none"
        >
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Enviando...
            </>
          ) : (
            <>
              Enviar enlace
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </>
          )}
        </button>
      </div>

      <div className="text-center text-sm">
        <Link href="/login" className="font-medium text-gray-400 hover:text-white transition-colors flex items-center justify-center gap-2 group">
          <span className="group-hover:-translate-x-1 transition-transform">←</span> Volver al inicio de sesión
        </Link>
      </div>
    </form>
  );
}