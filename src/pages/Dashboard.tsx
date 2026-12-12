import React, { useState, useEffect } from 'react';
import { 
  Activity, 
  Heart, 
  Thermometer, 
  Wind, 
  Plus, 
  Calendar, 
  ArrowRight,
  Droplets,
  AlertCircle,
  CheckCircle2,
  Clock,
  ExternalLink,
  ChevronRight,
  TrendingUp,
  Users,
  Sparkles,
  HeartPulse,
  BrainCircuit,
  MessageSquare
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { StatCard } from '../components/UI/StatCard';
import { RiskBadge } from '../components/UI/RiskBadge';
import { VitalsChart } from '../components/Home/VitalsChart';
import { User, VitalRecord, Appointment } from '../types';
import { INITIAL_VITALS } from '../data/mockData';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

export const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);
  const [vitals, setVitals] = useState<VitalRecord[]>([]);
  const [appointments, setAppointments] = useState<Appointment[]>([]);

  useEffect(() => {
    const savedUser = localStorage.getItem('mg_user');
    if (!savedUser) {
      navigate('/login');
      return;
    }
    const u = JSON.parse(savedUser);
    setUser(u);

    // Initialize data from localStorage or mock
    const savedVitals = localStorage.getItem('mg_vitals');
    if (savedVitals) {
      setVitals(JSON.parse(savedVitals));
    } else {
      setVitals(INITIAL_VITALS);
      localStorage.setItem('mg_vitals', JSON.stringify(INITIAL_VITALS));
    }

    const savedAppointments = localStorage.getItem('mg_appointments') || '[]';
    setAppointments(JSON.parse(savedAppointments));
  }, [navigate]);

  if (!user) return null;

  const isPatient = user.role === 'Patient';
  const latestVital = vitals[vitals.length - 1];

  // --- PATIENT VIEW ---
  const PatientDashboard = () => (
    <div className="space-y-10 animate-in fade-in duration-700">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-4xl font-display font-bold text-slate-900 tracking-tight">Bonjour, {user.name}</h1>
          <p className="text-slate-400 mt-2 flex items-center gap-2 font-medium">
            <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
            Patient Monitoring Mode • Week {Math.floor(Math.random() * 12) + 20} of Pregnancy
          </p>
        </div>
        <button 
          onClick={() => navigate('/checkup')}
          className="bg-medical-primary hover:bg-medical-secondary text-white px-8 py-3.5 rounded-2xl flex items-center gap-3 font-bold transition-all text-sm shadow-xl shadow-medical-primary/20 hover:scale-[1.02] active:scale-[0.98]"
        >
          <Plus size={20} />
          Log New Vitals
        </button>
      </div>

      <div className="grid grid-cols-12 grid-rows-2 gap-6 h-auto lg:h-[700px]">
        {/* Heart Rate - Large Card */}
        <div className="col-span-12 lg:col-span-12 xl:col-span-8 bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-sm flex flex-col relative overflow-hidden group">
          <div className="flex items-center justify-between mb-10 relative z-10">
            <div>
              <h3 className="text-3xl font-bold text-slate-900 tracking-tighter flex items-center gap-3">
                {latestVital?.heartRate} <span className="text-lg text-slate-400 font-medium tracking-normal">BPM</span>
              </h3>
              <div className="mt-2 flex items-center gap-2">
                <div className="px-3 py-1 bg-emerald-50 text-emerald-600 rounded-lg text-[10px] font-bold uppercase tracking-widest">Good Pulse</div>
                <div className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Measured 12m ago</div>
              </div>
            </div>
            <div className="p-4 bg-medical-light text-medical-primary rounded-2xl shadow-sm">
              <HeartPulse size={28} />
            </div>
          </div>
          
          <div className="flex-1 w-full relative z-10">
            <VitalsChart data={vitals} />
          </div>

          <div className="absolute top-0 right-0 p-12 opacity-[0.03] group-hover:opacity-[0.05] transition-opacity pointer-events-none">
            <Heart size={300} fill="currentColor" />
          </div>
        </div>

        {/* Small Data Cards Area */}
        <div className="col-span-12 lg:col-span-6 xl:col-span-4 flex flex-col gap-6">
          <StatCard 
            title="Blood Pressure" 
            value={`${latestVital?.systolicBP}/${latestVital?.diastolicBP}`}
            subValue="Above Average"
            icon={Activity} 
            color="red"
            className="rounded-[2rem]"
          />
          <div className="bg-[#111] p-8 rounded-[2.5rem] text-white flex flex-col justify-between relative overflow-hidden group">
            <div className="relative z-10">
              <div className="text-[11px] font-bold uppercase tracking-widest text-slate-500 mb-2">System Status</div>
              <div className="text-2xl font-bold mb-4 tracking-tight">Active High Risk</div>
              <RiskBadge level={latestVital?.riskLevel || 'Low Risk'} className="bg-white/10 text-white border-white/20" />
            </div>
            <div className="mt-8 relative z-10 flex items-center gap-2 p-3 bg-white/5 rounded-xl border border-white/10">
              <AlertCircle size={16} className="text-medical-primary" />
              <p className="text-[10px] font-medium text-slate-400">Monitoring IoT Cloud Nodes...</p>
            </div>
            <div className="absolute top-[-20%] right-[-10%] w-40 h-40 bg-medical-primary/20 rounded-full blur-[80px]" />
          </div>
        </div>

        {/* AI Clinical Assessment */}
        <div className="col-span-12 lg:col-span-8 xl:col-span-8 bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-sm flex flex-col">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 bg-[#eef6ff] rounded-2xl flex items-center justify-center text-[#0ea5e9] shadow-sm border border-[#dbeafe]">
              <Sparkles size={24} fill="currentColor" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-lg tracking-tight">Ai Clinical Assessment</h3>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Medical Insight Generator</p>
            </div>
          </div>
          
          <div className="flex-1 space-y-6">
            <div className="bg-slate-50 border border-slate-100 p-6 rounded-3xl">
              <div className="flex items-start gap-4">
                <div className="shrink-0 w-8 h-8 rounded-full bg-white border border-slate-200 flex items-center justify-center shadow-sm">
                   <BrainCircuit size={16} className="text-[#0ea5e9]" />
                </div>
                <div className="space-y-4">
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Based on your recent vitals log (BP {latestVital?.systolicBP}/{latestVital?.diastolicBP} and Heart Rate {latestVital?.heartRate} BPM), the system has detected elevated metrics. This suggests moderate physiological strain typical of the late second trimester, but requires close observation.
                  </p>
                  <ul className="grid grid-cols-2 gap-4">
                    <li className="flex items-center gap-2 text-xs font-bold text-slate-500">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#0ea5e9]"></div>
                      Hydration Check
                    </li>
                    <li className="flex items-center gap-2 text-xs font-bold text-slate-500">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#0ea5e9]"></div>
                      Sodium Reduction
                    </li>
                    <li className="flex items-center gap-2 text-xs font-bold text-slate-500">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#0ea5e9]"></div>
                      Left-Side Resting
                    </li>
                    <li className="flex items-center gap-2 text-xs font-bold text-slate-500">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#0ea5e9]"></div>
                      SpO2 Stability
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            
            <div className="flex items-center justify-between p-4 bg-medical-light rounded-2xl border border-medical-primary/10">
              <div className="flex items-center gap-3">
                 <AlertCircle className="text-medical-primary" size={20} />
                 <span className="text-xs font-bold text-medical-primary uppercase tracking-wider">Clinical Guidance Required</span>
              </div>
              <button 
                onClick={() => navigate('/assistant')}
                className="text-xs font-bold text-[#0ea5e9] hover:underline flex items-center gap-1 uppercase tracking-widest"
              >
                Talk to AI Assistant <ChevronRight size={14} />
              </button>
            </div>
          </div>
        </div>

        {/* Appointments List */}
        <div className="col-span-12 lg:col-span-6 xl:col-span-4 bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-sm flex flex-col">
          <div className="flex items-center justify-between mb-8">
            <h3 className="font-bold text-slate-900 text-lg tracking-tight">My Appointments</h3>
            <button onClick={() => navigate('/appointments')} className="text-slate-400 hover:text-medical-primary transition-colors">
              <ArrowRight size={20} />
            </button>
          </div>
          <div className="space-y-4 flex-1">
            {appointments.length > 0 ? (
              appointments.slice(0, 3).map(apt => (
                <div key={apt.id} className="p-4 rounded-2xl bg-slate-50 border border-slate-100 flex items-center gap-4 transition-all hover:border-[#0ea5e9]/30">
                  <div className="w-12 h-12 bg-white border border-slate-200 rounded-xl flex flex-col items-center justify-center text-[#0ea5e9] shrink-0 shadow-sm font-display font-black leading-tight">
                    <span className="text-[10px] uppercase font-display font-bold">{new Date(apt.date).toLocaleDateString([], { month: 'short' })}</span>
                    <span className="text-lg">{new Date(apt.date).getDate()}</span>
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-bold text-slate-800 text-sm truncate">{apt.type}</h4>
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-0.5">{apt.doctorName}</p>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-10">
                <Calendar className="mx-auto text-slate-200 mb-2" size={42} />
                <p className="text-[10px] uppercase font-bold text-slate-400">No scheduled visits</p>
              </div>
            )}
          </div>
          <button className="w-full mt-8 py-4 bg-slate-900 text-white text-xs font-bold rounded-2xl hover:bg-black transition-all uppercase tracking-widest shadow-xl shadow-slate-900/10">
            Schedule a Visit
          </button>
        </div>
      </div>
    </div>
  );

  // --- HOSPITAL VIEW ---
  const HospitalDashboard = () => {
    const highRiskVitals = vitals.filter(v => v.riskLevel === 'High Risk');
    const todayCheckups = vitals.filter(v => {
      const today = new Date().toDateString();
      return new Date(v.timestamp).toDateString() === today;
    });

    return (
      <div className="space-y-8 animate-in fade-in duration-500">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-display font-bold text-slate-900 tracking-tight">Hospital Command</h1>
            <p className="text-slate-400 mt-1 uppercase text-[10px] font-bold tracking-widest">Maternal Surveillance Center</p>
          </div>
          <div className="flex items-center gap-3">
             <div className="bg-red-50 text-red-700 px-4 py-2 rounded-lg border border-red-100 flex items-center gap-2 text-xs font-bold">
               <AlertCircle size={16} />
               {highRiskVitals.length} Active High-Risk Alerts
             </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard title="Active Patients" value="1,284" icon={Users} color="blue" subValue="12% from last month" />
          <StatCard title="High Risk (AI)" value={highRiskVitals.length} icon={AlertCircle} color="red" subValue="Requires immediate review" />
          <StatCard title="IoT Syncing" value="856" icon={Activity} color="teal" subValue="Live connectivity: 98.4%" />
          <StatCard title="Pending Appts" value={appointments.filter(a => a.status === 'Pending').length} icon={Clock} color="amber" subValue="High priority: 5" />
        </div>

        <div className="grid grid-cols-12 gap-6">
           {/* Hospital Risk Alert Section */}
           <div className="col-span-12 lg:col-span-8 bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden h-fit">
              <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                <h3 className="font-bold text-slate-800">Live Patient Risk Monitoring</h3>
                <button className="text-teal-600 text-[10px] font-bold uppercase tracking-widest hover:underline">View All Files</button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left">
                  <thead className="bg-slate-50 text-slate-500 text-[11px] font-bold uppercase tracking-wider">
                    <tr className="border-b border-slate-200">
                      <th className="px-6 py-4">Patient</th>
                      <th className="px-6 py-4">Last Vitals (IoT)</th>
                      <th className="px-6 py-4 text-center">AI Status</th>
                      <th className="px-6 py-4">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {vitals.slice().reverse().map((record) => (
                      <tr key={record.id} className={cn("hover:bg-slate-50/80 transition-colors", record.riskLevel === 'High Risk' && "bg-red-50/30")}>
                        <td className="px-6 py-4">
                          <div className="font-bold text-slate-900">Sarah Johnson</div>
                          <div className="text-[10px] text-slate-400 font-medium">ID: 442-990-21</div>
                        </td>
                        <td className="px-6 py-4">
                           <div className="flex items-center gap-3 font-medium text-slate-600">
                             <span className="flex items-center gap-1">
                               <span className={cn("w-1.5 h-1.5 rounded-full", record.systolicBP > 140 ? "bg-red-400" : "bg-emerald-400")}></span>
                               {record.systolicBP}/{record.diastolicBP} BP
                             </span>
                             <span className="flex items-center gap-1">
                               <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                               {record.spO2}% SpO2
                             </span>
                           </div>
                        </td>
                        <td className="px-6 py-4 text-center">
                          <RiskBadge level={record.riskLevel} />
                        </td>
                        <td className="px-6 py-4">
                          <button className="px-3 py-1 border border-teal-600 text-teal-600 text-[10px] font-bold rounded-md hover:bg-teal-600 hover:text-white transition-all">Request Visit</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
           </div>

           {/* Emergency Alerts Widget */}
           <div className="col-span-12 lg:col-span-4 flex flex-col gap-6">
              <div className="bg-teal-700 rounded-xl p-6 text-white shadow-lg relative overflow-hidden">
                 <div className="absolute -right-4 -top-4 w-24 h-24 bg-white/10 rounded-full blur-xl"></div>
                 <h3 className="text-lg font-bold mb-1">Emergency Hotline</h3>
                 <p className="text-teal-100 text-[10px] mb-4 leading-relaxed">Direct line for High-Risk patients in emergency situations.</p>
                 <div className="text-xl font-mono tracking-widest font-bold">+1 (800) OB-ALERT</div>
              </div>

              <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
                <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                  <AlertCircle size={16} className="text-red-500" />
                  Urgent Notifications
                </h3>
                <div className="space-y-4">
                    {highRiskVitals.length > 0 ? (
                      highRiskVitals.slice(0, 2).map((v, i) => (
                        <div key={i} className="flex gap-3 items-start pb-4 border-b border-slate-100 last:border-0 last:pb-0">
                           <div className="w-8 h-8 rounded-full bg-red-50 flex items-center justify-center text-red-600 shrink-0 font-bold text-xs uppercase">!</div>
                           <div>
                              <div className="text-xs font-bold text-slate-900">Abnormal Reading Detected</div>
                              <div className="text-[10px] text-slate-500 mt-1 leading-relaxed">Sarah Johnson (ID: 442-99) - High BP & Heart Rate detected.</div>
                              <button className="mt-2 text-[10px] font-bold text-teal-600 uppercase tracking-wide hover:underline">Dispatch Alert</button>
                           </div>
                        </div>
                      ))
                    ) : (
                      <div className="text-center py-6">
                        <CheckCircle2 className="mx-auto text-teal-400 mb-2 opacity-30" size={32} />
                        <p className="text-[10px] uppercase font-bold text-slate-400">All metrics stable</p>
                      </div>
                    )}
                </div>
              </div>
           </div>
        </div>
      </div>
    );
  };

  return (
    <div>
      {isPatient ? <PatientDashboard /> : <HospitalDashboard />}
    </div>
  );
};
