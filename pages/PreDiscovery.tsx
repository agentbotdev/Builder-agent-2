
import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAgentStore } from '../store';
import AgentTimeline from '../components/agents/AgentTimeline';
import { 
  Globe, 
  FileText, 
  ArrowRight, 
  CheckCircle2, 
  Search, 
  Database, 
  Server, 
  ShieldCheck,
  Download
} from 'lucide-react';
import { downloadFile } from '../lib/download-utils';

const PreDiscovery: React.FC = () => {
  const { agentId } = useParams<{ agentId: string }>();
  const navigate = useNavigate();
  const { agents, updateAgentStatus, notify } = useAgentStore();
  const agent = agents.find(a => a.id === agentId);

  const [isConfirming, setIsConfirming] = useState(false);

  if (!agent || !agent.config_intake) return <div>Cargando datos...</div>;

  const handleStartDiscovery = () => {
    setIsConfirming(true);
    // Simulate a small transition delay
    setTimeout(() => {
      updateAgentStatus(agentId!, 'discovery', 2);
      navigate(`/${agentId}/discovery`);
    }, 800);
  };

  const handleDownloadBrief = () => {
    // Generate a simple markdown representation of the gathered data so far
    const content = `
# REPORTE DE ANÁLISIS PRELIMINAR
# ${agent.config_intake?.business_name}

## 1. DATOS INGRESADOS (FORMULARIO)
- **Sector:** ${agent.config_intake?.sector}
- **Web:** ${agent.config_intake?.website_url}
- **Descripción:** ${agent.config_intake?.description}

## 2. DATOS EXTRAÍDOS (WEB SCRAPING)
${agent.scraping_data || "Análisis en proceso..."}

---
Generado por AgentBot Builder
    `.trim();

    downloadFile(content, {
      fileName: `PRE_BRIEF_${agent.nombre.replace(/\s+/g, '_')}`,
      extension: 'md'
    });
    notify("Reporte preliminar descargado", "success");
  };

  return (
    <div className="max-w-7xl mx-auto p-4 md:p-8 animate-in fade-in duration-500">
      <AgentTimeline currentFase={1} />

      <div className="flex flex-col md:flex-row justify-between items-end mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight mb-2">Validación de Entorno</h1>
          <p className="text-slate-500 font-medium">Revisa los datos capturados antes de que Martina inicie el análisis profundo.</p>
        </div>
        <button 
          onClick={handleDownloadBrief}
          className="flex items-center gap-2 text-indigo-600 bg-indigo-50 px-4 py-2 rounded-xl font-bold hover:bg-indigo-100 transition-colors text-sm"
        >
          <Download size={16} /> Descargar Reporte Preliminar
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Card 1: Form Data (Intake) */}
        <div className="bg-white border border-slate-200 rounded-[2rem] overflow-hidden shadow-sm hover:shadow-md transition-shadow">
          <div className="bg-slate-50 p-6 border-b border-slate-100 flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white border border-slate-200 rounded-xl flex items-center justify-center text-slate-600 shadow-sm">
                <FileText size={20} />
              </div>
              <h3 className="font-bold text-slate-800">Brief Inicial (Tu Input)</h3>
            </div>
            <CheckCircle2 size={20} className="text-emerald-500" />
          </div>
          <div className="p-8 space-y-6">
            <div>
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-1">Nombre Comercial</label>
              <p className="text-lg font-bold text-slate-900">{agent.config_intake.business_name}</p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-1">Sector</label>
                <p className="text-sm font-semibold text-slate-700 bg-slate-100 inline-block px-3 py-1 rounded-lg">
                  {agent.config_intake.sector}
                </p>
              </div>
              <div>
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-1">Sitio Web</label>
                <a href={agent.config_intake.website_url} target="_blank" rel="noreferrer" className="text-sm font-semibold text-indigo-600 hover:underline truncate block">
                  {agent.config_intake.website_url}
                </a>
              </div>
            </div>
            <div>
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-1">Objetivo del Agente</label>
              <p className="text-sm text-slate-600 leading-relaxed font-medium bg-slate-50 p-4 rounded-2xl border border-slate-100">
                "{agent.config_intake.description}"
              </p>
            </div>
          </div>
        </div>

        {/* Card 2: Scraped Data */}
        <div className="bg-slate-900 text-white rounded-[2rem] overflow-hidden shadow-xl flex flex-col relative">
          <div className="absolute top-0 right-0 p-6 opacity-10">
            <Server size={120} />
          </div>
          
          <div className="p-6 border-b border-white/10 flex justify-between items-center bg-white/5 backdrop-blur-sm relative z-10">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-indigo-500 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-500/30">
                <Globe size={20} />
              </div>
              <div>
                <h3 className="font-bold text-white">Digital Scan</h3>
                <p className="text-[10px] text-indigo-300 font-mono uppercase">Scraping Automático v4.0</p>
              </div>
            </div>
            <div className="flex items-center gap-2 px-3 py-1 bg-emerald-500/20 rounded-full border border-emerald-500/30">
              <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
              <span className="text-[10px] font-bold text-emerald-300 uppercase tracking-wide">Live Data</span>
            </div>
          </div>

          <div className="p-8 relative z-10 flex-1 flex flex-col">
            <div className="flex-1 font-mono text-xs text-slate-300 leading-relaxed space-y-2 overflow-y-auto max-h-[300px] scrollbar-hide pr-2">
              {agent.scraping_data ? (
                agent.scraping_data.split('\n').map((line, i) => (
                  <div key={i} className={`p-1 ${line.includes(':') ? 'border-l-2 border-indigo-500/50 pl-3' : ''}`}>
                    {line}
                  </div>
                ))
              ) : (
                <div className="flex flex-col items-center justify-center h-full text-slate-500 gap-2">
                  <Search size={32} />
                  <p>Escaneando sitio web...</p>
                </div>
              )}
            </div>
            
            <div className="mt-6 pt-6 border-t border-white/10">
              <div className="flex items-center gap-3 text-xs text-indigo-200 bg-indigo-900/30 p-3 rounded-xl border border-indigo-500/20">
                <ShieldCheck size={16} className="flex-shrink-0" />
                <p>Martina usará esta información para personalizar las preguntas del Discovery.</p>
              </div>
            </div>
          </div>
        </div>

      </div>

      <div className="mt-10 flex justify-end">
        <button 
          onClick={handleStartDiscovery}
          disabled={isConfirming}
          className="group relative inline-flex items-center gap-3 bg-indigo-600 text-white px-10 py-5 rounded-[2rem] font-black text-lg shadow-2xl shadow-indigo-200 hover:bg-indigo-700 hover:-translate-y-1 transition-all active:scale-95 overflow-hidden"
        >
          <span className="relative z-10 flex items-center gap-3">
            {isConfirming ? 'Conectando con Martina...' : 'Confirmar y Abrir Chat'}
            {!isConfirming && <ArrowRight size={24} strokeWidth={3} />}
          </span>
          {/* Animated background effect */}
          <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out skew-y-12"></div>
        </button>
      </div>
    </div>
  );
};

export default PreDiscovery;
