'use client';

import { DollarSign, ShoppingCart, Users } from 'lucide-react';
import { StatCard } from './components/StatCard';
import { RevenueChart } from './components/RevenueChart';

export default function AdminDashboard() {
  return (
    <div className="space-y-6">
      {/* Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard
          title="Ventas Totales"
          value="$983,410"
          trend="+3.34%"
          trendUp={true}
          icon={DollarSign}
          iconBgColor="bg-blue-100"
          iconColor="text-blue-600"
        />
        <StatCard
          title="Pedidos Totales"
          value="58,375"
          trend="-2.89%"
          trendUp={false}
          icon={ShoppingCart}
          iconBgColor="bg-indigo-100"
          iconColor="text-indigo-600"
        />
        <StatCard
          title="Visitantes Totales"
          value="237,782"
          trend="+8.02%"
          trendUp={true}
          icon={Users}
          iconBgColor="bg-green-100"
          iconColor="text-green-600"
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Chart takes 2 columns */}
        <div className="lg:col-span-2">
          <RevenueChart />
        </div>

        {/* Side Widget (Target) */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center justify-center">
          <h3 className="text-lg font-bold text-gray-800 self-start mb-4">Meta Mensual</h3>
          
          <div className="relative h-48 w-48 flex items-center justify-center">
            {/* Simple CSS Ring for demo, replace with Recharts Pie later */}
            <div className="w-40 h-40 rounded-full border-8 border-gray-100 border-t-blue-600 border-r-blue-600 transform -rotate-45"></div>
            <div className="absolute flex flex-col items-center">
              <span className="text-3xl font-bold text-gray-800">85%</span>
              <span className="text-xs text-green-500 font-medium">+8.02%</span>
            </div>
          </div>
          
          <p className="text-center text-sm text-gray-500 mt-4 px-4">
            ¡Gran Progreso! Has alcanzado el 85% de tu meta este mes.
          </p>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
           <div className="flex justify-between items-center mb-4">
             <h3 className="text-lg font-bold text-gray-800">Usuarios Activos</h3>
             <span className="text-green-500 text-sm font-medium">+8.02%</span>
           </div>
           <div className="space-y-4">
             {/* Mock Progress Items */}
             <div>
               <div className="flex justify-between text-sm mb-1">
                 <span className="font-medium">Estados Unidos</span>
                 <span className="text-gray-500">36%</span>
               </div>
               <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                 <div className="h-full bg-blue-600 w-[36%]"></div>
               </div>
             </div>
             <div>
               <div className="flex justify-between text-sm mb-1">
                 <span className="font-medium">Reino Unido</span>
                 <span className="text-gray-500">24%</span>
               </div>
               <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                 <div className="h-full bg-blue-300 w-[24%]"></div>
               </div>
             </div>
           </div>
        </div>
        
        <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
           <h3 className="text-lg font-bold text-gray-800 mb-4">Tasa de Conversión</h3>
           <div className="h-40 bg-gray-50 rounded-lg flex items-center justify-center text-gray-400">
             Gráfico de Embudo (Placeholder)
           </div>
        </div>
      </div>
    </div>
  );
}
