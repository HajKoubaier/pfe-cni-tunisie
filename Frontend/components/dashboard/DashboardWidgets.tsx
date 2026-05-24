import React from 'react';
import { LucideIcon, TrendingUp, TrendingDown, Clock } from 'lucide-react';

interface StatsCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  trend?: {
    value: string;
    isPositive: boolean;
  };
  subtitle?: string;
  color?: string;
}

export const StatsCard: React.FC<StatsCardProps> = ({ title, value, icon, trend, subtitle, color = 'blue' }) => {
  const colorMap: Record<string, string> = {
    blue: 'bg-white border-blue-100 text-blue-600 shadow-blue-500/5',
    emerald: 'bg-white border-emerald-100 text-emerald-600 shadow-emerald-500/5',
    amber: 'bg-white border-amber-100 text-amber-600 shadow-amber-500/5',
    red: 'bg-white border-red-100 text-red-600 shadow-red-500/5',
    cyan: 'bg-white border-cyan-100 text-cyan-600 shadow-cyan-500/5',
    purple: 'bg-white border-purple-100 text-purple-600 shadow-purple-500/5',
  };

  return (
    <div className={`p-6 rounded-[2rem] border transition-all hover:scale-[1.02] hover:shadow-xl ${colorMap[color]}`}>
      <div className="flex justify-between items-start mb-4">
        <div className={`p-3 rounded-2xl bg-blue-50 border border-blue-100 ${colorMap[color].split(' ')[2]}`}>
          {icon}
        </div>
        {trend && (
          <div className={`flex items-center gap-1 text-[10px] font-black uppercase tracking-widest ${trend.isPositive ? 'text-emerald-500' : 'text-red-500'}`}>
            {trend.isPositive ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
            {trend.value}
          </div>
        )}
      </div>
      <div>
        <h3 className="text-slate-400 text-[10px] font-black uppercase tracking-widest mb-1">{title}</h3>
        <p className="text-3xl font-black text-slate-900">{value}</p>
        {subtitle && <p className="text-[10px] text-slate-400 mt-2 font-medium italic">{subtitle}</p>}
      </div>
    </div>
  );
};

interface ListCardProps {
  title: string;
  items: {
    id: string;
    label: string;
    sublabel?: string;
    status?: 'active' | 'inactive' | 'pending' | 'urgent';
    date?: string;
  }[];
  icon?: React.ReactNode;
}

export const ListCard: React.FC<ListCardProps> = ({ title, items, icon }) => {
  const statusColors = {
    active: 'bg-emerald-50 text-emerald-600 border-emerald-100',
    inactive: 'bg-slate-50 text-slate-400 border-slate-100',
    pending: 'bg-amber-50 text-amber-600 border-amber-100',
    urgent: 'bg-red-50 text-red-600 border-red-100 animate-pulse',
  };

  return (
    <div className="bg-white p-8 rounded-[2.5rem] border border-blue-100 shadow-sm shadow-blue-500/5">
      <div className="flex items-center gap-3 mb-8">
        {icon && <div className="text-blue-600">{icon}</div>}
        <h3 className="text-slate-900 font-black text-sm uppercase tracking-tight">{title}</h3>
      </div>
      <div className="space-y-4">
        {items.map((item) => (
          <div key={item.id} className="flex justify-between items-center p-4 rounded-2xl bg-slate-50 border border-slate-100 hover:border-blue-200 transition-all group">
            <div className="flex flex-col">
              <span className="text-slate-900 text-xs font-bold group-hover:text-blue-600 transition-colors">{item.label}</span>
              {item.sublabel && <span className="text-[10px] text-slate-400 font-medium">{item.sublabel}</span>}
            </div>
            <div className="flex items-center gap-4">
              {item.date && (
                <div className="flex items-center gap-1.5 text-[9px] text-slate-300 font-black uppercase">
                  <Clock size={10} />
                  {item.date}
                </div>
              )}
              {item.status && (
                <span className={`px-2 py-0.5 rounded-lg text-[8px] font-black uppercase tracking-widest border ${statusColors[item.status]}`}>
                  {item.status}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export const GaugeWidget: React.FC<{ label: string; value: number; sublabel?: string }> = ({ label, value, sublabel }) => {
  return (
    <div className="bg-white p-8 rounded-[2.5rem] border border-blue-100 shadow-sm shadow-blue-500/5 flex flex-col items-center text-center">
      <div className="relative w-32 h-32 mb-6">
        <svg className="w-full h-full transform -rotate-90">
          <circle cx="64" cy="64" r="58" className="stroke-slate-50 fill-none" strokeWidth="12" />
          <circle
            cx="64"
            cy="64"
            r="58"
            className="stroke-blue-600 fill-none transition-all duration-1000"
            strokeWidth="12"
            strokeDasharray={2 * Math.PI * 58}
            strokeDashoffset={2 * Math.PI * 58 * (1 - value / 100)}
            strokeLinecap="round"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-3xl font-black text-slate-900">{value}%</span>
          <span className="text-[8px] text-blue-600 font-bold uppercase tracking-widest">Health</span>
        </div>
      </div>
      <h3 className="text-slate-900 font-black text-sm uppercase tracking-tight mb-1">{label}</h3>
      {sublabel && <p className="text-[10px] text-slate-400 font-medium">{sublabel}</p>}
    </div>
  );
};
