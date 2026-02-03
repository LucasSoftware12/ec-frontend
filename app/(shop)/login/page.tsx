import LoginForm from "./LoginForm";

export default function LoginPage() {
  return (
    <div className="min-h-screen flex bg-[#0f1117] text-white">
      {/* Left Column: Form Section */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center px-8 sm:px-12 lg:px-16 xl:px-24 relative z-10">
        <div className="w-full max-w-md mx-auto space-y-8 animate-in slide-in-from-left-4 duration-700 fade-in">
          
          {/* Logo / Brand Header */}
          <div className="flex flex-col space-y-2">
            <div className="h-10 w-10 bg-gradient-to-tr from-blue-600 to-cyan-400 rounded-lg flex items-center justify-center mb-4 shadow-lg shadow-blue-500/20">
              <span className="text-xl font-bold text-white">S</span>
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-white">
              Bienvenido de nuevo
            </h1>
            <p className="text-gray-400">
              Accede al panel de control de tu tienda
            </p>
          </div>

          <LoginForm />

          <p className="text-center text-xs text-gray-500 pt-8">
            &copy; {new Date().getFullYear()} Store Inc. Todos los derechos reservados.
          </p>
        </div>
      </div>

      {/* Right Column: Visual Section */}
      <div className="hidden lg:block lg:w-1/2 relative bg-gray-900 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-40 mix-blend-overlay"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop')"
          }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/40 to-[#0f1117]"></div>
        
        {/* Decorative Elements */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-12 z-20">
          <div className="space-y-4 max-w-lg backdrop-blur-sm bg-black/10 p-8 rounded-2xl border border-white/5 shadow-2xl">
            <h2 className="text-3xl font-bold text-white">Potencia tu Infraestructura</h2>
            <p className="text-lg text-gray-300">
              Gestiona tu inventario, pedidos y clientes con la plataforma más avanzada del mercado.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

