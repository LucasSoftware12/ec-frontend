import ForgotPassword from './ForgotPassword';

export default function ForgotPasswordPage() {
  return (
    <div className="min-h-screen flex">
      {/* Left Section with Background Image */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-blue-600 to-indigo-900 relative">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1080&q=80')"
          }}
        ></div>
        <div className="relative z-10 flex flex-col justify-center items-center text-white px-16">
          <h1 className="text-4xl font-bold mb-6 text-center">¿Problemas para acceder?</h1>
          <p className="text-xl text-center">Te ayudaremos a recuperar tu cuenta</p>
        </div>
      </div>

      {/* Right Section with Forgot Password Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="w-full max-w-md space-y-8 p-8 bg-white rounded-xl shadow-lg">
          <div className="text-center">
            <div className="mx-auto h-12 w-12 bg-blue-600 rounded-full flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>
            <h2 className="mt-6 text-3xl font-bold text-gray-900">Recuperar contraseña</h2>
            <p className="mt-2 text-gray-600">Te enviaremos un enlace para restablecer tu contraseña</p>
          </div>
          <ForgotPassword />
        </div>
      </div>
    </div>
  );
}