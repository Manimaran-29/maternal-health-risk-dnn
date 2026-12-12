import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  Cpu, 
  Save, 
  AlertTriangle, 
  CheckCircle2, 
  Info,
  CalendarDays,
  AlertCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { predictMaternalRisk } from '../data/mockData';
import { VitalRecord } from '../types';
import { cn } from '../lib/utils';

export const NewCheckup: React.FC = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    age: 28,
    systolicBP: 120,
    diastolicBP: 80,
    heartRate: 72,
    glucoseLevel: 110,
    bodyTemp: 37,
    spO2: 98,
  });
  const [isSyncing, setIsSyncing] = useState(false);
  const [result, setResult] = useState<VitalRecord | null>(null);
  const [showNotification, setShowNotification] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: Number(e.target.value) });
  };

  const simulateSync = () => {
    setIsSyncing(true);
    // Mimic IoT retrieval
    setTimeout(() => {
      setFormData({
        ...formData,
        heartRate: 70 + Math.floor(Math.random() * 20),
        spO2: 95 + Math.floor(Math.random() * 5),
        bodyTemp: 36.5 + (Math.random() * 1.5)
      });
      setIsSyncing(false);
    }, 1500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const risk = predictMaternalRisk(formData);
    const newRecord: VitalRecord = {
      id: Math.random().toString(36).substr(2, 9),
      patientId: 'p1',
      timestamp: new Date().toISOString(),
      ...formData,
      riskLevel: risk,
    };

    // Save to local storage
    const existing = JSON.parse(localStorage.getItem('mg_vitals') || '[]');
    const updated = [...existing, newRecord];
    localStorage.setItem('mg_vitals', JSON.stringify(updated));
    
    setResult(newRecord);

    if (risk === 'High Risk') {
      // Create emergency appointment
      const apmts = JSON.parse(localStorage.getItem('mg_appointments') || '[]');
      const newApmt = {
        id: 'apt-' + Date.now(),
        patientId: 'p1',
        patientName: 'Sarah Johnson',
        doctorName: 'Dr. Emily Watson (Obstetrics)',
        date: new Date(Date.now() + 86400000).toISOString().split('T')[0],
        time: '09:00 AM',
        status: 'Pending',
        type: 'Emergency'
      };
      localStorage.setItem('mg_appointments', JSON.stringify([...apmts, newApmt]));
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in slide-in-from-bottom-4 duration-500 pb-10">
      <div className="flex items-center justify-between">
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-slate-500 hover:text-teal-600 font-bold text-sm uppercase tracking-wider">
          <ArrowLeft size={16} /> Back
        </button>
        <div className="bg-teal-50 px-4 py-2 rounded-lg text-teal-700 font-bold text-[10px] uppercase tracking-widest flex items-center gap-2 border border-teal-100">
          <Cpu size={14} /> MaternalCare System v2.4 Active
        </div>
      </div>

      {!result ? (
        <form onSubmit={handleSubmit} className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-8 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h1 className="text-2xl font-display font-bold text-slate-900 tracking-tight uppercase">New Maternal Checkup</h1>
              <p className="text-slate-500 mt-1 text-sm">Enter health parameters or sync with IoT device.</p>
            </div>
            <button 
              type="button"
              onClick={simulateSync}
              disabled={isSyncing}
              className={cn(
                "flex items-center gap-3 px-6 py-3.5 rounded-lg border transition-all font-bold uppercase text-[10px] tracking-widest",
                isSyncing 
                  ? "bg-slate-50 text-slate-400 border-slate-100 animate-pulse" 
                  : "bg-teal-50 text-teal-700 border-teal-200 hover:bg-teal-100 shadow-sm"
              )}
            >
              <Cpu size={18} className={isSyncing ? "animate-spin" : ""} />
              {isSyncing ? "Syncing IoT Device..." : "Sync from wearable"}
            </button>
          </div>

          <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-6">
               <h3 className="text-[10px] font-bold uppercase tracking-widest text-slate-400 flex items-center gap-2 border-b border-slate-50 pb-2">
                 <Info size={12} /> Basic Vitals
               </h3>
               <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Age</label>
                    <input type="number" name="age" value={formData.age} onChange={handleInputChange} className="w-full bg-slate-50 border border-slate-100 rounded-lg p-3 font-semibold text-slate-900 focus:ring-2 focus:ring-teal-500/10 focus:border-teal-500/50 transition-all outline-none" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Heart Rate (bpm)</label>
                    <input type="number" name="heartRate" value={formData.heartRate} onChange={handleInputChange} className="w-full bg-slate-50 border border-slate-100 rounded-lg p-3 font-semibold text-slate-900 focus:ring-2 focus:ring-teal-500/10 focus:border-teal-500/50 transition-all outline-none" />
                  </div>
               </div>
               <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">BP Systolic</label>
                    <input type="number" name="systolicBP" value={formData.systolicBP} onChange={handleInputChange} className="w-full bg-slate-50 border border-slate-100 rounded-lg p-3 font-semibold text-slate-900 focus:ring-2 focus:ring-teal-500/10 focus:border-teal-500/50 transition-all outline-none" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">BP Diastolic</label>
                    <input type="number" name="diastolicBP" value={formData.diastolicBP} onChange={handleInputChange} className="w-full bg-slate-50 border border-slate-100 rounded-lg p-3 font-semibold text-slate-900 focus:ring-2 focus:ring-teal-500/10 focus:border-teal-500/50 transition-all outline-none" />
                  </div>
               </div>
            </div>

            <div className="space-y-6">
              <h3 className="text-[10px] font-bold uppercase tracking-widest text-slate-400 flex items-center gap-2 border-b border-slate-50 pb-2">
                 <Cpu size={12} /> Bio-Metrics
               </h3>
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Glucose Level (mg/dL)</label>
                <input type="number" name="glucoseLevel" value={formData.glucoseLevel} onChange={handleInputChange} className="w-full bg-slate-50 border border-slate-100 rounded-lg p-3 font-semibold text-slate-900 focus:ring-2 focus:ring-teal-500/10 focus:border-teal-500/50 transition-all outline-none" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                 <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Temp (°C)</label>
                    <input type="number" step="0.1" name="bodyTemp" value={formData.bodyTemp} onChange={handleInputChange} className="w-full bg-slate-50 border border-slate-100 rounded-lg p-3 font-semibold text-slate-900 focus:ring-2 focus:ring-teal-500/10 focus:border-teal-500/50 transition-all outline-none" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">SpO2 (%)</label>
                    <input type="number" name="spO2" value={formData.spO2} onChange={handleInputChange} className="w-full bg-slate-50 border border-slate-100 rounded-lg p-3 font-semibold text-slate-900 focus:ring-2 focus:ring-teal-500/10 focus:border-teal-500/50 transition-all outline-none" />
                  </div>
              </div>
            </div>
          </div>

          <div className="p-8 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
            <p className="text-[11px] text-slate-400 max-w-xs font-medium italic">Vitals are analyzed against clinical thresholds for pregnancy using proprietary AI models.</p>
            <button 
              type="submit"
              className="bg-teal-600 hover:bg-teal-700 text-white px-10 py-3.5 rounded-lg flex items-center gap-2 font-bold shadow-md transition-all active:scale-[0.98] uppercase text-[10px] tracking-widest"
            >
              <Save size={18} />
              Run AI Prediction
            </button>
          </div>
        </form>
      ) : (
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-xl border border-slate-200 shadow-xl p-10 text-center space-y-8"
        >
          <div className={cn(
             "w-20 h-20 rounded-full mx-auto flex items-center justify-center mb-4 transition-colors",
             result.riskLevel === 'Low Risk' ? "bg-emerald-50 text-emerald-600 border border-emerald-100" : "bg-red-50 text-red-600 border border-red-100"
          )}>
            {result.riskLevel === 'Low Risk' ? <CheckCircle2 size={40} /> : <AlertTriangle size={40} />}
          </div>
          
          <div>
            <h2 className="text-2xl font-display font-bold text-slate-900 tracking-tight uppercase">Health Prediction Result</h2>
            <div className="mt-4 inline-block">
              <span className={cn(
                "px-8 py-2 rounded-lg text-sm font-bold uppercase tracking-widest border",
                result.riskLevel === 'Low Risk' 
                  ? "bg-emerald-50 text-emerald-700 border-emerald-200" 
                  : "bg-red-50 text-red-700 border-red-200"
              )}>
                {result.riskLevel === 'Low Risk' ? 'Normal / Low Risk' : 'High Risk Alert'}
              </span>
            </div>
          </div>

          <div className="max-w-md mx-auto p-6 bg-slate-50 rounded-lg space-y-3 border border-slate-100">
             <div className="flex justify-between text-[10px] py-2 border-b border-slate-100 uppercase tracking-wider font-bold">
               <span className="text-slate-500">Analysis Date</span>
               <span className="text-slate-900">{new Date(result.timestamp).toLocaleString()}</span>
             </div>
             <div className="flex justify-between text-[10px] py-2 uppercase tracking-wider font-bold">
               <span className="text-slate-500">Diagnostic Status</span>
               <span className={cn(result.riskLevel === 'Low Risk' ? "text-emerald-600" : "text-red-600")}>
                 {result.riskLevel === 'Low Risk' ? 'Optimal Range' : 'Critical Range Detected'}
               </span>
             </div>
          </div>

          <AnimatePresence>
            {result.riskLevel === 'High Risk' && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-slate-900 p-8 rounded-xl text-white text-left relative overflow-hidden"
              >
                <AlertTriangle className="absolute right-[-20px] bottom-[-20px] text-white/5" size={120} />
                <h4 className="flex items-center gap-2 font-bold text-lg mb-2 uppercase tracking-tight">
                  <AlertCircle size={24} className="text-red-500" /> 
                  Hospital Notified Instantly
                </h4>
                <p className="text-slate-300 text-sm mb-6 font-medium">Critical vitals detected. An emergency alert has been broadcast to City Central Hospital. A medical team has been alerted for remote triage.</p>
                <div className="flex items-center gap-3 p-4 bg-white/5 rounded-lg border border-white/10">
                  <CalendarDays size={20} className="text-teal-400" />
                  <div>
                    <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Appointment Auto-Booked</p>
                    <p className="text-sm font-bold">Priority Triage Consultation</p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="flex flex-col sm:flex-row gap-4 pt-4">
             <button 
              onClick={() => navigate('/dashboard')}
              className="flex-1 py-3.5 bg-slate-100 text-slate-600 font-bold rounded-lg hover:bg-slate-200 transition-all uppercase text-[10px] tracking-widest"
             >
               Return to Home
             </button>
             <button 
              onClick={() => setResult(null)}
              className="flex-1 py-3.5 bg-teal-600 text-white font-bold rounded-lg shadow-md hover:bg-teal-700 transition-all uppercase text-[10px] tracking-widest"
             >
               New AI Scan
             </button>
          </div>
        </motion.div>
      )}
    </div>
  );
};
