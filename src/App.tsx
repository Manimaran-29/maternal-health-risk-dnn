import React, { useEffect, useState } from 'react';
import { 
  BrowserRouter as Router, 
  Routes, 
  Route, 
  Navigate,
  Outlet,
  useLocation
} from 'react-router-dom';
import { Sidebar } from './components/Layout/Sidebar';
import { Navbar } from './components/Layout/Navbar';
import { Login } from './pages/Login';
import { Dashboard } from './pages/Dashboard';
import { NewCheckup } from './pages/NewCheckup';
import { Appointments } from './pages/Appointments';
import { Reports } from './pages/Reports';
import { Profile } from './pages/Profile';
import { AIAssistant } from './pages/AIAssistant';
import { Notifications } from './pages/Notifications';
import { User } from './types';

// Layout wrapper
const Layout = ({ user, onLogout }: { user: User | null, onLogout: (u: User | null) => void }) => {
  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar user={user} onLogout={onLogout} />
      <div className="flex-1 flex flex-col min-w-0">
        <Navbar user={user} />
        <main className="flex-1 p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

// Protected Route component
const ProtectedRoute = ({ children, user }: { children: React.ReactNode, user: User | null }) => {
  if (!user) return <Navigate to="/login" replace />;
  return <>{children}</>;
};

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Basic auth check
    const checkUser = () => {
      const saved = localStorage.getItem('mg_user');
      if (saved) {
        setUser(JSON.parse(saved));
      }
      setLoading(false);
    };
    
    checkUser();
    // Listen for storage changes (for demo purposes if opened in multiple tabs)
    window.addEventListener('storage', checkUser);
    return () => window.removeEventListener('storage', checkUser);
  }, []);

  if (loading) return (
    <div className="h-screen w-screen flex items-center justify-center bg-slate-50">
      <div className="flex flex-col items-center gap-4">
        <div className="w-12 h-12 border-4 border-teal-600 border-t-transparent rounded-full animate-spin"></div>
        <p className="text-teal-700 font-bold uppercase tracking-widest text-xs animate-pulse">Initializing MaternalCare...</p>
      </div>
    </div>
  );

  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login onLogin={setUser} />} />
        
        <Route element={<ProtectedRoute user={user}><Layout user={user} onLogout={setUser} /></ProtectedRoute>}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/checkup" element={<NewCheckup />} />
          <Route path="/appointments" element={<Appointments />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/assistant" element={<AIAssistant />} />
          <Route path="/notifications" element={<Notifications />} />
          {/* Hospital specific additional routes can go here */}
          <Route path="/patients" element={<Reports />} /> {/* Reusing reports for simple patient list demo */}
          <Route path="/alerts" element={<Dashboard />} /> {/* Alerts are highlight of hospital dashboard */}
        </Route>

        <Route path="/" element={<Navigate to={user ? "/dashboard" : "/login"} replace />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}
