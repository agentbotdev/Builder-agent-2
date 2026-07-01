
import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAgentStore } from '../store';
import { webhookClient } from '../lib/api-client';
import { 
  downloadFile, 
  generateBriefInitial,
  generateDiscoveryResults,
  generatePVA7Bloques,
  generateTestingFeedback,
  generateParametrizationMaster,
  generateDossier,
  generateMasterJSON
} from '../lib/download-utils';
import AgentTimeline from '../components/agents/AgentTimeline';
import { 
  Rocket, 
  ExternalLink, 
  Copy, 
  Send, 
  Loader2,
  X,
  FileText,
  Box,
  Workflow,
  Cpu,
  FileCheck,
  ClipboardList,
  ShieldCheck,
  Globe,
  MessageCircle,
  Phone,
  Archive,
  FileJson
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface TestLog {
  role: 'user' | 'agent' | 'system';
  content: string;
}

const Produccion: React.FC = () => {
  const { agentId } = useParams<{ agentId: string }>();
  const navigate = useNavigate();
  const { agents, updateAgentStatus, notify } = useAgentStore();
  
  const [isDeploying, setIsDeploying] = useState(false);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [testMessage, setTestMessage] = useState('');
  const [logs, setLogs] = useState<TestLog[]>([
    { role: 'system', content: '[SYSTEM] Inicializando entorno de producción...' },
    { role: 'system', content: '[SYSTEM] Cargando configuración maestra...' }
  ]);
  
  // State for public URLs after deployment
  const [publicUrls, setPublicUrls] = useState<{web: string, api: string, voice: string} | null>(null);
  
  const terminalRef = useRef<HTMLDivElement>(null);
  const agent = agents.find(a => a.id === agentId);

  useEffect(() => {
    if (agent?.status === 'produccion') {
      setPublicUrls({
        web: `https://chat.agentbot.ai/${agentId}`,
        api: `https://api.agentbot.ai/v1/agents/${agentId}`,
        voice: `+54 9 11 4455-6677`
      });
    }
  }, [agent, agentId]);

  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [logs]);

  const handleDeploy = async () => {
    setShowConfirmModal(false);
    setIsDeploying(true);
    try {
      // Simulate deployment steps
      setLogs(prev => [...prev, { role: 'system', content: '[DEPLOY] Compilando 5 documentos maestros...' }]);
      await new Promise(r => setTimeout(r, 1000));
      setLogs(prev => [...prev, { role: 'system', content: '[DEPLOY] Provisioning containers (Kubernetes)...' }]);
      await new Promise(r => setTimeout(r, 1000));
      setLogs(prev => [...prev, { role: 'system', content: '[DEPLOY] Validando integridad de datos...' }]);
      await new Promise(r => setTimeout(r, 800));
      
      updateAgentStatus(agentId!, 'produccion', 7);
      
      const urls = {
        web: `https://chat.agentbot.ai/${agentId}`,
        api: `https://api.agentbot.ai/v1/agents/${agentId}`,
        voice: `+54 9 11 4455-6677`
      };
      setPublicUrls(urls);

      // Trigger Confetti
      const duration = 3000;
      const end = Date.now() + duration;

      (function frame() {
        confetti({
          particleCount: 7,
          angle: 60,
          spread: 55,
          origin: { x: 0 },
          colors: ['#4f46e5', '#10b981', '#ffffff']
        });
        confetti({
          particleCount: 7,
          angle: 120,
          spread: 55,
          origin: { x: 1 },
          colors: ['#4f46e5', '#10b981', '#ffffff']
        });

        if (Date.now() < end) {
          requestAnimationFrame(frame);
        }
      }());
      
      setLogs(prev => [
        ...prev, 
        { role: 'system', content: '[SUCCESS] Agente desplegado en Nodo Principal.' },
        { role: 'system', content: '[INFO] Endpoint activo y escuchando.' }
      ]);
      notify("Despliegue exitoso. Agente en línea.", "success");
    } catch (error: any) {
      notify("Error en el despliegue.", "error");
    } finally {
      setIsDeploying(false);
    }
  };

  const handleTestMessage = async () => {
    if (!testMessage.trim()) return;
    const currentInput = testMessage;
    setTestMessage('');
    setLogs(prev => [...prev, { role: 'user', content: currentInput }]);

    try {
      const response = await webhookClient.testAgent(agentId!, currentInput);
      setLogs(prev => [...prev, { role: 'agent', content: response.text }]);
    } catch (error: any) {
      setLogs(prev => [...prev, { role: 'system', content: '[ERROR] Timeout de respuesta.' }]);
    }
  };

  const handleDownloadMasterJSON = () => {
    if (!agent) return;
    const jsonContent = JSON.stringify(generateMasterJSON(agent), null, 2);
    downloadFile(jsonContent, { fileName: `CONFIG_MASTER_${agent.nombre}`, extension: 'json' });
    notify("Configuración JSON descargada", "success");
  };

  const handleDownloadDossier = () => {
    if (!agent) return;
    downloadFile(generateDossier(agent), { fileName: `DOSSIER_COMPLETO_${agent.nombre}`, extension: 'md' });
    notify("Dossier completo descargado", "success");
  };

  // Mapped to the PDF requirements
  const documents = [
    {
      id: 'doc1',
      name: 'BRIEF_INICIAL.md',
      label: 'Fase 1: Contexto & Scraping',
      icon: ClipboardList,
      color: 'bg-blue-50 text-blue-600',
      action: () => downloadFile(generateBriefInitial(agent!), { fileName: `BRIEF_${agent?.nombre}`, extension: 'md' })
    },
    {
      id: 'doc2',
      name: 'DISCOVERY_RESULTS.md',
      label: 'Fase 2: Análisis Profundo',
      icon: FileText,
      color: 'bg-purple-50 text-purple-600',
      action: () => downloadFile(generateDiscoveryResults(agent!), { fileName: `DISCOVERY_${agent?.nombre}`, extension: 'md' })
    },
    {
      id: 'doc3',
      name: 'PVA_7BLOQUES.md',
      label: 'Fase 3: Proceso de Venta',
      icon: Workflow,
      color: 'bg-indigo-50 text-indigo-600',
      action: () => downloadFile(generatePVA7Bloques(agent!), { fileName: `PVA_${agent?.nombre}`, extension: 'md' })
    },
    {
      id: 'doc4',
      name: 'TESTING_FEEDBACK.md',
      label: 'Fase 5: QA & Reportes',
      icon: FileCheck,
      color: 'bg-pink-50 text-pink-600',
      action: () => downloadFile(generateTestingFeedback(agent!), { fileName: `TESTING_${agent?.nombre}`, extension: 'md' })
    },
    {
      id: 'doc5',
      name: 'PARAMETRIZACION_COMPLETA.md',
      label: '⭐ DOCUMENTO MAESTRO',
      icon: ShieldCheck,
      color: 'bg-emerald-50 text-emerald-600 border-emerald-200 border',
      action: () => downloadFile(generateParametrizationMaster(agent!), { fileName: `MAESTRO_${agent?.nombre}`, extension: 'md' })
    },
    {
        id: 'doc6',
        name: 'DOSSIER_COMPLETO.md',
        label: '📚 RECOPILACIÓN TOTAL',
        icon: Archive,
        color: 'bg-slate-800 text-white border-slate-600 border',
        action: handleDownloadDossier
    },
    {
        id: 'doc7',
        name: 'config_master.json',
        label: '⚙️ CONFIG JSON',
        icon: FileJson,
        color: 'bg-orange-50 text-orange-600 border-orange-200 border',
        action: handleDownloadMasterJSON
    }
  ];

  if (!agent) return <div className="p-8 text-center font-bold text-gray-500">Cargando...</div>;

  return (
    <div className="max-w-7xl mx-auto p-4 md:p-8 animate-in fade-in duration-700 relative">
      <AgentTimeline currentFase={7} />

      {/* MODAL DE CONFIRMACIÓN */}
      {showConfirmModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-gray-950/80 backdrop-blur-xl animate-in fade-in duration-200">
          <div className="bg-white rounded-[2.5rem] p-8 md:p-12 max-w-md w-full shadow-2xl border border-gray-100 animate-in zoom-in-95 duration-300">
            <div className="flex justify-between items-start mb-8">
              <div className="w-16 h-16 bg-indigo-100 text-indigo-600 rounded-[1.5rem] flex items-center justify-center shadow-lg shadow-indigo-100">
                <Rocket size={32} />
              </div>
              <button onClick={() => setShowConfirmModal(false)} className="p-2 hover:bg-gray-100 rounded-2xl text-gray-400 transition-colors">
                <X size={24} />
              </button>
            </div>
            <h3 className="text-2xl md:text-3xl font-black text-gray-900 mb-4 tracking-tight leading-tight">
              ¿Desplegar a Producción?
            </h3>
            <p className="text-gray-500 mb-10 font-medium leading-relaxed text-base md:text-lg">
              Estás a punto de activar al agente <strong>{agent.nombre}</strong>. Esto generará las URLs públicas y consumirá créditos de despliegue.
            </p>
            <div className="space-y-3">
              <button 
                onClick={handleDeploy} 
                className="w-full bg-indigo-600 text-white py-5 rounded-[1.5rem] font-black hover:bg-indigo-700 shadow-2xl shadow-indigo-200 active:scale-95 transition-all flex items-center justify-center gap-3 text-lg"
              >
                <Rocket size={24} /> Sí, Activar Agente
              </button>
              <button 
                onClick={() => setShowConfirmModal(false)}
                className="w-full bg-white text-gray-500 py-4 rounded-[1.5rem] font-bold hover:bg-gray-50 border border-gray-100 transition-all"
              >
                Cancelar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ESTADO INICIAL: BOTÓN DE ACTIVACIÓN */}
      {agent.status !== 'produccion' ? (
        <div className="bg-white border border-gray-100 rounded-[3rem] p-10 md:p-24 text-center shadow-sm max-w-4xl mx-auto custom-shadow mt-4 md:mt-10">
          <div className="w-24 h-24 md:w-32 md:h-32 bg-indigo-50 text-indigo-600 rounded-[2.5rem] flex items-center justify-center mx-auto mb-8 md:mb-12 shadow-inner">
            <Box size={48} className="md:w-14 md:h-14 animate-float" />
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-gray-900 mb-6 tracking-tighter">Entrega de Proyecto</h1>
          <p className="text-gray-400 mb-10 md:mb-14 text-lg md:text-xl font-medium max-w-2xl mx-auto leading-relaxed">
            Has completado las 6 fases de validación. Genera el paquete de entrega final y obtén los enlaces públicos.
          </p>
          <button 
            onClick={() => setShowConfirmModal(true)} 
            disabled={isDeploying} 
            className="w-full md:w-auto bg-indigo-600 text-white px-10 md:px-16 py-6 md:py-7 rounded-[2rem] font-black hover:bg-indigo-700 shadow-2xl shadow-indigo-200 flex items-center justify-center gap-4 mx-auto text-xl md:text-2xl active:scale-95 transition-all group"
          >
            {isDeploying ? <Loader2 className="animate-spin" size={32} /> : <Rocket size={32} className="group-hover:rotate-12 transition-transform" />}
            {isDeploying ? 'Empaquetando...' : 'Activar Agente'}
          </button>
        </div>
      ) : (
        /* ESTADO FINAL: DASHBOARD DE PRODUCCIÓN */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 h-auto lg:h-[calc(100vh-140px)]">
          
          {/* COLUMNA IZQUIERDA: RECURSOS Y URLS */}
          <div className="lg:col-span-8 flex flex-col gap-6 h-full">
            
            {/* 1. TARJETA DE ENDPOINTS PÚBLICOS */}
            {publicUrls && (
              <div className="bg-gradient-to-r from-indigo-900 to-indigo-800 text-white rounded-[2.5rem] p-8 shadow-2xl relative overflow-hidden animate-in slide-in-from-top-4 duration-700">
                <div className="absolute top-0 right-0 p-6 opacity-10">
                  <Globe size={180} />
                </div>
                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-2 bg-white/10 rounded-xl backdrop-blur-md">
                      <Globe size={24} className="text-emerald-400" />
                    </div>
                    <h2 className="text-2xl font-black tracking-tight">Endpoints Públicos</h2>
                    <span className="bg-emerald-500 text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest ml-auto animate-pulse">
                      Live
                    </span>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                     <div className="bg-white/10 border border-white/5 p-4 rounded-2xl backdrop-blur-sm">
                        <div className="flex items-center gap-2 text-indigo-200 mb-2 text-xs font-bold uppercase tracking-widest">
                           <MessageCircle size={14} /> Web Chat
                        </div>
                        <div className="flex items-center justify-between gap-2 bg-black/20 p-3 rounded-xl">
                           <code className="text-xs truncate text-white/90">{publicUrls.web}</code>
                           <button onClick={() => { navigator.clipboard.writeText(publicUrls.web); notify("Copiado!", "success"); }} className="hover:text-white text-white/50"><Copy size={14} /></button>
                        </div>
                     </div>
                     <div className="bg-white/10 border border-white/5 p-4 rounded-2xl backdrop-blur-sm">
                        <div className="flex items-center gap-2 text-indigo-200 mb-2 text-xs font-bold uppercase tracking-widest">
                           <Phone size={14} /> Voz (Twilio/Retell)
                        </div>
                        <div className="flex items-center justify-between gap-2 bg-black/20 p-3 rounded-xl">
                           <code className="text-xs truncate text-white/90">{publicUrls.voice}</code>
                           <button onClick={() => { navigator.clipboard.writeText(publicUrls.voice); notify("Copiado!", "success"); }} className="hover:text-white text-white/50"><Copy size={14} /></button>
                        </div>
                     </div>
                  </div>
                </div>
              </div>
            )}

            {/* 2. BÓVEDA DE DOCUMENTOS */}
            <div className="bg-white border border-gray-100 rounded-[2.5rem] p-6 md:p-8 shadow-sm flex-1 flex flex-col custom-shadow">
              <div className="flex items-center justify-between mb-6 md:mb-8">
                <div>
                  <h2 className="text-xl md:text-2xl font-black text-gray-900 flex items-center gap-3">
                    <Box className="text-indigo-600" size={28} />
                    Documentación
                  </h2>
                  <p className="text-gray-400 text-xs md:text-sm font-medium mt-1">Paquete de entrega v1.0 • Generado automáticamente</p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 overflow-y-auto max-h-[400px] md:max-h-none scrollbar-hide">
                {documents.map((doc) => (
                  <button 
                    key={doc.id}
                    onClick={doc.action}
                    className={`group relative flex items-start gap-4 p-4 md:p-5 rounded-3xl border transition-all text-left active:scale-[0.98] ${doc.id === 'doc5' ? 'bg-emerald-50/30 border-emerald-100 hover:bg-emerald-50' : 'bg-gray-50/50 border-gray-100 hover:bg-white hover:shadow-lg hover:border-indigo-100'}`}
                  >
                    <div className={`w-10 h-10 md:w-12 md:h-12 rounded-2xl flex items-center justify-center flex-shrink-0 ${doc.color} shadow-sm group-hover:scale-110 transition-transform`}>
                      <doc.icon size={20} className="md:w-6 md:h-6" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start">
                        <h4 className="font-extrabold text-gray-900 group-hover:text-indigo-600 transition-colors text-base md:text-lg truncate pr-2">{doc.name}</h4>
                        <div className="flex-shrink-0 flex items-center gap-1 text-[10px] font-bold text-gray-400 uppercase tracking-wider group-hover:text-indigo-500 bg-white px-2 py-1 rounded-lg">
                          <span className="hidden md:inline">Descargar</span> <ExternalLink size={10} />
                        </div>
                      </div>
                      <p className="text-xs text-gray-500 font-bold uppercase tracking-widest mt-1 truncate">{doc.label}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* COLUMNA DERECHA: LIVE MONITOR */}
          <div className="lg:col-span-4 h-[500px] lg:h-full">
            <div className="bg-gray-950 rounded-[2.5rem] overflow-hidden flex flex-col h-full shadow-2xl border border-white/5">
               <div className="p-6 bg-white/5 border-b border-white/5 flex items-center justify-between backdrop-blur-md">
                  <div className="flex items-center gap-3">
                     <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
                     <span className="text-[10px] text-gray-400 font-mono font-black uppercase tracking-[0.2em]">Producción</span>
                  </div>
                  <Cpu size={16} className="text-gray-600" />
               </div>
               
               <div ref={terminalRef} className="flex-1 overflow-y-auto p-6 font-mono text-[11px] space-y-4 scrollbar-hide">
                  {logs.map((log, i) => (
                    <div key={i} className="animate-in slide-in-from-left-2 duration-300">
                      {log.role === 'system' && <p className="text-indigo-400/50 italic border-l-2 border-indigo-500/20 pl-2">{log.content}</p>}
                      {log.role === 'user' && (
                        <div className="flex flex-col items-end gap-1 my-2">
                          <span className="text-emerald-500 font-bold text-[9px] uppercase">Input</span>
                          <span className="bg-emerald-500/10 text-emerald-200 px-3 py-2 rounded-xl rounded-tr-none border border-emerald-500/20">{log.content}</span>
                        </div>
                      )}
                      {log.role === 'agent' && (
                        <div className="flex flex-col items-start gap-1 my-2">
                          <span className="text-indigo-500 font-bold text-[9px] uppercase">Output</span>
                          <div className="bg-white/5 text-gray-300 px-3 py-2 rounded-xl rounded-tl-none border border-white/10 shadow-lg">
                            {log.content}
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
               </div>

               <div className="p-4 bg-white/5 border-t border-white/5">
                  <div className="relative">
                    <input 
                      type="text" 
                      placeholder="Ping production node..."
                      className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 outline-none text-white text-xs font-mono focus:border-indigo-500/50 transition-all placeholder-gray-700"
                      value={testMessage}
                      onChange={e => setTestMessage(e.target.value)}
                      onKeyDown={e => e.key === 'Enter' && handleTestMessage()}
                    />
                    <button onClick={handleTestMessage} className="absolute right-3 top-1/2 -translate-y-1/2 text-indigo-500 hover:text-indigo-400 p-2">
                      <Send size={16} />
                    </button>
                  </div>
               </div>
            </div>
          </div>

        </div>
      )}
    </div>
  );
};

export default Produccion;
