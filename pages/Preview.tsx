
import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAgentStore } from '../store';
import { downloadFile, generatePVA7Bloques } from '../lib/download-utils';
import AgentTimeline from '../components/agents/AgentTimeline';
import { FileDown, CheckCircle, XCircle, Calendar, ExternalLink, Loader2, FileText, Sparkles, ScrollText, CheckCircle2, FileSearch } from 'lucide-react';

const Preview: React.FC = () => {
  const { agentId } = useParams<{ agentId: string }>();
  const navigate = useNavigate();
  const { updateAgentStatus, notify, agents } = useAgentStore();
  const [isGenerating, setIsGenerating] = useState(false);
  const [hasGenerated, setHasGenerated] = useState(false);

  const agent = agents.find(a => a.id === agentId);

  const generateDossier = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setHasGenerated(true);
      setIsGenerating(false);
      notify("Borradores generados correctamente.", "success");
    }, 1500);
  };

  const handleDownloadDrafts = () => {
    if (!agent) return;
    downloadFile(generatePVA7Bloques(agent), { fileName: `DRAFT_PVA_${agent.nombre}`, extension: 'md' });
    notify("Borrador PVA descargado.", "success");
  };

  const handleApprove = () => {
    updateAgentStatus(agentId!, 'llamada_1', 4);
    notify("Documentos aprobados. Pasando a Voz con Ana...", "success");
    navigate(`/${agentId}/llamada`);
  };

  return (
    <div className="max-w-6xl mx-auto p-6 md:p-8 animate-in fade-in duration-700">
      <AgentTimeline currentFase={3} />

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-10">
        <div className="lg:col-span-3">
          <div className="bg-white border border-gray-100 rounded-[3rem] overflow-hidden shadow-sm h-[750px] flex flex-col custom-shadow">
            <div className="p-6 border-b border-gray-50 bg-gray-50/50 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-indigo-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-indigo-100">
                  <ScrollText size={20} />
                </div>
                <div>
                  <h2 className="font-black text-gray-900 leading-none">Borrador: PVA 7 Bloques</h2>
                  <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-1">Estructura Base para la Llamada</p>
                </div>
              </div>
              {hasGenerated && (
                <button 
                  onClick={handleDownloadDrafts}
                  className="bg-indigo-50 text-indigo-700 px-4 py-2 rounded-xl hover:bg-indigo-100 flex items-center gap-2 text-xs font-bold transition-all border border-indigo-100"
                >
                  <FileDown size={14} /> Descargar Draft
                </button>
              )}
            </div>
            
            <div className="flex-1 bg-slate-50/50 flex items-center justify-center p-8">
              {hasGenerated ? (
                <div className="w-full h-full p-10 bg-white rounded-[2.5rem] border border-gray-100 shadow-inner overflow-y-auto font-mono text-sm leading-relaxed text-gray-700 whitespace-pre-wrap animate-in fade-in zoom-in-95 duration-500">
                  {agent ? generatePVA7Bloques(agent) : 'Cargando...'}
                </div>
              ) : (
                <div className="text-center max-w-lg px-12 py-16 bg-white rounded-[3rem] shadow-2xl border border-gray-50">
                  <div className="w-24 h-24 bg-indigo-50 text-indigo-600 rounded-[2rem] flex items-center justify-center mx-auto mb-10 shadow-inner relative">
                    <FileSearch size={48} className="animate-float" />
                    <Sparkles size={20} className="absolute -top-2 -right-2 text-indigo-400 animate-pulse" />
                  </div>
                  <h3 className="text-3xl font-black text-gray-900 mb-6 tracking-tight">Compilar Estructura</h3>
                  <p className="text-gray-400 mb-12 leading-relaxed font-medium text-lg">
                    Generar el borrador del <strong>Proceso de Venta (7 Bloques)</strong> basado en el Discovery para revisarlo con Ana.
                  </p>
                  <button 
                    onClick={generateDossier}
                    disabled={isGenerating}
                    className="w-full bg-indigo-600 text-white py-6 rounded-[1.5rem] font-black hover:bg-indigo-700 transition-all flex items-center justify-center gap-3 shadow-2xl shadow-indigo-100 group active:scale-95 text-lg"
                  >
                    {isGenerating ? <Loader2 className="animate-spin" size={24} /> : <Sparkles size={24} className="group-hover:rotate-12 transition-transform" />}
                    {isGenerating ? 'Compilando...' : 'Generar Borrador'}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="space-y-8">
          <div className="bg-white border border-gray-100 rounded-[2.5rem] p-8 shadow-sm">
            <h3 className="font-black text-gray-900 mb-8 text-[10px] uppercase tracking-[0.2em] flex items-center gap-2">
              <CheckCircle size={14} className="text-indigo-600" /> Control de Aprobación
            </h3>
            <div className="space-y-4">
              <button 
                onClick={handleApprove}
                disabled={!hasGenerated}
                className={`w-full py-5 rounded-2xl font-black text-white flex items-center justify-center gap-3 transition-all ${
                  !hasGenerated ? 'bg-gray-100 cursor-not-allowed text-gray-300' : 'bg-emerald-600 hover:bg-emerald-700 shadow-xl shadow-emerald-100 active:scale-95'
                }`}
              >
                <CheckCircle size={22} />
                Aprobar Borrador
              </button>
              <button 
                disabled={!hasGenerated}
                className="w-full py-5 rounded-2xl font-bold text-gray-500 border border-gray-100 flex items-center justify-center gap-2 hover:bg-gray-50 transition-all disabled:opacity-30 active:scale-95"
              >
                <XCircle size={22} />
                Editar Manualmente
              </button>
            </div>
          </div>

          <div className="bg-gray-900 text-white rounded-[2.5rem] p-10 shadow-2xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform duration-700">
              <Calendar size={150} />
            </div>
            <div className="flex items-center gap-2 mb-8 text-indigo-400 font-black text-[10px] uppercase tracking-[0.3em] relative z-10">
              <Calendar size={18} />
              Próximo Hito
            </div>
            <h4 className="font-black text-3xl mb-4 relative z-10 tracking-tight leading-none">Voz con Ana</h4>
            <p className="text-gray-400 text-sm leading-relaxed mb-10 relative z-10 font-medium opacity-90">
              Inyectaremos este borrador en la llamada PVA con Ana (Agente 3) para validar la fluidez del guion.
            </p>
            <div className="flex items-center gap-3 text-[10px] font-black text-indigo-400 bg-white/5 p-4 rounded-2xl border border-white/10 cursor-pointer hover:bg-white/10 transition-all relative z-10 uppercase tracking-widest">
              <ExternalLink size={14} />
              Ver Agenda
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Preview;
