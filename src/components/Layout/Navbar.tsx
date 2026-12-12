import React from 'react';
import { useLocation } from 'react-router-dom';
import { Bell, Search, Settings, User as UserIcon } from 'lucide-react';
import { User as UserType } from '../../types';

interface NavbarProps {
  user: UserType | null;
}

export const Navbar: React.FC<NavbarProps> = ({ user }) => {
  const location = useLocation();
  const getPageTitle = () => {
    const path = location.pathname;
    if (path === '/dashboard') return 'Dashboard';
    if (path === '/checkup') return 'New Record';
    if (path === '/appointments') return 'Schedule Visit';
    if (path === '/assistant') return 'Ai Assistant';
    if (path === '/profile') return 'Profile';
    return 'Dashboard';
  };

  return (
    <header className="h-16 bg-white border-b border-slate-100 sticky top-0 z-10 px-8 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <h1 className="text-sm font-bold text-slate-800 tracking-tight uppercase">{getPageTitle()}</h1>
      </div>

      <div className="flex items-center gap-6">
        <div className="flex items-center gap-4">
          <button className="text-slate-400 hover:text-medical-primary transition-colors">
            <Settings size={18} />
          </button>
          <div className="h-4 w-[1px] bg-slate-200"></div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Hospital Node:</span>
            <span className="text-[10px] font-bold text-medical-primary uppercase tracking-widest">Central Obgyn</span>
          </div>
        </div>
      </div>
    </header>
  );
};
