
import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAgentStore } from '../store';
import { webhookClient } from '../lib/api-client';
import AgentTimeline from '../components/agents/AgentTimeline';
import { 
  Mic, 
  Upload, 
  Loader2, 
  CheckCircle2, 
  ChevronRight, 
  MessageSquareText, 
  Phone, 
  PhoneOff, 
  Activity, 
  Database,
  BrainCircuit,
  Terminal,
  Info
} from 'lucide-react';
import { RetellWebClient } from 'retell-client-js-sdk';

const retellWebClient = new RetellWebClient();

const Llamada: React.FC = () => {
  const { agentId } = useParams<{ agentId: string }>();
  const navigate = useNavigate();
  const { agents, updateAgentStatus, notify, user } = useAgentStore();
  
  const [isProcessing, setIsProcessing] = useState(false);
  const [result, setResult] = useState<{ transcription: string, analysis: string } | null>(null);
  const [callStatus, setCallStatus] = useState<'idle' | 'connecting' | 'active' | 'finished'>('idle');
  const [callDuration, setCallDuration] = useState(0);
  const timerRef = useRef<number | null>(null);

  const agent = agents.find(a => a.id === agentId);

  useEffect(() => {
    if (callStatus === 'active') {
      timerRef.current = window.setInterval(() => {
        setCallDuration(prev => prev + 1);
      }, 1000);
    } else {
      if (timerRef.current) window.clearInterval(timerRef.current);
    }
    return () => { if (timerRef.current) window.clearInterval(timerRef.current); };
  }, [callStatus]);

  useEffect(() => {
    retellWebClient.on("call_started", () => {
      setCallStatus('active');
      notify("Conexión de voz exitosa.", "success");
    });

    retellWebClient.on("call_ended", () => {
      setCallStatus('finished');
      handleCallCompletion();
    });

    retellWebClient.on("error", (error) => {
      console.error("Retell SDK Error:", error);
      notify("Error en la transmisión de audio.", "error");
      setCallStatus('idle');
    });
  }, []);

  // Helper to parse scraping data strictly for the context
  const parseScrapingData = (rawData: string | undefined) => {
    if (!rawData) return { error: "No scraping data available" };
    // Simple heuristic to extract key-values from the mocked scraping string format
    // In a real app, this would likely already be a structured object in the DB.
    const sections = rawData.split('>>>');
    return {
      raw_summary: rawData.substring(0, 500) + "...", // Fallback
      sections_detected: sections.length
    };
  };

  const startLiveCall = async () => {
    if (!agent) return;
    setCallStatus('connecting');
    
    try {
      // CONSTRUCCIÓN DEL CONTEXTO JSON MAESTRO PARA ANA
      // Basado en la especificación: project_info, brief_inicial, discovery_results
      
      const contextJSON = {
        project_info: {
          project_id: agent.id,
          nombre_negocio: agent.config_intake?.business_name || "Negocio sin nombre",
          nombre_cliente: user?.name || "Usuario",
          rubro: agent.config_intake?.sector || "General"
        },
        brief_inicial: {
          formulario: {
            objetivo_principal: agent.config_intake?.description || "Automatización general",
            web_url: agent.config_intake?.website_url
          },
          web_scraping: parseScrapingData(agent.scraping_data)
        },
        discovery_results: {
          insights_clave: agent.insights || ["No hay insights registrados"],
          // En un caso real, aquí irían los objetos estructurados de top_productos, buyer_persona, etc.
          // Mapeamos los insights disponibles al formato esperado por el prompt si es posible
          resumen_hallazgos: (agent.insights || []).join(". ")
        }
      };

      // Llamada al backend simulado (api-client.ts) que inyectará este JSON en el Prompt de Ana
      const data = await webhookClient.createRetellCall(contextJSON);
      
      if (!data.access_token) throw new Error("Token de acceso no disponible.");
      
      // Iniciar llamada con el token retornado
      await retellWebClient.startCall({ accessToken: data.access_token });

    } catch (err: any) {
      notify(err.message || "Error al conectar con Retell AI.", "error");
      setCallStatus('idle');
    }
  };

  const stopCall = () => {
    retellWebClient.stopCall();
    setCallStatus('finished');
  };

  const handleCallCompletion = async () => {
    if (isProcessing) return;
    setIsProcessing(true);
    try {
      const response = await webhookClient.processCall(agentId!);
      setResult(response);
      notify("Análisis de Sofía recibido.", "success");
    } catch (err: any) {
      notify("Error al recuperar el análisis.", "error");
    } finally {
      setIsProcessing(false);
    }
  };

  const nextPhase = () => {
    updateAgentStatus(agentId!, 'testing', 5);
    navigate(`/${agentId}/testing`);
  };

  const formatDuration = (s: number) => {
    const mins = Math.floor(s / 60);
    const secs = s % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="max-w-6xl mx-auto p-4 md:p-8 animate-in fade-in duration-500">
      <AgentTimeline currentFase={4} />
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Panel Izquierdo: Control de Llamada */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white border rounded-[2.5rem] p-6 md:p-10 shadow-sm overflow-hidden relative">
            <div className="flex flex-col md:flex-row items-center justify-between mb-10 gap-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center text-white shadow-xl shadow-blue-100">
                   <Mic size={24} />
                </div>
                <div>
                  <h2 className="text-xl md:text-2xl font-black text-gray-900 leading-none">Roleplay con Ana</h2>
                  <p className="text-sm text-gray-400 mt-1 font-medium">Diseño PVA en Tiempo Real</p>
                </div>
              </div>
              <div className="bg-green-50 text-green-700 px-4 py-2 rounded-xl text-[10px] font-black flex items-center gap-2 border border-green-100 uppercase tracking-widest">
                <Database size={12} />
                Contexto Inyectado
              </div>
            </div>
            
            {!result && (
              <div className="flex flex-col items-center justify-center min-h-[400px]">
                {callStatus === 'idle' ? (
                  <div className="w-full max-w-md text-center">
                    <div className="w-24 h-24 bg-blue-50 text-blue-600 rounded-[2rem] flex items-center justify-center mx-auto mb-8 shadow-inner relative group cursor-pointer hover:scale-110 transition-transform">
                      <div className="absolute inset-0 bg-blue-400 rounded-[2rem] animate-ping opacity-20"></div>
                      <Phone size={44} />
                    </div>
                    <h3 className="text-2xl font-black text-gray-900 mb-3 tracking-tight">Iniciar Sesión PVA</h3>
                    <p className="text-gray-500 mb-10 leading-relaxed font-medium">
                      Ana llamará a tu navegador para co-diseñar los 7 bloques del proceso de venta basándose en los datos de <strong>{agent?.config_intake?.business_name}</strong>.
                    </p>
                    <button 
                      onClick={startLiveCall}
                      className="w-full bg-blue-600 text-white py-5 rounded-2xl font-black hover:bg-blue-700 transition-all shadow-2xl shadow-blue-200 flex items-center justify-center gap-3 text-lg active:scale-95"
                    >
                      Hablar con Ana
                    </button>
                  </div>
                ) : callStatus === 'connecting' ? (
                  <div className="text-center">
                    <div className="relative mb-8 flex justify-center">
                       <Loader2 className="animate-spin text-blue-600" size={64} />
                       <BrainCircuit size={24} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-blue-400" />
                    </div>
                    <p className="text-xl font-bold text-gray-800">Cargando Contexto...</p>
                    <p className="text-sm text-gray-400 mt-2">Inyectando Brief, Scraping y Discovery en el LLM...</p>
                  </div>
                ) : (
                  <div className="w-full text-center text-white bg-blue-600 rounded-[2.5rem] p-12 shadow-2xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-8 opacity-10">
                       <Activity size={180} />
                    </div>
                    <div className="relative z-10">
                      <div className="w-32 h-32 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-10 backdrop-blur-md">
                        <Activity size={60} className="animate-pulse" />
                      </div>
                      <p className="text-blue-200 font-bold uppercase tracking-[0.2em] text-xs mb-3">Conexión de Voz Activa</p>
                      <p className="text-7xl font-black mb-12 tracking-tighter">{formatDuration(callDuration)}</p>
                      <button 
                        onClick={stopCall}
                        className="w-full max-w-xs bg-red-500 text-white py-5 rounded-2xl font-black hover:bg-red-600 transition-all shadow-xl shadow-red-900/20 flex items-center justify-center gap-3 mx-auto"
                      >
                        <PhoneOff size={20} />
                        Terminar y Generar PVA
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}

            {result && (
              <div className="space-y-8 animate-in slide-in-from-bottom-6 duration-700">
                <div className="bg-gray-50 border border-gray-200 p-8 rounded-[2rem]">
                  <h3 className="font-bold text-gray-900 mb-6 flex items-center gap-3 text-xl">
                    <MessageSquareText size={24} className="text-blue-600" />
                    Resumen de Ana
                  </h3>
                  <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm text-gray-700 italic leading-relaxed">
                    "{result.transcription}"
                  </div>
                </div>
                
                <div className="bg-white border p-10 rounded-[2rem] shadow-sm border-gray-100">
                  <h3 className="font-bold text-gray-900 mb-8 flex items-center gap-3 text-2xl">
                    <CheckCircle2 size={32} className="text-green-500" />
                    PVA Generado
                  </h3>
                  <div className="p-6 bg-blue-50 rounded-2xl border-l-4 border-blue-500">
                    <p className="text-sm font-bold text-blue-600 uppercase tracking-widest mb-2">Estructura Validada</p>
                    <p className="text-lg text-gray-800 font-bold leading-relaxed">
                      {result.analysis}
                    </p>
                  </div>
                </div>

                <button 
                  onClick={nextPhase}
                  className="w-full bg-blue-600 text-white py-6 rounded-2xl font-black hover:bg-blue-700 transition-all flex items-center justify-center gap-3 shadow-2xl shadow-blue-200 text-lg"
                >
                  Confirmar y Pasar a Testing
                  <ChevronRight size={24} />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Panel Derecho: Consola de Datos */}
        <div className="space-y-6">
          <div className="bg-gray-950 text-white rounded-[2.5rem] p-8 shadow-2xl relative overflow-hidden border border-white/5 h-full flex flex-col">
            <div className="flex items-center gap-3 mb-8 text-blue-400 font-bold text-xs uppercase tracking-[0.3em]">
               <Terminal size={18} />
               Payload de Contexto (JSON)
            </div>
            
            <div className="flex-1 space-y-6 font-mono text-xs overflow-y-auto pr-2 scrollbar-hide">
              <div className="p-4 bg-white/5 rounded-2xl border border-white/10 group hover:bg-white/10 transition-colors">
                <p className="text-blue-400 mb-2 flex items-center gap-2">
                   <Info size={12} />
                   [project_info]
                </p>
                <div className="text-gray-300 leading-relaxed font-bold break-words">
                  {JSON.stringify({
                     id: agent?.id,
                     negocio: agent?.config_intake?.business_name,
                     rubro: agent?.config_intake?.sector
                  }, null, 2)}
                </div>
              </div>

              <div className="p-4 bg-white/5 rounded-2xl border border-white/10 group hover:bg-white/10 transition-colors">
                <p className="text-blue-400 mb-2 flex items-center gap-2">
                   <Info size={12} />
                   [brief_inicial]
                </p>
                <div className="text-[10px] text-gray-400 bg-black/40 p-3 rounded-lg border border-white/5 leading-relaxed break-words">
                  {agent?.config_intake?.description ? `"${agent.config_intake.description.substring(0, 100)}..."` : "No description"}
                </div>
              </div>

               <div className="p-4 bg-white/5 rounded-2xl border border-white/10 group hover:bg-white/10 transition-colors">
                <p className="text-blue-400 mb-2 flex items-center gap-2">
                   <Info size={12} />
                   [discovery_results]
                </p>
                <div className="text-[10px] text-gray-400 bg-black/40 p-3 rounded-lg border border-white/5 leading-relaxed break-words">
                   {(agent?.insights || []).length} insights cargados.
                </div>
              </div>
            </div>
            <div className="mt-8 pt-6 border-t border-white/10 text-center">
              <p className="text-[9px] text-gray-500 font-bold uppercase tracking-widest">Ana Agent v3.0 • Inyección Dinámica</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Llamada;
