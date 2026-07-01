
import React from 'react';
import { useAgentStore } from '../store';
import { Plus, ChevronRight, Clock, ShieldCheck, MoreHorizontal, ArrowUpRight, Target } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { AgentStatus } from '../types';

const statusConfig: Record<AgentStatus, { color: string, label: string, bg: string, border: string }> = {
  intake: { color: 'text-blue-700', label: '1. Intake', bg: 'bg-blue-50', border: 'border-blue-100' },
  'pre-discovery': { color: 'text-cyan-700', label: '1.5. Review', bg: 'bg-cyan-50', border: 'border-cyan-100' },
  discovery: { color: 'text-purple-700', label: '2. Discovery', bg: 'bg-purple-50', border: 'border-purple-100' },
  preview: { color: 'text-amber-700', label: '3. Previsualización', bg: 'bg-amber-50', border: 'border-amber-100' },
  llamada_1: { color: 'text-orange-700', label: '4. Validación Vocal', bg: 'bg-orange-50', border: 'border-orange-100' },
  testing: { color: 'text-pink-700', label: '5. QA & Testing', bg: 'bg-pink-50', border: 'border-pink-100' },
  llamada_2: { color: 'text-indigo-700', label: '6. Correcciones', bg: 'bg-indigo-50', border: 'border-indigo-100' },
  produccion: { color: 'text-emerald-700', label: '7. En Producción', bg: 'bg-emerald-50', border: 'border-emerald-100' }
};

const Dashboard: React.FC = () => {
  const { agents } = useAgentStore();
  const navigate = useNavigate();

  const getRedirectPath = (status: AgentStatus) => {
      switch(status) {
          case 'intake': return 'intake';
          case 'pre-discovery': return 'pre-discovery';
          case 'discovery': return 'discovery';
          case 'preview': return 'preview';
          case 'llamada_1': return 'llamada';
          case 'testing': return 'testing';
          case 'llamada_2': return 'review';
          case 'produccion': return 'produccion';
          default: return 'intake';
      }
  };

  return (
    <div className="max-w-7xl mx-auto animate-in fade-in duration-700 p-2 md:p-0">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 md:mb-12 gap-6">
        <div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight leading-none mb-3 md:mb-4">Dashboard</h1>
          <p className="text-slate-500 font-medium text-base md:text-lg">Gestiona el ciclo de vida de tus agentes inteligentes.</p>
        </div>
        <button 
          onClick={() => navigate('/nuevo')}
          className="w-full md:w-auto bg-indigo-600 text-white px-8 py-4 rounded-[2rem] font-black transition-all shadow-2xl shadow-indigo-200 hover:bg-indigo-700 hover:-translate-y-1 active:scale-95 flex items-center justify-center gap-3 text-base"
        >
          <Plus size={22} strokeWidth={3} />
          Nuevo Proyecto
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
        {agents.map((agent) => (
          <div 
            key={agent.id}
            className="bg-white border border-slate-100 rounded-[2rem] md:rounded-[2.5rem] p-6 md:p-8 hover:shadow-[0_20px_60px_-15px_rgba(0,0,0,0.08)] transition-all group relative cursor-pointer overflow-hidden custom-shadow flex flex-col h-full"
            onClick={() => navigate(`/${agent.id}/${getRedirectPath(agent.status)}`)}
          >
            {/* Header of Card */}
            <div className="flex justify-between items-start mb-6 md:mb-8">
              <div className={`px-4 py-2 rounded-2xl text-[10px] md:text-xs font-black uppercase tracking-wider border ${statusConfig[agent.status].bg} ${statusConfig[agent.status].color} ${statusConfig[agent.status].border}`}>
                {statusConfig[agent.status].label}
              </div>
              <button className="p-2 text-slate-300 hover:text-slate-600 bg-slate-50 rounded-xl hover:bg-slate-100 transition-colors">
                 <MoreHorizontal size={20} />
              </button>
            </div>

            {/* Content - Name grows to fill space if needed */}
            <div className="flex-1">
              <h3 className="text-2xl md:text-3xl font-black text-slate-900 mb-2 leading-tight group-hover:text-indigo-600 transition-colors line-clamp-2">
                {agent.nombre}
              </h3>
              
              <div className="mt-6 md:mt-8 mb-8 md:mb-10">
                 <div className="flex items-end justify-between mb-3">
                    <div>
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1.5">Progreso</p>
                      <div className="flex items-baseline gap-2">
                         <span className="text-3xl md:text-4xl font-black text-slate-900 tracking-tighter">
                            {Math.round((agent.fase_actual / 7) * 100)}%
                         </span>
                         <span className="text-emerald-500 flex items-center text-[10px] md:text-xs font-bold bg-emerald-50 px-2 py-0.5 rounded-lg">
                            <ArrowUpRight size={12} className="mr-0.5" /> Fase {agent.fase_actual}
                         </span>
                      </div>
                    </div>
                    <div className="p-3 bg-slate-50 rounded-2xl text-slate-300 group-hover:text-indigo-500 group-hover:bg-indigo-50 transition-colors">
                       <Target size={24} strokeWidth={2.5} />
                    </div>
                 </div>
                 
                 {/* Minimalist Progress Bar */}
                 <div className="w-full bg-slate-100 h-3 md:h-4 rounded-full overflow-hidden p-1 border border-slate-50">
                    <div 
                      className="bg-gradient-to-r from-indigo-500 to-indigo-600 h-full transition-all duration-1000 ease-out rounded-full shadow-sm relative"
                      style={{ width: `${(agent.fase_actual / 7) * 100}%` }}
                    >
                      <div className="absolute inset-0 bg-white/20"></div>
                    </div>
                 </div>
              </div>
            </div>

            {/* Footer of Card */}
            <div className="pt-6 border-t border-slate-50 flex items-center justify-between mt-auto">
              <div className="flex items-center gap-3">
                 <div className="flex -space-x-3">
                    <div className="w-8 h-8 md:w-9 md:h-9 rounded-full border-2 border-white bg-indigo-100 text-[10px] font-black text-indigo-600 flex items-center justify-center shadow-sm">AJ</div>
                    <div className="w-8 h-8 md:w-9 md:h-9 rounded-full border-2 border-white bg-slate-100 text-[10px] font-black text-slate-400 flex items-center justify-center shadow-sm">+2</div>
                 </div>
                 <div className="h-6 w-[1px] bg-slate-100 hidden sm:block"></div>
                 <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                    <Clock size={12} strokeWidth={2.5} /> 
                    <span className="hidden sm:inline">{new Date(agent.updated_at).toLocaleDateString()}</span>
                    <span className="sm:hidden">2d</span> 
                 </span>
              </div>
              <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center text-slate-300 group-hover:bg-indigo-600 group-hover:text-white transition-all">
                 <ChevronRight size={16} strokeWidth={3} />
              </div>
            </div>

            {/* Status Indicator (Glass pill) */}
            {agent.status === 'produccion' && (
              <div className="absolute top-6 right-6 pointer-events-none">
                <div className="bg-emerald-500/10 backdrop-blur-sm p-2 rounded-2xl animate-pulse">
                   <ShieldCheck className="text-emerald-500" size={24} />
                </div>
              </div>
            )}
          </div>
        ))}

        {/* Create Card Style */}
        <div 
          onClick={() => navigate('/nuevo')}
          className="border-[3px] border-dashed border-slate-200 rounded-[2rem] md:rounded-[2.5rem] p-8 md:p-10 flex flex-col items-center justify-center text-center hover:border-indigo-300 hover:bg-indigo-50/30 transition-all cursor-pointer group h-full min-h-[400px]"
        >
          <div className="w-20 h-20 md:w-24 md:h-24 bg-slate-50 text-slate-300 rounded-[2rem] flex items-center justify-center mb-6 md:mb-8 group-hover:bg-indigo-100 group-hover:text-indigo-600 transition-all shadow-inner border border-slate-100 group-hover:scale-110">
            <Plus size={40} strokeWidth={3} />
          </div>
          <h2 className="text-2xl font-black text-slate-400 group-hover:text-slate-600 transition-colors uppercase tracking-tight">Expandir Flota</h2>
          <p className="text-slate-400 text-sm mt-3 font-medium group-hover:text-slate-500 px-4 md:px-10">
            Crea un nuevo gemelo digital para automatizar procesos.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
