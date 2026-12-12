import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Calendar, 
  Clock, 
  MapPin, 
  MoreVertical,
  Plus,
  CheckCircle2,
  XCircle,
  AlertCircle
} from 'lucide-react';
import { Appointment, User } from '../types';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';

export const Appointments: React.FC = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newApt, setNewApt] = useState({
    type: 'Routine Checkup',
    date: new Date().toISOString().split('T')[0],
    time: '10:00',
    doctorName: 'Dr. Sarah Johnson'
  });

  useEffect(() => {
    const savedUser = localStorage.getItem('mg_user');
    if (!savedUser) {
      navigate('/login');
      return;
    }
    setUser(JSON.parse(savedUser));
    
    // Load appointments
    const saved = localStorage.getItem('mg_appointments') || '[]';
    setAppointments(JSON.parse(saved));
  }, [navigate]);

  const handleRequest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    const appointment: Appointment = {
      id: Math.random().toString(36).substr(2, 9),
      patientId: user.id,
      patientName: user.name,
      doctorName: newApt.doctorName,
      date: newApt.date,
      time: newApt.time,
      type: newApt.type as any,
      status: 'Pending'
    };

    const updated = [appointment, ...appointments];
    setAppointments(updated);
    localStorage.setItem('mg_appointments', JSON.stringify(updated));
    setIsModalOpen(false);
  };

  const updateStatus = (id: string, status: 'Approved' | 'Cancelled' | 'Completed') => {
    const updated = appointments.map(a => a.id === id ? { ...a, status } : a);
    setAppointments(updated);
    localStorage.setItem('mg_appointments', JSON.stringify(updated));
  };

  if (!user) return null;
  const isPatient = user.role === 'Patient';

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-display font-bold text-slate-900 tracking-tight uppercase">Appointments</h1>
          <p className="text-slate-500 mt-1 uppercase text-[10px] font-bold tracking-widest">
            {isPatient ? 'Maternal Health Schedule' : 'Hospital Appointment Queue'}
          </p>
        </div>
        {isPatient && (
          <button 
            onClick={() => setIsModalOpen(true)}
            className="bg-medical-primary hover:bg-medical-secondary text-white px-6 py-3 rounded-xl flex items-center gap-2 font-bold transition-all shadow-lg shadow-medical-primary/20 uppercase text-[10px] tracking-widest hover:scale-[1.02] active:scale-[0.98]"
          >
            <Plus size={16} />
            Request Appointment
          </button>
        )}
      </div>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-50 bg-slate-50/50 flex items-center gap-6 px-6">
          <button className="text-[10px] font-bold text-medical-primary border-b-2 border-medical-primary pb-1 uppercase tracking-widest">Upcoming</button>
          <button className="text-[10px] font-bold text-slate-400 hover:text-slate-600 transition-colors pb-1 uppercase tracking-widest">Archive</button>
        </div>

        <div className="divide-y divide-slate-100">
          {appointments.length > 0 ? (
            appointments.map((apt) => (
              <div key={apt.id} className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-6 hover:bg-slate-50/50 transition-colors">
                <div className="flex items-start gap-5">
                  <div className={cn(
                    "w-14 h-14 rounded-2xl flex flex-col items-center justify-center border transition-colors shrink-0 font-display font-black leading-tight",
                    apt.status === 'Approved' ? "bg-medical-light border-medical-primary/10 text-medical-primary" : "bg-slate-50 border-slate-200 text-slate-500"
                  )}>
                    <span className="text-[10px] font-bold uppercase tracking-tighter">{new Date(apt.date).toLocaleDateString([], { month: 'short' })}</span>
                    <span className="text-xl leading-none">{new Date(apt.date).getDate()}</span>
                  </div>
                  
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                       <h3 className="font-bold text-slate-900 text-base tracking-tight uppercase">{apt.type}</h3>
                       {apt.type === 'Emergency' && (
                         <span className="bg-red-50 text-red-600 text-[9px] font-bold px-2 py-0.5 rounded border border-red-100 uppercase tracking-tighter animate-pulse">Critical</span>
                       )}
                    </div>
                    <p className="text-slate-500 text-sm flex items-center gap-1.5 font-medium">
                      {isPatient ? `Dr. ${apt.doctorName}` : `Patient: ${apt.patientName}`}
                    </p>
                    <div className="flex flex-wrap gap-4 pt-1">
                       <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider flex items-center gap-1">
                         <Clock size={10} /> {apt.time}
                       </span>
                       <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider flex items-center gap-1">
                         <MapPin size={10} /> Maternity Ward B
                       </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                   <div className={cn(
                     "px-3 py-1 rounded-lg text-[9px] font-bold uppercase tracking-widest flex items-center gap-2 border",
                     apt.status === 'Approved' ? "bg-emerald-50 text-emerald-700 border-emerald-100" : 
                     apt.status === 'Pending' ? "bg-medical-light text-medical-primary border-medical-primary/10" : "bg-slate-100 text-slate-700 border-slate-200"
                   )}>
                     {apt.status === 'Approved' ? <CheckCircle2 size={12} /> : 
                      apt.status === 'Pending' ? <AlertCircle size={12} /> : <XCircle size={12} />}
                     {apt.status}
                   </div>
                   
                   {!isPatient && apt.status === 'Pending' && (
                     <div className="flex gap-2">
                        <button 
                          onClick={() => updateStatus(apt.id, 'Approved')}
                          className="bg-medical-primary text-white text-[10px] font-bold px-4 py-2 rounded-lg hover:bg-medical-secondary transition-all uppercase tracking-widest shadow-sm"
                        >
                          Approve
                        </button>
                        <button 
                          onClick={() => updateStatus(apt.id, 'Cancelled')}
                          className="bg-slate-100 text-slate-600 text-[10px] font-bold px-4 py-2 rounded-lg hover:bg-slate-200 transition-all uppercase tracking-widest border border-slate-200"
                        >
                          Reject
                        </button>
                     </div>
                   )}
                   <button className="p-2 text-slate-400 hover:bg-slate-50 rounded-lg border border-transparent hover:border-slate-100">
                     <MoreVertical size={18} />
                   </button>
                </div>
              </div>
            ))
          ) : (
            <div className="p-20 text-center">
              <Calendar className="mx-auto text-slate-100 mb-4" size={56} />
              <h3 className="text-lg font-bold text-slate-400 uppercase tracking-widest">No Schedule Found</h3>
              <p className="text-slate-400 mt-2 text-sm">Appointments will appear here once booked or requested.</p>
            </div>
          )}
        </div>
      </div>
      {/* Request Appointment Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsModalOpen(false)}
            className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
          />
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="bg-white rounded-3xl shadow-2xl p-8 w-full max-w-md relative z-10 border border-slate-100"
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 bg-medical-light rounded-2xl flex items-center justify-center text-medical-primary shadow-sm border border-medical-primary/10">
                <Calendar size={24} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-900 tracking-tight">Request Visit</h3>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Schedule Clinical Checkup</p>
              </div>
            </div>

            <form onSubmit={handleRequest} className="space-y-5">
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase tracking-wider text-slate-500 ml-1">Type of Visit</label>
                <select 
                  value={newApt.type}
                  onChange={(e) => setNewApt({...newApt, type: e.target.value})}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl text-sm font-semibold text-slate-900 focus:ring-4 focus:ring-medical-primary/5 focus:border-medical-primary/50 outline-none transition-all"
                >
                  <option>Routine Checkup</option>
                  <option>Ultrasound Scan</option>
                  <option>Blood Analysis</option>
                  <option>Emergency Consultation</option>
                  <option>Post-natal Followup</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-slate-500 ml-1">Date</label>
                  <input 
                    type="date"
                    value={newApt.date}
                    onChange={(e) => setNewApt({...newApt, date: e.target.value})}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl text-sm font-semibold text-slate-800 focus:ring-4 focus:ring-medical-primary/5 focus:border-medical-primary/50 outline-none transition-all"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-slate-500 ml-1">Prefered Time</label>
                  <input 
                    type="time"
                    value={newApt.time}
                    onChange={(e) => setNewApt({...newApt, time: e.target.value})}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl text-sm font-semibold text-slate-800 focus:ring-4 focus:ring-medical-primary/5 focus:border-medical-primary/50 outline-none transition-all"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase tracking-wider text-slate-500 ml-1">Assigned Physician</label>
                <select 
                  value={newApt.doctorName}
                  onChange={(e) => setNewApt({...newApt, doctorName: e.target.value})}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl text-sm font-semibold text-slate-800 focus:ring-4 focus:ring-medical-primary/5 focus:border-medical-primary/50 outline-none transition-all"
                >
                  <option>Dr. Sarah Johnson</option>
                  <option>Dr. Michael Chen</option>
                  <option>Dr. Emily Rodriguez</option>
                </select>
              </div>

              <div className="pt-4 flex gap-3">
                <button 
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest hover:text-slate-600 transition-colors"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="flex-1 bg-medical-primary text-white py-4 rounded-2xl text-[10px] font-bold uppercase tracking-widest shadow-xl shadow-medical-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all"
                >
                  Confirm Request
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
};
