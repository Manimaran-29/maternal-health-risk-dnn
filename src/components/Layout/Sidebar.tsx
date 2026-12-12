import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Activity, 
  Calendar, 
  FileText, 
  User, 
  Settings, 
  LogOut,
  Stethoscope,
  HeartPulse,
  AlertTriangle,
  Users,
  Bell,
  Search,
  MessageSquare,
  Heart
} from 'lucide-react';
import { cn } from '../../lib/utils';
import { User as UserType } from '../../types';

interface SidebarProps {
  user: UserType | null;
  onLogout: (user: UserType | null) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ user, onLogout }) => {
  const isPatient = user?.role === 'Patient';
  const menuItems = isPatient 
    ? [
        { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
        { icon: Stethoscope, label: 'New Checkup', path: '/checkup' },
        { icon: Calendar, label: 'My Appointments', path: '/appointments' },
        { icon: MessageSquare, label: 'AI Assistant', path: '/assistant' },
        { icon: Bell, label: 'Notifications', path: '/notifications' },
        { icon: Settings, label: 'Profile Settings', path: '/profile' },
      ]
    : [
        { icon: LayoutDashboard, label: 'Admin Dashboard', path: '/dashboard' },
        { icon: Users, label: 'Patient Records', path: '/patients' },
        { icon: AlertTriangle, label: 'Risk Alerts', path: '/alerts' },
        { icon: Calendar, label: 'Schedule', path: '/appointments' },
        { icon: Settings, label: 'Settings', path: '/profile' },
      ];

  return (
    <aside className="w-64 bg-white h-screen sticky top-0 border-r border-slate-100 flex flex-col pt-6 z-20">
      <div className="px-6 mb-10 flex items-center gap-2">
        <div className="text-medical-primary">
          <HeartPulse size={24} fill="currentColor" fillOpacity={0.1} />
        </div>
        <span className="text-lg font-display font-bold text-slate-900 tracking-tight">MaternalRisk AI</span>
      </div>

      <nav className="flex-1 px-3 space-y-1">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => cn(
              "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 text-sm font-semibold",
              isActive 
                ? "bg-medical-primary text-white shadow-md shadow-medical-primary/20" 
                : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
            )}
          >
            {({ isActive }) => (
              <>
                <item.icon size={20} className={cn(isActive ? "text-white" : "text-slate-400")} />
                {item.label}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-50 mt-auto">
        <div className="flex items-center gap-3 p-3 rounded-2xl mb-4 bg-white">
          <div className="w-10 h-10 rounded-full bg-medical-light border border-medical-primary/20 overflow-hidden flex items-center justify-center font-bold text-medical-primary text-sm shadow-sm">
            {user?.name?.split(' ').map(n => n[0]).join('') || 'U'}
          </div>
          <div className="flex-1 overflow-hidden">
            <div className="text-sm font-bold truncate text-slate-900 leading-tight">{user?.name}</div>
            <div className="text-[10px] text-slate-400 truncate uppercase tracking-widest font-bold leading-tight">{user?.role}</div>
          </div>
        </div>
        
        <button 
          onClick={() => {
            localStorage.removeItem('mg_user');
            onLogout(null);
          }}
          className="flex items-center justify-center gap-2 px-4 py-3 w-full rounded-xl text-medical-primary bg-medical-light hover:bg-medical-primary hover:text-white transition-all font-bold text-xs uppercase tracking-widest shadow-sm"
        >
          Sign Out
        </button>
      </div>
    </aside>
  );
};
