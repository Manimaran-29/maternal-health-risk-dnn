import React from 'react';
import { cn } from '../../lib/utils';

interface RiskBadgeProps {
  level: 'Low Risk' | 'High Risk';
  className?: string;
}

export const RiskBadge: React.FC<RiskBadgeProps> = ({ level, className }) => {
  return (
    <span
      className={cn(
        "px-4 py-1.5 rounded-xl text-[10px] font-bold uppercase tracking-widest inline-flex items-center gap-1.5 shadow-sm",
        level === 'Low Risk' 
          ? "bg-[#f0fdf4] text-[#16a34a] border border-[#dcfce7]" 
          : "bg-medical-light text-medical-primary border border-medical-primary/10",
        className
      )}
    >
      <span className={cn("w-1.5 h-1.5 rounded-full animate-pulse", level === 'Low Risk' ? "bg-[#16a34a]" : "bg-medical-primary")}></span>
      {level === 'High Risk' ? 'High Risk' : level}
    </span>
  );
};
