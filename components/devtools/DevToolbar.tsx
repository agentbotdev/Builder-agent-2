
import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useAgentStore } from '../../store';
import { Wrench, X, FastForward, Zap, Rewind, CheckCircle2 } from 'lucide-react';
import { AgentStatus } from '../../types';

const DevToolbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const { agentId } = useParams<{ agentId: string }>();
  const { updateAgentStatus, agents, notify } = useAgentStore();

  if (!agentId) return null;

  const currentAgent = agents.find(a => a.id === agentId);
  if (!currentAgent) return null;

  const phases: { id: number; status: AgentStatus; label: string; path: string }[] = [
    { id: 1, status: 'intake', label: '1. Intake', path: 'intake' },
    { id: 1, status: 'pre-discovery', label: '1.5. Review Info', path: 'pre-discovery' },
    { id: 2, status: 'discovery', label: '2. Discovery', path: 'discovery' },
    { id: 3, status: 'preview', label: '3. Docs v1', path: 'preview' },
    { id: 4, status: 'llamada_1', label: '4. Llamada #1', path: 'llamada' },
    { id: 5, status: 'testing', label: '5. Testing & Tickets', path: 'testing' },
    { id: 6, status: 'llamada_2', label: '6. Llamada #2', path: 'review' },
    { id: 7, status: 'produccion', label: '7. Entrega Final', path: 'produccion' },
  ];

  const jumpTo = (phase: typeof phases[0]) => {
    updateAgentStatus(agentId, phase.status, phase.id);
    navigate(`/${agentId}/${phase.path}`);
    setIsOpen(false);
  };

  const handleMagicBack = () => {
    const currentIdx = phases.findIndex(p => p.status === currentAgent.status);
    if (currentIdx > 0) {
      const prevPhase = phases[currentIdx - 1];
      updateAgentStatus(agentId, prevPhase.status, prevPhase.id);
      navigate(`/${agentId}/${prevPhase.path}`);
      notify(`⬅️ Retrocediendo a: ${prevPhase.label}`, "info");
    }
  };

  const handleMagicSkip = () => {
    const currentIdx = phases.findIndex(p => p.status === currentAgent.status);
    if (currentIdx === -1 || currentIdx >= phases.length - 1) return;

    const nextPhase = phases[currentIdx + 1];
    let extraData: any = {};

    // Inyectamos datos realistas según la fase que estamos saltando
    if (currentAgent.status === 'intake' || !currentAgent.config_intake) {
      extraData.config_intake = {
        business_name: "Innovate Solutions Corp",
        sector: "Tecnología / SaaS",
        website_url: "https://innovate-solutions.example.com",
        description: "Agencia de automatización que busca optimizar el soporte al cliente de primer nivel."
      };
      extraData.scraping_data = "DATOS EXTRAÍDOS AUTOMÁTICAMENTE:\n- Title: Innovate Corp\n- Redes: Instagram, LinkedIn\n- Tono: Corporativo";
    }

    if (currentAgent.status === 'discovery' || !currentAgent.insights) {
      extraData.insights = [
        "El cliente prioriza la reducción de tiempos de respuesta en un 40%.",
        "Se requiere un tono de voz ejecutivo, bilingüe y resolutivo.",
        "Integración necesaria con CRM HubSpot para registro de llamadas."
      ];
    }

    if (currentAgent.status === 'testing' || !currentAgent.tickets) {
      extraData.tickets = [
        { id: 't1', type: 'improvement', description: 'Ajustar latencia de respuesta en preguntas técnicas.', status: 'resolved' },
        { id: 't2', type: 'content', description: 'Corregir pronunciación del nombre de la marca.', status: 'resolved' }
      ];
    }

    updateAgentStatus(agentId, nextPhase.status, nextPhase.id, extraData);
    navigate(`/${agentId}/${nextPhase.path}`);
    notify(`⏩ Saltando a: ${nextPhase.label}`, "success");
    setIsOpen(false);
  };

  return (
    <div className="fixed bottom-6 left-6 z-[9999] flex flex-col items-start gap-3">
      {/* Botones de acción rápida siempre visibles */}
      <div className="flex gap-2">
        <button 
          onClick={handleMagicBack}
          className="bg-slate-800 text-white p-3 rounded-2xl shadow-xl hover:bg-slate-700 transition-all border border-slate-600 group"
          title="Fase Anterior"
        >
          <Rewind size={20} className="group-active:scale-90 transition-transform" />
        </button>
        <button 
          onClick={handleMagicSkip}
          className="bg-indigo-600 text-white p-3 rounded-2xl shadow-xl hover:bg-indigo-500 transition-all border border-indigo-400 group"
          title="Siguiente Fase (Mágico)"
        >
          <FastForward size={20} className="group-active:scale-90 transition-transform" />
        </button>
      </div>

      <div className="relative">
        {!isOpen ? (
          <button 
            onClick={() => setIsOpen(true)}
            className="bg-gray-950 text-white p-4 rounded-2xl shadow-2xl hover:bg-gray-900 transition-all border border-gray-800 group flex items-center gap-3"
          >
            <Wrench size={22} className="group-hover:rotate-45 transition-transform text-indigo-400" />
            <span className="text-xs font-black uppercase tracking-widest hidden group-hover:block animate-in fade-in slide-in-from-left-2">Dev Menu</span>
          </button>
        ) : (
          <div className="bg-gray-950/95 backdrop-blur-xl text-white rounded-3xl p-5 shadow-2xl border border-white/10 w-80 animate-in slide-in-from-bottom-5">
            <div className="flex justify-between items-center mb-6 border-b border-white/5 pb-3">
              <div className="flex items-center gap-2">
                <Wrench size={14} className="text-indigo-400" />
                <span className="font-black text-[10px] uppercase tracking-[0.2em] text-gray-400">
                  Dev Navigator
                </span>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-gray-500 hover:text-white transition-colors">
                <X size={18} />
              </button>
            </div>

            <div className="space-y-1.5 max-h-[350px] overflow-y-auto pr-1 scrollbar-hide">
              {phases.map((phase) => (
                <button
                  key={`${phase.id}-${phase.status}`}
                  onClick={() => jumpTo(phase)}
                  className={`w-full text-left px-4 py-3 rounded-xl text-xs font-bold transition-all flex justify-between items-center group ${
                    currentAgent.status === phase.status
                      ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-900/20' 
                      : 'text-gray-500 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <span className={`w-5 h-5 rounded-md flex items-center justify-center text-[8px] font-black ${currentAgent.status === phase.status ? 'bg-white/20' : 'bg-white/5'}`}>
                      {phase.id}
                    </span>
                    {phase.label}
                  </span>
                  {currentAgent.status === phase.status && <Zap size={12} className="text-yellow-400 fill-yellow-400 animate-pulse" />}
                  {currentAgent.fase_actual > phase.id && <CheckCircle2 size={12} className="text-emerald-400" />}
                </button>
              ))}
            </div>
            
            <div className="mt-6 pt-4 border-t border-white/5">
                <p className="text-[9px] text-gray-600 font-bold uppercase tracking-widest text-center">Modo Arquitecto Activado</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default DevToolbar;
