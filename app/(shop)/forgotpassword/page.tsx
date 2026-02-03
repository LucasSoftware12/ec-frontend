import ForgotPassword from './ForgotPassword';

export default function ForgotPasswordPage() {
  return (
    <div className="min-h-screen flex bg-[#0f1117]">
      {/* Left Section with Background Image */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 hover:scale-105"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1550751827-4bd374c3f58b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')"
          }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-br from-[#0f1117]/90 via-[#0f1117]/60 to-[#1a1d26]/40 backdrop-blur-[2px]"></div>
        
        <div className="relative z-10 flex flex-col justify-center items-center text-white px-16 w-full">
          <div className="space-y-6 max-w-lg">
            <h1 className="text-5xl font-bold leading-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
              Recuperación de <br />Cuenta
            </h1>
            <p className="text-xl text-gray-300 font-light leading-relaxed">
              No te preocupes, te ayudaremos a restablecer tu acceso y volver a tu espacio de trabajo.
            </p>
            
            <div className="pt-8 flex gap-4">
              <div className="flex -space-x-4">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-[#0f1117] bg-gray-600 flex items-center justify-center text-xs font-medium">
                    {i}
                  </div>
                ))}
              </div>
              <div className="flex flex-col justify-center">
                <span className="text-sm font-semibold text-white">Soporte 24/7</span>
                <span className="text-xs text-gray-400">Estamos aquí para ayudarte</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Section with Forgot Password Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center px-4 sm:px-6 lg:px-8 bg-[#0f1117] relative">
        {/* Background blobs for depth */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl translate-y-1/3 -translate-x-1/3 pointer-events-none"></div>

        <div className="w-full max-w-md space-y-8 relative z-10">
          <div className="text-center">
             <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-[#1a1d26] shadow-lg mb-6 border border-gray-800 group transition-transform duration-300 hover:scale-110">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-cyan-500 group-hover:text-cyan-400 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
              </svg>
            </div>
            <h2 className="text-3xl font-bold text-white tracking-tight">Recuperar contraseña</h2>
            <p className="mt-2 text-gray-400">Ingresa tu correo para recibir las instrucciones</p>
          </div>
          <ForgotPassword />
        </div>
      </div>
    </div>
  );
}