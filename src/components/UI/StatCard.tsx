import React from 'react';
import { LucideIcon } from 'lucide-react';
import { cn } from '../../lib/utils';
import { motion } from 'motion/react';

interface StatCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  subValue?: string;
  trend?: 'up' | 'down';
  color?: 'teal' | 'blue' | 'red' | 'amber';
  className?: string;
}

export const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  icon: Icon,
  subValue,
  color = 'teal',
  className
}) => {
  const iconColors = {
    teal: "text-medical-primary bg-medical-light",
    blue: "text-blue-600 bg-blue-50",
    red: "text-rose-600 bg-rose-50",
    amber: "text-amber-600 bg-amber-50"
  };

  return (
    <motion.div
      whileHover={{ y: -2 }}
      className={cn(
        "bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm flex flex-col justify-between h-full transition-all hover:shadow-md", 
        className
      )}
    >
      <div className="flex items-start justify-between mb-4">
        <div className={cn("p-3 rounded-2xl", iconColors[color])}>
          <Icon size={24} strokeWidth={2} />
        </div>
      </div>
      
      <div>
        <div className="text-[11px] font-bold uppercase tracking-widest text-slate-400 mb-1">
          {title}
        </div>
        <div className="flex items-baseline gap-2">
          <h3 className="text-3xl font-bold text-slate-900 tracking-tight">{value}</h3>
        </div>
        {subValue && (
          <div className="mt-2 text-[10px] font-bold flex items-center gap-1 text-slate-400 uppercase tracking-wider">
             {subValue}
          </div>
        )}
      </div>
    </motion.div>
  );
};
