
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAgentStore } from '../store';
import { webhookClient } from '../lib/api-client';
import AgentTimeline from '../components/agents/AgentTimeline';
import { Settings2, Code, ShieldCheck, Rocket, Loader2, Sparkles, ChevronRight, FileText, Layout, Save } from 'lucide-react';

const Proyecto: React.FC = () => {
  const { agentId } = useParams<{ agentId: string }>();
  const navigate = useNavigate();
  const { updateAgentStatus, notify } = useAgentStore();
  const [isGenerating, setIsGenerating] = useState(false);
  const [prompt, setPrompt] = useState('');
  const [config, setConfig] = useState<any>(null);

  useEffect(() => {
    const fetchConfig = async () => {
      setIsGenerating(true);
      try {
        const response = await webhookClient.generateProjectConfig(agentId!);
        setConfig(response.config);
        setPrompt(response.config.system_prompt);
      } catch (err: any) {
        notify(err.message, "error");
      } finally {
        setIsGenerating(false);
      }
    };
    fetchConfig();
  }, [agentId]);

  const handleApprove = () => {
    updateAgentStatus(agentId!, 'produccion', 4);
    notify("Configuración técnica aprobada.", "success");
    navigate(`/${agentId}/produccion`);
  };

  return (
    <div className="max-w-6xl mx-auto p-8">
      <AgentTimeline currentFase={3} />
      
      <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">Supervisión Técnica de Mateo</h1>
          <p className="text-gray-500 mt-2 text-lg">Revisión y edición del esqueleto del prompt antes del despliegue.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white border rounded-3xl shadow-sm overflow-hidden border-gray-200">
            <div className="p-5 border-b bg-gray-50 flex items-center justify-between">
              <div className="flex items-center gap-3 font-bold text-gray-800">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white">
                  <Code size={18} />
                </div>
                Prompt Maestro (Editable)
              </div>
              <div className="text-[10px] font-bold text-blue-600 uppercase tracking-widest bg-blue-50 px-3 py-1.5 rounded-full border border-blue-100">Mateo Analysis</div>
            </div>
            
            <div className="p-8">
              {isGenerating ? (
                <div className="flex flex-col items-center justify-center py-24 text-gray-400">
                  <Loader2 className="animate-spin mb-6" size={48} />
                  <p className="font-bold text-gray-600">Generando prompt técnico optimizado...</p>
                </div>
              ) : (
                <div className="space-y-6">
                  <div className="relative">
                    <textarea 
                      className="w-full h-80 p-6 bg-gray-50 border border-gray-200 rounded-2xl font-mono text-sm text-black resize-none focus:ring-2 focus:ring-blue-500 outline-none shadow-inner transition-all"
                      value={prompt}
                      onChange={(e) => setPrompt(e.target.value)}
                    />
                    <div className="absolute top-4 right-4 flex items-center gap-2">
                       <span className="text-[10px] bg-blue-600 text-white px-2 py-1 rounded font-bold">MODO EDICIÓN</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-blue-700 bg-blue-50 p-4 rounded-2xl border border-blue-100">
                    <ShieldCheck size={18} className="text-blue-600" />
                    <p className="leading-relaxed">
                      <strong>Nota de Mateo:</strong> Puedes ajustar las reglas de comportamiento arriba. El agente ignorará cualquier instrucción contradictoria fuera del prompt maestro.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {!isGenerating && (
            <div className="bg-white border rounded-3xl p-8 shadow-sm">
              <h3 className="font-bold text-gray-900 mb-8 flex items-center gap-3 text-xl">
                <Settings2 size={24} className="text-blue-600" />
                Arquitectura de Conexiones
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {config?.tools?.map((tool: string, i: number) => (
                  <div key={i} className="flex flex-col gap-3 p-6 bg-gray-50 border rounded-2xl hover:border-blue-200 transition-colors group">
                    <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center border shadow-sm group-hover:scale-110 transition-transform">
                      <Sparkles size={20} className="text-blue-500" />
                    </div>
                    <div>
                      <p className="text-sm font-extrabold text-gray-900">{tool}</p>
                      <p className="text-[10px] text-gray-500 uppercase font-bold mt-1 tracking-tighter">Status: Validado</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="space-y-6">
          <div className="bg-blue-600 text-white rounded-3xl p-8 shadow-2xl shadow-blue-200 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-10">
              <Layout size={120} />
            </div>
            <Rocket size={40} className="mb-6" />
            <h3 className="text-2xl font-extrabold mb-4">¿Todo listo?</h3>
            <p className="text-blue-100 text-sm mb-10 leading-relaxed">
              Mateo procesará tus cambios y ejecutará el despliegue a los servidores de producción.
            </p>
            <button 
              onClick={handleApprove}
              disabled={isGenerating}
              className="w-full bg-white text-blue-600 py-5 rounded-2xl font-black hover:bg-blue-50 transition-all flex items-center justify-center gap-2 shadow-xl hover:scale-[1.02] active:scale-95"
            >
              Guardar y Desplegar
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Proyecto;
