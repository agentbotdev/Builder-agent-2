
import React, { useState } from 'react';
import { useAgentStore } from '../store';
import { 
  FileText, 
  Download, 
  Search, 
  Box, 
  ChevronRight, 
  Workflow, 
  ShieldCheck, 
  FileCheck,
  ClipboardList,
  Code,
  Eye,
  Copy,
  Terminal,
  Server,
  Mic,
  Play,
  Wrench,
  Puzzle,
  Settings
} from 'lucide-react';
import { 
  downloadFile,
  generateBriefInitial,
  generateDiscoveryResults,
  generatePVA7Bloques,
  generateTestingFeedback,
  generateParametrizationMaster,
  generateMasterJSON
} from '../lib/download-utils';

type ViewMode = 'docs' | 'config' | 'api' | 'voices' | 'tools';

const Components: React.FC = () => {
  const { agents, notify, voices, tools } = useAgentStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedAgentId, setSelectedAgentId] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<ViewMode>('docs');

  const filteredAgents = agents.filter(a => 
    a.nombre.toLowerCase().includes(searchTerm.toLowerCase()) || 
    a.id.includes(searchTerm)
  );

  const selectedAgent = agents.find(a => a.id === selectedAgentId);

  // Available documents configuration
  const availableDocs = [
    {
      id: 'brief',
      title: 'Brief Inicial',
      desc: 'Contexto y Scraping',
      icon: ClipboardList,
      color: 'bg-blue-50 text-blue-600',
      generator: generateBriefInitial,
      fileName: 'BRIEF_INICIAL'
    },
    {
      id: 'discovery',
      title: 'Discovery Results',
      desc: 'Análisis Profundo',
      icon: FileText,
      color: 'bg-purple-50 text-purple-600',
      generator: generateDiscoveryResults,
      fileName: 'DISCOVERY_RESULTS'
    },
    {
      id: 'pva',
      title: 'Proceso PVA',
      desc: 'Guion de 7 Bloques',
      icon: Workflow,
      color: 'bg-indigo-50 text-indigo-600',
      generator: generatePVA7Bloques,
      fileName: 'PVA_7BLOQUES'
    },
    {
      id: 'testing',
      title: 'QA Feedback',
      desc: 'Reporte de Testing',
      icon: FileCheck,
      color: 'bg-pink-50 text-pink-600',
      generator: generateTestingFeedback,
      fileName: 'TESTING_FEEDBACK'
    },
    {
      id: 'master',
      title: 'Documento Maestro',
      desc: 'Parametrización Completa',
      icon: ShieldCheck,
      color: 'bg-emerald-50 text-emerald-600 border border-emerald-200',
      generator: generateParametrizationMaster,
      fileName: 'PARAMETRIZACION_COMPLETA'
    }
  ];

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    notify("Copiado al portapapeles", "success");
  };

  const getCurlSnippet = (agentId: string) => `curl -X POST https://api.agentbot.ai/v1/agents/${agentId}/chat \\
  -H "Authorization: Bearer sk-live_..." \\
  -H "Content-Type: application/json" \\
  -d '{
    "message": "Hola, quiero información sobre precios",
    "session_id": "sess_12345"
  }'`;

  return (
    <div className="max-w-7xl mx-auto animate-in fade-in duration-500 pb-10">
      <div className="mb-10">
        <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight leading-none mb-4">Librería de Componentes</h1>
        <p className="text-slate-400 font-medium text-lg">Accede, descarga y conecta todos los recursos generados para tus agentes.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 h-[calc(100vh-250px)] min-h-[600px]">
        
        {/* Left Panel: Agent List */}
        <div className="lg:col-span-4 bg-white border border-slate-100 rounded-[2.5rem] p-6 shadow-sm flex flex-col overflow-hidden">
          <div className="relative mb-6">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" />
            <input 
              type="text" 
              placeholder="Buscar agente..." 
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="w-full bg-slate-50 border border-slate-100 rounded-2xl pl-12 pr-4 py-3 text-sm outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all"
            />
          </div>

          <div className="flex-1 overflow-y-auto space-y-2 pr-2 scrollbar-hide">
            {filteredAgents.map(agent => (
              <div 
                key={agent.id}
                onClick={() => setSelectedAgentId(agent.id)}
                className={`p-4 rounded-2xl cursor-pointer transition-all border group ${
                  selectedAgentId === agent.id 
                    ? 'bg-indigo-50 border-indigo-200 shadow-sm' 
                    : 'bg-white border-transparent hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold shadow-sm transition-colors ${selectedAgentId === agent.id ? 'bg-indigo-600' : 'bg-slate-300 group-hover:bg-slate-400'}`}>
                    {agent.nombre.substring(0,2).toUpperCase()}
                  </div>
                  <div className="flex-1 overflow-hidden">
                    <h4 className={`font-bold truncate ${selectedAgentId === agent.id ? 'text-indigo-900' : 'text-slate-700'}`}>
                      {agent.nombre}
                    </h4>
                    <p className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">
                      Fase {agent.fase_actual}/7
                    </p>
                  </div>
                  {selectedAgentId === agent.id && <ChevronRight size={16} className="text-indigo-400" />}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Panel: Resources Grid */}
        <div className="lg:col-span-8">
          {selectedAgent ? (
            <div className="bg-white border border-slate-100 rounded-[2.5rem] p-8 h-full shadow-sm flex flex-col custom-shadow overflow-hidden">
              
              {/* Header */}
              <div className="flex flex-col md:flex-row md:items-center gap-6 mb-8 pb-8 border-b border-slate-50">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-slate-900 rounded-[1.5rem] flex items-center justify-center text-white shadow-xl">
                    <Box size={32} />
                  </div>
                  <div>
                    <h2 className="text-2xl font-black text-slate-900">{selectedAgent.nombre}</h2>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-xs font-bold text-slate-400 bg-slate-100 px-2 py-0.5 rounded">ID: {selectedAgent.id}</span>
                      <span className={`text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded border ${
                        selectedAgent.status === 'produccion' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 'bg-amber-50 text-amber-600 border-amber-100'
                      }`}>
                        {selectedAgent.status.replace('_', ' ')}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Tabs */}
                <div className="ml-auto flex bg-slate-100 p-1 rounded-xl gap-1 overflow-x-auto">
                   <button 
                    onClick={() => setViewMode('docs')}
                    className={`px-3 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-2 whitespace-nowrap ${viewMode === 'docs' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                   >
                     <FileText size={14} /> Docs
                   </button>
                   <button 
                    onClick={() => setViewMode('config')}
                    className={`px-3 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-2 whitespace-nowrap ${viewMode === 'config' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                   >
                     <Settings size={14} /> Config
                   </button>
                   <button 
                    onClick={() => setViewMode('voices')}
                    className={`px-3 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-2 whitespace-nowrap ${viewMode === 'voices' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                   >
                     <Mic size={14} /> Voices
                   </button>
                   <button 
                    onClick={() => setViewMode('tools')}
                    className={`px-3 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-2 whitespace-nowrap ${viewMode === 'tools' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                   >
                     <Wrench size={14} /> Tools
                   </button>
                   <button 
                    onClick={() => setViewMode('api')}
                    className={`px-3 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-2 whitespace-nowrap ${viewMode === 'api' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                   >
                     <Terminal size={14} /> API
                   </button>
                </div>
              </div>

              {/* View Content */}
              <div className="flex-1 overflow-y-auto pr-2 scrollbar-hide">
                
                {/* --- VIEW: DOCS --- */}
                {viewMode === 'docs' && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 animate-in fade-in duration-300">
                    {availableDocs.map((doc) => (
                      <div key={doc.id} className="group relative p-5 rounded-[2rem] border border-slate-100 bg-slate-50/50 hover:bg-white hover:shadow-xl hover:border-indigo-100 transition-all duration-300 flex flex-col">
                        <div className="flex items-start justify-between mb-4">
                          <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${doc.color} shadow-sm group-hover:scale-110 transition-transform`}>
                            <doc.icon size={24} />
                          </div>
                          <div className="flex gap-2">
                            <button 
                              onClick={() => {
                                const content = doc.generator(selectedAgent);
                                notify("Previsualización no disponible en esta vista (descargar para ver)", "info");
                              }}
                              className="p-2 bg-white text-slate-400 rounded-xl hover:text-indigo-600 hover:bg-indigo-50 transition-colors shadow-sm border border-slate-100"
                              title="Previsualizar"
                            >
                              <Eye size={18} />
                            </button>
                            <button 
                              onClick={() => downloadFile(doc.generator(selectedAgent), { fileName: `${doc.fileName}_${selectedAgent.nombre}`, extension: 'md' })}
                              className="p-2 bg-white text-slate-400 rounded-xl hover:text-emerald-600 hover:bg-emerald-50 transition-colors shadow-sm border border-slate-100"
                              title="Descargar Markdown"
                            >
                              <Download size={18} />
                            </button>
                          </div>
                        </div>
                        
                        <h3 className="font-extrabold text-slate-900 text-lg mb-1 group-hover:text-indigo-600 transition-colors">
                          {doc.title}
                        </h3>
                        <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mb-4">
                          {doc.desc}
                        </p>
                        
                        <div className="mt-auto w-full bg-slate-100 h-1 rounded-full overflow-hidden">
                          <div className="h-full bg-indigo-500 w-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* --- VIEW: VOICES --- */}
                {viewMode === 'voices' && (
                   <div className="space-y-4 animate-in fade-in duration-300">
                      <div className="flex items-center gap-2 mb-4 text-sm text-slate-500 bg-slate-50 p-3 rounded-xl border border-slate-100">
                         <Mic size={16} />
                         <span>Voces disponibles en el plan de este agente.</span>
                      </div>
                      {voices.map(voice => (
                         <div key={voice.id} className="flex items-center justify-between p-4 bg-white border border-slate-100 rounded-2xl hover:shadow-md transition-all">
                            <div className="flex items-center gap-4">
                               <div className="w-12 h-12 bg-indigo-50 rounded-full flex items-center justify-center text-indigo-600">
                                  <Play size={20} className="ml-1" />
                               </div>
                               <div>
                                  <h4 className="font-bold text-slate-800">{voice.name}</h4>
                                  <div className="flex items-center gap-2 text-xs text-slate-500">
                                     <span className="bg-slate-100 px-2 py-0.5 rounded">{voice.provider}</span>
                                     <span>{voice.accent}</span>
                                     <span>• {voice.gender}</span>
                                  </div>
                               </div>
                            </div>
                            <button className="text-xs font-bold text-indigo-600 bg-indigo-50 px-4 py-2 rounded-xl hover:bg-indigo-100 transition-colors">
                               Usar Voz
                            </button>
                         </div>
                      ))}
                   </div>
                )}

                {/* --- VIEW: TOOLS --- */}
                {viewMode === 'tools' && (
                   <div className="space-y-6 animate-in fade-in duration-300">
                      <div className="flex items-center gap-2 mb-4 text-sm text-slate-500 bg-slate-50 p-3 rounded-xl border border-slate-100">
                         <Puzzle size={16} />
                         <span>Funciones habilitadas para este agente (Function Calling).</span>
                      </div>
                      {tools.map(tool => (
                         <div key={tool.id} className="bg-slate-900 rounded-2xl p-5 relative overflow-hidden">
                            <div className="flex items-center justify-between mb-4">
                               <div className="flex items-center gap-3">
                                  <div className="p-2 bg-indigo-500/20 text-indigo-300 rounded-lg">
                                     <Wrench size={18} />
                                  </div>
                                  <div>
                                     <h4 className="text-white font-bold font-mono">{tool.name}</h4>
                                     <p className="text-slate-400 text-xs">{tool.description}</p>
                                  </div>
                               </div>
                               <span className="text-[10px] uppercase font-bold tracking-widest text-emerald-400 bg-emerald-400/10 px-2 py-1 rounded">{tool.category}</span>
                            </div>
                            <pre className="text-[10px] text-slate-300 font-mono bg-black/30 p-3 rounded-xl overflow-x-auto">
                               {tool.schema}
                            </pre>
                         </div>
                      ))}
                   </div>
                )}

                {/* --- VIEW: CONFIG JSON --- */}
                {viewMode === 'config' && (
                   <div className="bg-slate-900 rounded-2xl p-6 relative group animate-in fade-in duration-300 h-full overflow-hidden flex flex-col">
                      <div className="absolute top-4 right-4 flex gap-2">
                         <button 
                            onClick={() => handleCopy(JSON.stringify(generateMasterJSON(selectedAgent), null, 2))}
                            className="p-2 bg-white/10 hover:bg-white/20 text-white rounded-lg transition-colors"
                         >
                            <Copy size={16} />
                         </button>
                      </div>
                      <div className="flex items-center gap-2 text-slate-400 mb-4 text-xs font-mono border-b border-white/10 pb-4">
                         <div className="w-3 h-3 rounded-full bg-red-500"></div>
                         <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                         <div className="w-3 h-3 rounded-full bg-green-500"></div>
                         <span className="ml-2">master_config.json</span>
                      </div>
                      <pre className="font-mono text-xs text-emerald-300 overflow-auto scrollbar-hide flex-1">
                        {JSON.stringify(generateMasterJSON(selectedAgent), null, 2)}
                      </pre>
                   </div>
                )}

                {/* --- VIEW: API SNIPPETS --- */}
                {viewMode === 'api' && (
                  <div className="space-y-6 animate-in fade-in duration-300">
                     <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6">
                        <h3 className="font-bold text-slate-900 mb-2 flex items-center gap-2">
                           <Server size={18} className="text-indigo-600" /> Endpoint de Chat
                        </h3>
                        <p className="text-slate-500 text-sm mb-4">
                           Utiliza este snippet para integrar el agente en tu backend o probarlo desde terminal.
                        </p>
                        
                        <div className="bg-slate-900 rounded-xl p-4 relative group">
                           <button 
                              onClick={() => handleCopy(getCurlSnippet(selectedAgent.id))}
                              className="absolute top-4 right-4 p-2 bg-white/10 hover:bg-white/20 text-white rounded-lg transition-colors opacity-0 group-hover:opacity-100"
                           >
                              <Copy size={16} />
                           </button>
                           <pre className="font-mono text-xs text-indigo-300 overflow-x-auto whitespace-pre-wrap">
                              {getCurlSnippet(selectedAgent.id)}
                           </pre>
                        </div>
                     </div>

                     <div className="bg-white border border-slate-200 rounded-2xl p-6 flex items-center justify-between hover:border-indigo-200 transition-colors">
                        <div>
                           <h3 className="font-bold text-slate-900 mb-1">Webhook de n8n</h3>
                           <p className="text-slate-500 text-xs">Descargar workflow template para n8n</p>
                        </div>
                        <button className="bg-indigo-50 text-indigo-600 px-4 py-2 rounded-xl text-xs font-bold hover:bg-indigo-100">
                           Descargar JSON
                        </button>
                     </div>
                  </div>
                )}

              </div>
            </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-slate-300 bg-slate-50/50 rounded-[2.5rem] border border-dashed border-slate-200">
              <Box size={64} className="mb-4 opacity-50" />
              <p className="font-bold text-lg">Selecciona un agente para ver sus recursos</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default Components;
