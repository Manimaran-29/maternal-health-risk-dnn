import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  FileText, 
  Download, 
  Filter, 
  Search, 
  Calendar,
  Share2,
  Trash2,
  Printer,
  ChevronRight
} from 'lucide-react';
import { VitalRecord, User } from '../types';
import { RiskBadge } from '../components/UI/RiskBadge';
import { VitalsChart } from '../components/Home/VitalsChart';
import { cn } from '../lib/utils';

export const Reports: React.FC = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);
  const [vitals, setVitals] = useState<VitalRecord[]>([]);

  useEffect(() => {
    const savedUser = localStorage.getItem('mg_user');
    if (!savedUser) {
      navigate('/login');
      return;
    }
    setUser(JSON.parse(savedUser));
    
    // Load vitals
    const savedVitals = JSON.parse(localStorage.getItem('mg_vitals') || '[]');
    setVitals(savedVitals);
  }, [navigate]);

  if (!user) return null;

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-display font-bold text-slate-900 tracking-tight uppercase">Health Reports</h1>
          <p className="text-slate-500 mt-1 uppercase text-[10px] font-bold tracking-widest">Matrilineal Digital Archive</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="p-2.5 bg-white border border-slate-200 rounded-lg text-slate-400 hover:text-teal-600 hover:bg-slate-50 transition-all shadow-sm">
            <Download size={18} />
          </button>
          <button className="p-2.5 bg-white border border-slate-200 rounded-lg text-slate-400 hover:text-teal-600 hover:bg-slate-50 transition-all shadow-sm">
            <Printer size={18} />
          </button>
        </div>
      </div>

      {/* Aggregate Stats Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-teal-600 rounded-xl p-8 text-white shadow-md border border-teal-500">
           <p className="text-teal-50/70 text-[10px] font-bold uppercase tracking-widest mb-4">Total Checkups</p>
           <h2 className="text-5xl font-display font-bold mb-2 tracking-tighter">{vitals.length}</h2>
           <p className="text-teal-50/50 text-[10px] font-bold uppercase tracking-tighter">Established Dec 2025</p>
        </div>
        <div className="bg-white md:col-span-2 rounded-xl p-8 border border-slate-200 shadow-sm relative overflow-hidden">
           <div className="absolute top-0 right-0 p-4 opacity-5">
             <Calendar size={64} className="text-slate-900" />
           </div>
           <h3 className="font-bold text-slate-900 sm:mb-8 mb-4 flex items-center gap-2 uppercase text-xs tracking-widest">
             <Calendar size={14} className="text-teal-600" />
             Monthly Record Volume
           </h3>
           <div className="flex items-end gap-3 h-24 max-w-md">
             {[35, 45, 30, 55, 65, 40, 50].map((h, i) => (
                <div key={i} className="flex-1 bg-teal-50 rounded-full relative group transition-all hover:bg-teal-600 cursor-pointer border border-teal-100/50" style={{ height: `${h}%` }}>
                   <div className="absolute top-[-25px] left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[8px] font-bold px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                     {h} Records
                   </div>
                </div>
             ))}
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/30">
              <h3 className="font-bold text-slate-900 uppercase text-xs tracking-widest">Checkup History</h3>
              <div className="flex items-center gap-4">
                 <button className="text-slate-400 hover:text-teal-600 transition-colors"><Filter size={16} /></button>
                 <button className="text-slate-400 hover:text-teal-600 transition-colors"><Search size={16} /></button>
              </div>
            </div>
            
            <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-slate-50 text-slate-500 text-[10px] font-bold uppercase tracking-widest">
                    <tr>
                      <th className="px-6 py-4">Date & Protocol</th>
                      <th className="px-6 py-4">Risk Status</th>
                      <th className="px-6 py-4 text-center">BP</th>
                      <th className="px-6 py-4 text-center">SpO2</th>
                      <th className="px-6 py-4">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {vitals.slice().reverse().map((record) => (
                      <tr key={record.id} className="hover:bg-slate-50/50 transition-colors">
                        <td className="px-6 py-4">
                          <p className="text-sm font-bold text-slate-900 tracking-tight">{new Date(record.timestamp).toLocaleDateString()}</p>
                          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">{new Date(record.timestamp).toLocaleTimeString()}</p>
                        </td>
                        <td className="px-6 py-4">
                          <RiskBadge level={record.riskLevel} />
                        </td>
                        <td className="px-6 py-4 text-center text-sm font-semibold text-slate-700">
                          {record.systolicBP}/{record.diastolicBP}
                        </td>
                        <td className="px-6 py-4 text-center text-sm font-semibold text-slate-700">
                          {record.spO2}%
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3 text-slate-300">
                             <button className="hover:text-teal-600 transition-colors"><Download size={14} /></button>
                             <button className="hover:text-blue-500 transition-colors"><Share2 size={14} /></button>
                             <button className="hover:text-red-500 transition-colors"><Trash2 size={14} /></button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
            </div>
          </div>
        </div>

        <div className="space-y-6">
           <div className="bg-white rounded-xl p-8 border border-slate-200 shadow-sm relative">
             <h3 className="font-bold text-slate-900 mb-6 uppercase text-xs tracking-widest font-display border-b border-slate-50 pb-4">Vitals Trendline</h3>
             <VitalsChart data={vitals} />
             <div className="mt-8 space-y-4">
                <div className="flex items-center gap-3">
                   <div className="w-1 h-6 bg-teal-500 rounded-full"></div>
                   <div>
                     <p className="text-[9px] uppercase font-bold text-slate-400 tracking-widest leading-none">Primary Metric</p>
                     <p className="text-sm font-bold text-slate-700 tracking-tight">Systolic Pressure</p>
                   </div>
                </div>
                <div className="flex items-center gap-3">
                   <div className="w-1 h-6 bg-blue-500 rounded-full"></div>
                   <div>
                     <p className="text-[9px] uppercase font-bold text-slate-400 tracking-widest leading-none">Secondary Metric</p>
                     <p className="text-sm font-bold text-slate-700 tracking-tight">Glucose Analysis</p>
                   </div>
                </div>
             </div>
           </div>

           <div className="bg-slate-900 rounded-xl p-6 text-white text-center shadow-lg relative overflow-hidden">
              <Download className="absolute top-[-10px] left-[-10px] text-white/5" size={80} />
              <h4 className="font-bold mb-2 uppercase text-xs tracking-widest">Digital Archive</h4>
              <p className="text-slate-400 text-[10px] mb-6 font-medium leading-relaxed">Export your validated health trajectory as an optimized medical PDF for hospital admission.</p>
              <button className="w-full py-3 bg-teal-600 text-white font-bold rounded-lg flex items-center justify-center gap-2 hover:bg-teal-700 transition-all uppercase text-[10px] tracking-widest shadow-md">
                Download PDF <Download size={14} />
              </button>
           </div>
        </div>
      </div>
    </div>
  );
};
