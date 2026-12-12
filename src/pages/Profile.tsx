import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  User, 
  Mail, 
  Phone, 
  Hospital, 
  Shield, 
  Bell, 
  Clock,
  Save,
  CheckCircle2
} from 'lucide-react';
import { User as UserType } from '../types';
import { cn } from '../lib/utils';

export const Profile: React.FC = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<UserType | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [formData, setFormData] = useState<Partial<UserType>>({});

  useEffect(() => {
    const savedUser = localStorage.getItem('mg_user');
    if (!savedUser) {
      navigate('/login');
      return;
    }
    const parsedUser = JSON.parse(savedUser);
    setUser(parsedUser);
    setFormData({
      name: parsedUser.name,
      email: parsedUser.email,
      phone: parsedUser.phone || "+1 (555) 902-1234",
      hospitalName: parsedUser.hospitalName || "Central Obgyn",
      emergencyContact: parsedUser.emergencyContact || "",
      bloodType: parsedUser.bloodType || "O Positive (O+)",
      medicalNotes: parsedUser.medicalNotes || "No major allergies. First pregnancy."
    });
  }, [navigate]);

  if (!user) return null;

  const handleInputChange = (field: keyof UserType, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSave = () => {
    if (!user) return;
    setIsSaving(true);
    
    // Create updated user object
    const updatedUser: UserType = {
      ...user,
      ...formData,
      name: formData.name || user.name,
      email: formData.email || user.email,
    };

    setTimeout(() => {
      // Persist to local storage
      localStorage.setItem('mg_user', JSON.stringify(updatedUser));
      setUser(updatedUser);
      setIsSaving(false);
      setSaved(true);
      
      // Dispatch storage event so other components (like Sidebar) update immediately
      window.dispatchEvent(new Event('storage'));
      
      setTimeout(() => setSaved(false), 3000);
    }, 800);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-in fade-in duration-500 pb-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-display font-bold text-slate-900 tracking-tight uppercase">Profile Settings</h1>
          <p className="text-slate-500 mt-1 uppercase text-[10px] font-bold tracking-widest">Digital Healthcare Preferences</p>
        </div>
        <button 
          onClick={handleSave}
          disabled={isSaving}
          className="bg-medical-primary hover:bg-medical-secondary text-white px-8 py-3 rounded-lg flex items-center gap-2 font-bold transition-all shadow-md disabled:opacity-50 uppercase text-[10px] tracking-widest"
        >
          {isSaving ? "Syncing..." : saved ? "Applied" : "Apply Changes"}
          {saved && <CheckCircle2 size={16} />}
          {!isSaving && !saved && <Save size={16} />}
        </button>
      </div>

      <div className="max-w-3xl mx-auto space-y-6">
        <div className="bg-white rounded-xl p-8 border border-slate-200 shadow-sm space-y-8">

            <div className="space-y-6">
               <h3 className="text-[11px] font-bold text-slate-400 flex items-center gap-2 uppercase tracking-widest border-b border-slate-50 pb-4">
                 <User size={14} className="text-medical-primary" />
                 Account Details
               </h3>
               <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                 <div className="space-y-1.5">
                   <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider ml-1">Full Identity</label>
                   <div className="relative group">
                     <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-medical-primary transition-colors" size={16} />
                     <input 
                       type="text" 
                       value={formData.name || ''} 
                       onChange={(e) => handleInputChange('name', e.target.value)}
                       className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-100 rounded-lg text-sm font-semibold text-slate-900 focus:ring-2 focus:ring-medical-primary/10 focus:border-medical-primary/50 outline-none transition-all" 
                     />
                   </div>
                 </div>
                 <div className="space-y-1.5">
                   <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider ml-1">Archive Email</label>
                   <div className="relative group">
                     <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-medical-primary transition-colors" size={16} />
                     <input 
                       type="email" 
                       value={formData.email || ''} 
                       onChange={(e) => handleInputChange('email', e.target.value)}
                       className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-100 rounded-lg text-sm font-semibold text-slate-900 focus:ring-2 focus:ring-medical-primary/10 focus:border-medical-primary/50 outline-none transition-all" 
                     />
                   </div>
                 </div>
                 <div className="space-y-1.5">
                   <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider ml-1">Contact Terminal</label>
                   <div className="relative group">
                     <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-medical-primary transition-colors" size={16} />
                     <input 
                       type="tel" 
                       value={formData.phone || ''} 
                       onChange={(e) => handleInputChange('phone', e.target.value)}
                       className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-100 rounded-lg text-sm font-semibold text-slate-900 focus:ring-2 focus:ring-medical-primary/10 focus:border-medical-primary/50 outline-none transition-all" 
                     />
                   </div>
                 </div>
                 <div className="space-y-1.5">
                   <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider ml-1">Medical Provider</label>
                   <div className="relative group">
                     <Hospital className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-medical-primary transition-colors" size={16} />
                     <input 
                       type="text" 
                       value={formData.hospitalName || ''} 
                       onChange={(e) => handleInputChange('hospitalName', e.target.value)}
                       className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-100 rounded-lg text-sm font-semibold text-slate-900 focus:ring-2 focus:ring-medical-primary/10 focus:border-medical-primary/50 outline-none transition-all" 
                     />
                   </div>
                 </div>
               </div>
            </div>

            <div className="pt-8 border-t border-slate-50 space-y-6">
               <h3 className="text-[11px] font-bold text-slate-400 flex items-center gap-2 uppercase tracking-widest border-b border-slate-50 pb-4">
                 <Shield size={14} className="text-medical-primary" />
                 Medical Protocol
               </h3>
               <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider ml-1">Emergency Vector</label>
                    <input 
                      type="text" 
                      value={formData.emergencyContact || ''} 
                      onChange={(e) => handleInputChange('emergencyContact', e.target.value)}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-lg text-sm font-semibold text-slate-900 focus:ring-2 focus:ring-medical-primary/10 focus:border-medical-primary/50 outline-none transition-all" 
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider ml-1">Serological Group</label>
                    <select 
                      value={formData.bloodType || ''} 
                      onChange={(e) => handleInputChange('bloodType', e.target.value)}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-lg text-sm font-semibold text-slate-900 focus:ring-2 focus:ring-medical-primary/10 focus:border-medical-primary/50 outline-none transition-all"
                    >
                      <option>O Positive (O+)</option>
                      <option>A Positive (A+)</option>
                      <option>B Positive (B+)</option>
                      <option>AB Negative (AB-)</option>
                    </select>
                  </div>
                  <div className="sm:col-span-2 space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider ml-1">Medical Annotations</label>
                    <textarea 
                      rows={3} 
                      value={formData.medicalNotes || ''} 
                      onChange={(e) => handleInputChange('medicalNotes', e.target.value)}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-lg text-sm font-semibold text-slate-900 focus:ring-2 focus:ring-medical-primary/10 focus:border-medical-primary/50 outline-none resize-none transition-all" 
                      placeholder="Ex: Penicillin allergy, Last c-section 2022..." 
                    />
                  </div>
               </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
             <div className="bg-medical-light/50 p-6 rounded-xl border border-medical-primary/10 flex items-start gap-4">
                <div className="p-3 bg-white rounded-lg text-medical-primary shadow-sm"><Bell size={18} /></div>
                <div>
                   <h5 className="font-bold text-xs text-slate-900 uppercase tracking-tight">Signal Relay</h5>
                   <p className="text-[10px] text-slate-500 mt-1 font-medium leading-relaxed uppercase tracking-wider">Receive real-time alerts for diagnostic outcomes.</p>
                </div>
             </div>
             <div className="bg-blue-50/50 p-6 rounded-xl border border-blue-100/50 flex items-start gap-4">
                <div className="p-3 bg-white rounded-xl text-blue-600 shadow-sm"><Clock size={18} /></div>
                <div>
                   <h5 className="font-bold text-xs text-slate-900 uppercase tracking-tight">Sync Protocol</h5>
                   <p className="text-[10px] text-slate-500 mt-1 font-medium leading-relaxed uppercase tracking-wider">Automated IoT telemetry broadcast every hour.</p>
                </div>
             </div>
          </div>
        </div>
      </div>
    );
  };
