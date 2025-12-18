'use client';

import { LucideIcon } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string;
  trend: string;
  trendUp: boolean;
  icon?: LucideIcon;
  iconBgColor?: string;
  iconColor?: string;
}

export const StatCard = ({ title, value, trend, trendUp, icon: Icon, iconBgColor, iconColor }: StatCardProps) => {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-between h-40 relative overflow-hidden group hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start">
        <div>
          <p className="text-gray-500 font-medium mb-1">{title}</p>
          <h3 className="text-3xl font-bold text-gray-800">{value}</h3>
        </div>
        {Icon && (
          <div className={`p-3 rounded-lg ${iconBgColor || 'bg-gray-100'}`}>
            <Icon className={`h-6 w-6 ${iconColor || 'text-gray-600'}`} />
          </div>
        )}
      </div>
      
      <div className="flex items-center gap-2 mt-4">
        <span className={`text-sm font-semibold ${trendUp ? 'text-green-500' : 'text-red-500'}`}>
          {trend}
        </span>
        <span className="text-xs text-gray-400">vs semana anterior</span>
      </div>
    </div>
  );
};
