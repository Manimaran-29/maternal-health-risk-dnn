import React, { useState } from 'react';
import { 
  Bell, 
  CheckCircle2, 
  AlertCircle, 
  Clock, 
  Trash2, 
  Search,
  Filter,
  HeartPulse,
  MailOpen
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

interface Notification {
  id: string;
  type: 'alert' | 'success' | 'info';
  title: string;
  message: string;
  timestamp: Date;
  read: boolean;
}

export const Notifications: React.FC = () => {
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: '1',
      type: 'alert',
      title: 'High Risk Alert Detected',
      message: 'Your recent blood pressure reading (145/95) is above the clinical threshold. Dr. Sarah has been notified.',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
      read: false
    },
    {
      id: '2',
      type: 'success',
      title: 'Appointment Approved',
      message: 'Your routine checkup for March 15th has been confirmed by Central Obgyn.',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24), // 1 day ago
      read: true
    },
    {
      id: '3',
      type: 'info',
      title: 'AI Health Tip',
      message: 'Based on your activity levels, we recommend increasing your daily hydration by 500ml.',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 48), // 2 days ago
      read: true
    }
  ]);

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const deleteNotification = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500 pb-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-display font-bold text-slate-900 tracking-tight uppercase flex items-center gap-2">
            <Bell className="text-medical-primary" />
            Notifications
          </h1>
          <p className="text-slate-500 mt-1 uppercase text-[10px] font-bold tracking-widest">Digital Signal Relay</p>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={markAllAsRead}
            className="flex items-center gap-2 px-4 py-2 bg-slate-50 text-slate-500 hover:text-medical-primary rounded-lg text-[10px] font-bold uppercase tracking-widest border border-slate-200 transition-all"
          >
            <MailOpen size={14} />
            Mark all read
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-100 bg-slate-50/50 flex items-center justify-between px-6">
          <div className="flex items-center gap-6">
            <button className="text-[10px] font-bold text-medical-primary border-b-2 border-medical-primary pb-1 uppercase tracking-widest">All Events</button>
            <button className="text-[10px] font-bold text-slate-400 hover:text-slate-600 transition-colors pb-1 uppercase tracking-widest">Unread</button>
          </div>
          <div className="flex items-center gap-3 text-slate-400">
             <Search size={14} />
             <Filter size={14} />
          </div>
        </div>

        <div className="divide-y divide-slate-100">
          <AnimatePresence mode="popLayout">
            {notifications.length > 0 ? (
              notifications.map((notif) => (
                <motion.div 
                  layout
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  key={notif.id} 
                  className={cn(
                    "p-6 flex items-start gap-4 transition-colors relative group",
                    !notif.read ? "bg-medical-light/30" : "hover:bg-slate-50/50"
                  )}
                >
                  {!notif.read && (
                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-medical-primary" />
                  )}
                  
                  <div className={cn(
                    "w-10 h-10 rounded-xl flex items-center justify-center shrink-0 shadow-sm border",
                    notif.type === 'alert' ? "bg-rose-50 text-rose-600 border-rose-100" :
                    notif.type === 'success' ? "bg-emerald-50 text-emerald-600 border-emerald-100" :
                    "bg-blue-50 text-blue-600 border-blue-100"
                  )}>
                    {notif.type === 'alert' ? <AlertCircle size={20} /> :
                     notif.type === 'success' ? <CheckCircle2 size={20} /> :
                     <HeartPulse size={20} />}
                  </div>

                  <div className="flex-1 space-y-1">
                    <div className="flex items-center justify-between">
                      <h3 className={cn(
                        "text-sm font-bold tracking-tight uppercase",
                        !notif.read ? "text-slate-900" : "text-slate-600"
                      )}>
                        {notif.title}
                      </h3>
                      <span className="text-[9px] font-bold text-slate-400 uppercase tracking-tighter flex items-center gap-1">
                        <Clock size={10} /> {notif.timestamp.toLocaleDateString()}
                      </span>
                    </div>
                    <p className="text-sm text-slate-500 leading-relaxed font-medium">
                      {notif.message}
                    </p>
                  </div>

                  <button 
                    onClick={() => deleteNotification(notif.id)}
                    className="p-2 text-slate-300 hover:text-rose-600 opacity-0 group-hover:opacity-100 transition-all rounded-lg hover:bg-rose-50"
                  >
                    <Trash2 size={16} />
                  </button>
                </motion.div>
              ))
            ) : (
              <div className="p-20 text-center">
                <Bell className="mx-auto text-slate-100 mb-4" size={56} />
                <h3 className="text-lg font-bold text-slate-400 uppercase tracking-widest">Inbox Empty</h3>
                <p className="text-slate-400 mt-2 text-sm">No new signals detected at this time.</p>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
