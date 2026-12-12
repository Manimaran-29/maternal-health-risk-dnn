import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { HeartPulse, Lock, Mail, ShieldCheck, Stethoscope, User as UserIcon } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';
import { User } from '../types';

interface LoginProps {
  onLogin: (user: User) => void;
}

export const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [role, setRole] = useState<'Patient' | 'Hospital'>('Patient');
  const [tab, setTab] = useState<'login' | 'signup'>('login');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('sarah@example.com');
  const [password, setPassword] = useState('••••••••');
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const demoUser: User = {
      id: role === 'Patient' ? 'p1' : 'h1',
      name: tab === 'signup' ? (fullName || 'New User') : (role === 'Patient' ? 'Sarah Johnson' : 'City Central Hospital'),
      email: email === 'sarah@example.com' ? 'patient@demo.com' : email,
      role: role,
      avatar: role === 'Patient' ? 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop' : undefined,
      hospitalName: 'Central Obgyn',
      emergencyContact: '+1 (555) 902-1234'
    };
    
    localStorage.setItem('mg_user', JSON.stringify(demoUser));
    onLogin(demoUser);
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-[#f3f4f6] flex items-center justify-center p-6 font-sans">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-[440px] bg-white rounded-3xl shadow-2xl p-10 relative overflow-hidden"
      >
        <div className="flex flex-col items-center mb-8">
          <div className="w-16 h-16 bg-[#eef6ff] rounded-2xl flex items-center justify-center text-[#0ea5e9] mb-6 shadow-sm border border-[#dbeafe]">
            <HeartPulse size={36} strokeWidth={1.5} />
          </div>
          <h1 className="text-3xl font-display font-bold text-[#1e293b] tracking-tight">MaternalRisk AI</h1>
          <p className="text-slate-400 mt-2 text-sm font-medium">Precision Care for Expectant Mothers</p>
        </div>

        <div className="flex bg-[#f1f5f9] p-1.5 rounded-xl mb-8">
          <button 
            onClick={() => setTab('login')}
            className={cn(
              "flex-1 py-2.5 rounded-lg text-sm font-bold transition-all",
              tab === 'login' ? "bg-white shadow-md text-[#0ea5e9]" : "text-slate-500"
            )}
          >
            Login
          </button>
          <button 
            onClick={() => setTab('signup')}
            className={cn(
              "flex-1 py-2.5 rounded-lg text-sm font-bold transition-all",
              tab === 'signup' ? "bg-white shadow-md text-[#0ea5e9]" : "text-slate-500"
            )}
          >
            Sign Up
          </button>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          {tab === 'signup' && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="space-y-2"
            >
              <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400 ml-1">Full Name</label>
              <input 
                type="text" 
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Enter your full name"
                className="w-full bg-[#333333] border-none px-6 py-4 rounded-xl text-white text-sm font-medium outline-none focus:ring-2 focus:ring-[#0ea5e9]/30 transition-all placeholder:text-slate-600"
              />
            </motion.div>
          )}

          <div className="space-y-2">
            <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400 ml-1">Email Address</label>
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-[#333333] border-none px-6 py-4 rounded-xl text-white text-sm font-medium outline-none focus:ring-2 focus:ring-[#0ea5e9]/30 transition-all"
            />
          </div>

          <div className="space-y-2">
            <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400 ml-1">Password</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-[#333333] border-none px-6 py-4 rounded-xl text-white text-sm font-medium outline-none focus:ring-2 focus:ring-[#0ea5e9]/30 transition-all"
            />
          </div>

          <div className="space-y-2 pt-2">
            <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400 ml-1">Login Mode</label>
            <div className="grid grid-cols-2 gap-4">
              <button 
                type="button"
                onClick={() => setRole('Patient')}
                className={cn(
                  "flex items-center justify-center gap-2 py-3 rounded-xl border-2 transition-all font-bold text-xs",
                  role === 'Patient' ? "border-[#0ea5e9] bg-[#f0f9ff] text-[#0ea5e9]" : "border-[#f1f5f9] text-slate-400"
                )}
              >
                <UserIcon size={16} /> Patient
              </button>
              <button 
                type="button"
                onClick={() => setRole('Hospital')}
                className={cn(
                  "flex items-center justify-center gap-2 py-3 rounded-xl border-2 transition-all font-bold text-xs",
                  role === 'Hospital' ? "border-[#0ea5e9] bg-[#f0f9ff] text-[#0ea5e9]" : "border-[#f1f5f9] text-slate-400"
                )}
              >
                <HeartPulse size={16} /> Admin
              </button>
            </div>
          </div>

          <button 
            type="submit"
            className="w-full bg-[#0086c9] hover:bg-[#0076b1] text-white font-bold py-5 rounded-xl shadow-lg shadow-[#0086c9]/20 transition-all active:scale-[0.98] uppercase text-sm tracking-widest mt-4"
          >
            Access Platform
          </button>
        </form>
      </motion.div>
    </div>
  );
};
