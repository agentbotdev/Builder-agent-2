
import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  PlusCircle, 
  Settings, 
  Box,
  Layers,
  ChevronLeft,
  ChevronRight,
  X,
  Building2
} from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAgentStore } from '../../store';

interface SidebarProps {
  mobileOpen?: boolean;
  setMobileOpen?: (open: boolean) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ mobileOpen = false, setMobileOpen }) => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useAgentStore();
  
  const navItems = [
    { name: 'Inicio', icon: LayoutDashboard, path: '/' },
    { name: 'Empresas', icon: Building2, path: '/companies' },
    { name: 'Nuevo Agente', icon: PlusCircle, path: '/nuevo' },
    { name: 'Componentes', icon: Layers, path: '/components' },
    { name: 'Configuración', icon: Settings, path: '/settings' },
  ];

  const handleLinkClick = (path: string) => {
    navigate(path);
    if (setMobileOpen) setMobileOpen(false);
  };

  const SidebarContent = () => (
    <>
      <div className="p-6 md:p-8 mb-4 flex items-center justify-between">
        <div className={`flex items-center gap-3 overflow-hidden transition-all duration-300 ${isCollapsed ? 'justify-center w-full' : ''}`}>
          <div className="w-10 h-10 bg-indigo-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-indigo-200 flex-shrink-0">
            <Box size={20} />
          </div>
          {!isCollapsed && (
            <span className="font-extrabold text-xl tracking-tight text-slate-900 animate-in fade-in slide-in-from-left-2 whitespace-nowrap">
              AgentBot
            </span>
          )}
        </div>
        
        {/* Mobile Close Button */}
        {setMobileOpen && (
           <button 
             onClick={() => setMobileOpen(false)} 
             className="md:hidden text-slate-600 hover:bg-slate-100 p-2 rounded-xl transition-colors"
           >
             <X size={24} />
           </button>
        )}
      </div>

      <nav className="flex-1 px-4 space-y-3 overflow-y-auto scrollbar-hide">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <div
              key={item.name}
              onClick={() => handleLinkClick(item.path)}
              className={`flex items-center gap-4 px-4 py-4 md:py-3.5 rounded-2xl transition-all relative group cursor-pointer ${
                isActive 
                  ? 'bg-indigo-50 text-indigo-700 shadow-sm' 
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              } ${isCollapsed ? 'justify-center' : ''} active:scale-95`}
            >
              <item.icon 
                size={24} 
                className={`${isActive ? 'text-indigo-600' : 'text-slate-400 group-hover:text-slate-600'} transition-transform group-hover:scale-110 flex-shrink-0`} 
              />
              {!isCollapsed && (
                <span className="font-bold text-[15px] animate-in fade-in slide-in-from-left-2 whitespace-nowrap">
                  {item.name}
                </span>
              )}
              {isActive && !isCollapsed && (
                <div className="absolute right-3 w-1.5 h-6 bg-indigo-600 rounded-full shadow-lg shadow-indigo-300"></div>
              )}
            </div>
          );
        })}
      </nav>

      <div className="p-4 border-t border-slate-100">
        <div className={`flex items-center gap-4 px-4 py-4 rounded-2xl group ${isCollapsed ? 'justify-center' : ''}`}>
          <div className="w-12 h-12 bg-slate-900 rounded-2xl flex items-center justify-center text-white font-bold border border-slate-800 shadow-lg relative overflow-hidden flex-shrink-0">
            {user?.avatar || 'U'}
          </div>
          {!isCollapsed && (
            <div className="animate-in fade-in slide-in-from-left-2 overflow-hidden">
              <p className="text-sm font-bold text-slate-900 leading-none truncate">{user?.name || 'Usuario'}</p>
              <p className="text-[10px] text-slate-500 mt-1 uppercase font-black tracking-widest truncate">Dev Plan</p>
            </div>
          )}
        </div>
      </div>

      {/* Desktop Toggle Button */}
      <div className="hidden md:block">
        <button 
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="absolute -right-4 top-24 bg-white border border-slate-100 shadow-xl rounded-full p-2 text-slate-400 hover:text-indigo-600 hover:scale-110 transition-all z-50 flex items-center justify-center cursor-pointer"
        >
          {isCollapsed ? <ChevronRight size={16} strokeWidth={3} /> : <ChevronLeft size={16} strokeWidth={3} />}
        </button>
      </div>
    </>
  );

  return (
    <>
      {/* Mobile Backdrop */}
      <div 
        className={`fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-40 transition-opacity duration-300 md:hidden ${mobileOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={() => setMobileOpen && setMobileOpen(false)}
      />

      {/* Mobile Drawer */}
      <div className={`fixed inset-y-0 left-0 z-50 w-80 bg-white shadow-2xl transform transition-transform duration-300 ease-out md:hidden ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex flex-col h-full">
           <SidebarContent />
        </div>
      </div>

      {/* Desktop Sidebar */}
      <div className={`sidebar-transition relative hidden md:flex flex-col bg-white border-r border-slate-100 h-screen sticky top-0 ${isCollapsed ? 'w-24' : 'w-72'} shadow-[4px_0_24px_-4px_rgba(0,0,0,0.02)] z-30 transition-[width] duration-300 ease-in-out`}>
        <SidebarContent />
      </div>
    </>
  );
};

export default Sidebar;
