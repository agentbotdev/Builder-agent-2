
import React, { useState } from 'react';
import { HashRouter as Router, Routes, Route, Navigate, Link, useLocation } from 'react-router-dom';
import Sidebar from './components/layout/Sidebar';
import DevToolbar from './components/devtools/DevToolbar';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import NewAgent from './pages/NewAgent';
import Intake from './pages/Intake';
import PreDiscovery from './pages/PreDiscovery';
import DiscoveryChat from './pages/DiscoveryChat';
import Preview from './pages/Preview';
import Produccion from './pages/Produccion';
import Llamada from './pages/Llamada';
import Testing from './pages/Testing';
import CallReview from './pages/CallReview';
import Components from './pages/Components';
import Settings from './pages/Settings';
import Companies from './pages/Companies';
import { useAgentStore } from './store';
import { 
  X, 
  CheckCircle, 
  AlertCircle, 
  Info, 
  Bell, 
  Search, 
  Menu
} from 'lucide-react';

const NotificationToast: React.FC = () => {
  const { notification, clearNotification } = useAgentStore();
  if (!notification) return null;

  const styles = {
    success: 'bg-emerald-50 text-emerald-700 border-emerald-100',
    error: 'bg-rose-50 text-rose-700 border-rose-100',
    info: 'bg-indigo-50 text-indigo-700 border-indigo-100'
  };

  const Icons = { success: CheckCircle, error: AlertCircle, info: Info };
  const Icon = Icons[notification.type];

  return (
    <div className="fixed bottom-8 right-8 z-[100] animate-in slide-in-from-right-10 duration-500">
      <div className={`${styles[notification.type]} border p-5 rounded-[2rem] shadow-2xl flex items-center gap-4 min-w-[320px] backdrop-blur-md`}>
        <div className={`p-2 rounded-xl ${notification.type === 'success' ? 'bg-emerald-100' : notification.type === 'error' ? 'bg-rose-100' : 'bg-indigo-100'}`}>
          <Icon size={20} />
        </div>
        <p className="font-bold text-sm flex-1">{notification.message}</p>
        <button onClick={clearNotification} className="text-slate-400 hover:text-slate-600 p-1"><X size={16} /></button>
      </div>
    </div>
  );
};

const MainLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, logout } = useAgentStore();
  const location = useLocation();
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  const getPageTitle = (pathname: string) => {
    if (pathname === '/') return 'Dashboard';
    if (pathname.includes('/nuevo')) return 'Nuevo Agente';
    if (pathname.includes('/companies')) return 'Portafolio Empresas';
    if (pathname.includes('/components')) return 'Recursos';
    if (pathname.includes('/settings')) return 'Configuración';
    return 'Agent Workspace';
  };

  return (
    <div className="flex min-h-screen bg-[#fcfdfe]">
      <Sidebar mobileOpen={isMobileSidebarOpen} setMobileOpen={setIsMobileSidebarOpen} />
      
      <main className="flex-1 overflow-y-auto max-h-screen flex flex-col relative">
        {/* Modern Transparent Header */}
        <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-xl border-b border-slate-100/50 px-4 md:px-10 py-4 md:py-5 flex justify-between items-center transition-all">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsMobileSidebarOpen(true)}
              className="md:hidden p-2 text-slate-500 hover:bg-slate-100 rounded-xl transition-colors"
            >
              <Menu size={24} />
            </button>

            <h2 className="text-sm font-black uppercase tracking-[0.2em] text-slate-400 hidden lg:block">
              {getPageTitle(location.pathname)}
            </h2>
            
            <div className="relative group hidden sm:block">
               <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-indigo-500 transition-colors" />
               <input 
                type="text" 
                placeholder="Buscar procesos..." 
                className="bg-slate-50 border border-slate-100 rounded-2xl pl-12 pr-6 py-2.5 text-sm outline-none focus:ring-4 focus:ring-indigo-500/5 focus:border-indigo-200 transition-all w-full md:w-64"
               />
            </div>
          </div>
          
          <div className="flex items-center gap-2 md:gap-5">
             <button className="p-3 bg-slate-50 text-slate-400 rounded-2xl hover:bg-indigo-50 hover:text-indigo-600 transition-all">
                <Bell size={20} />
             </button>
             <div className="h-10 w-[1px] bg-slate-100 mx-2 hidden md:block"></div>
             <div className="flex items-center gap-3 pl-2 cursor-pointer group" onClick={logout} title="Click para cerrar sesión">
                <div className="text-right hidden sm:block">
                   <p className="text-xs font-black text-slate-900 leading-none">{user?.name || 'Usuario'}</p>
                   <p className="text-[9px] text-slate-400 mt-1 uppercase font-bold tracking-widest">{user?.email}</p>
                </div>
                <div className="w-10 h-10 bg-indigo-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-indigo-100 font-bold border-2 border-white group-hover:bg-red-500 transition-colors">
                   {user?.avatar || 'U'}
                </div>
             </div>
          </div>
        </header>

        <div className="p-4 md:p-8 lg:p-10 flex-1">
          {children}
        </div>

        <NotificationToast />
        <DevToolbar />
      </main>
    </div>
  );
};

const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated } = useAgentStore();
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  return <MainLayout>{children}</MainLayout>;
};

const App: React.FC = () => {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        
        <Route path="/" element={
          <ProtectedRoute><Dashboard /></ProtectedRoute>
        } />
        <Route path="/nuevo" element={
          <ProtectedRoute><NewAgent /></ProtectedRoute>
        } />
        <Route path="/companies" element={
          <ProtectedRoute><Companies /></ProtectedRoute>
        } />
        <Route path="/components" element={
          <ProtectedRoute><Components /></ProtectedRoute>
        } />
        <Route path="/settings" element={
          <ProtectedRoute><Settings /></ProtectedRoute>
        } />
        
        <Route path="/:agentId/intake" element={
          <ProtectedRoute><Intake /></ProtectedRoute>
        } />
        <Route path="/:agentId/pre-discovery" element={
          <ProtectedRoute><PreDiscovery /></ProtectedRoute>
        } />
        <Route path="/:agentId/discovery" element={
          <ProtectedRoute><DiscoveryChat /></ProtectedRoute>
        } />
        <Route path="/:agentId/preview" element={
          <ProtectedRoute><Preview /></ProtectedRoute>
        } />
        <Route path="/:agentId/llamada" element={
          <ProtectedRoute><Llamada /></ProtectedRoute>
        } />
        <Route path="/:agentId/testing" element={
          <ProtectedRoute><Testing /></ProtectedRoute>
        } />
        <Route path="/:agentId/review" element={
          <ProtectedRoute><CallReview /></ProtectedRoute>
        } />
        <Route path="/:agentId/produccion" element={
          <ProtectedRoute><Produccion /></ProtectedRoute>
        } />
        
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
};

export default App;
