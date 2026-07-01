
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAgentStore } from '../store';
import { webhookClient } from '../lib/api-client';
import AgentTimeline from '../components/agents/AgentTimeline';
import { Globe, Briefcase, FileText, Send, Sparkles, Layout, Loader2, CheckCircle2 } from 'lucide-react';

const Intake: React.FC = () => {
  const { agentId } = useParams<{ agentId: string }>();
  const navigate = useNavigate();
  const { agents, setCurrentAgent, updateAgentStatus, notify } = useAgentStore();
  
  const [formData, setFormData] = useState({
    business_name: '',
    sector: '',
    website_url: '',
    phone: '',
    email: '',
    description: ''
  });

  const [isLoading, setIsLoading] = useState(false);

  const agent = agents.find(a => a.id === agentId);

  useEffect(() => {
    if (agent) setCurrentAgent(agent);
  }, [agent, setCurrentAgent]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      // 1. Execute Intake + Scraping
      const result = await webhookClient.intake({ agent_id: agentId, ...formData });
      
      // 2. Update Status to 'pre-discovery' and save scraped data
      updateAgentStatus(agentId!, 'pre-discovery', 1, { 
        config_intake: {
          business_name: formData.business_name,
          sector: formData.sector,
          website_url: formData.website_url,
          description: formData.description
        },
        scraping_data: result.scraping_data // Save the simulated scraping string
      });
      
      notify("Análisis web completado. Validando datos...", "success");
      
      // 3. Navigate to new PreDiscovery page
      navigate(`/${agentId}/pre-discovery`);

    } catch (err: any) {
      notify(err.message, "error");
    } finally {
      setIsLoading(false);
    }
  };

  if (!agent) return <div className="p-8">Cargando...</div>;

  return (
    <div className="max-w-7xl mx-auto animate-in fade-in duration-500">
      <AgentTimeline currentFase={1} />
      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 bg-white border border-slate-100 rounded-[2.5rem] p-8 md:p-12 custom-shadow">
          <div className="mb-10">
            <h2 className="text-4xl font-black text-slate-900 tracking-tight mb-2">Genética del Negocio</h2>
            <p className="text-slate-400 font-medium">Define los pilares fundamentales que Sofía debe conocer.</p>
          </div>
          
          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-2">Identidad</label>
                <div className="relative group">
                  <Briefcase className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-indigo-600 transition-colors" size={20} />
                  <input 
                    type="text" required placeholder="Nombre Comercial"
                    className="w-full pl-14 pr-6 py-4 rounded-2xl bg-slate-50 border border-slate-100 outline-none focus:ring-4 focus:ring-indigo-500/5 focus:border-indigo-200 transition-all text-slate-900 font-bold"
                    value={formData.business_name}
                    onChange={e => setFormData({...formData, business_name: e.target.value})}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-2">Vertical de Mercado</label>
                <select 
                  className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-100 outline-none focus:ring-4 focus:ring-indigo-500/5 focus:border-indigo-200 transition-all text-slate-900 font-bold appearance-none cursor-pointer"
                  value={formData.sector}
                  onChange={e => setFormData({...formData, sector: e.target.value})}
                >
                  <option value="">Selecciona sector</option>
                  <option value="ecommerce">E-commerce</option>
                  <option value="realestate">Inmobiliaria</option>
                  <option value="tech">Tecnología / SaaS</option>
                  <option value="hotel">Hotelería / Turismo</option>
                  <option value="health">Salud / Clínica</option>
                </select>
              </div>
            </div>

            <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-2">Presencia Digital</label>
                <div className="relative group">
                  <Globe className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-indigo-600 transition-colors" size={20} />
                  <input 
                    type="url" required placeholder="https://tuweb.com"
                    className="w-full pl-14 pr-6 py-4 rounded-2xl bg-slate-50 border border-slate-100 outline-none focus:ring-4 focus:ring-indigo-500/5 focus:border-indigo-200 transition-all text-slate-900 font-bold"
                    value={formData.website_url}
                    onChange={e => setFormData({...formData, website_url: e.target.value})}
                  />
                </div>
            </div>

            <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-2">Biografía del Modelo</label>
                <div className="relative group">
                  <FileText className="absolute left-5 top-6 text-slate-300 group-focus-within:text-indigo-600 transition-colors" size={20} />
                  <textarea 
                    rows={4} placeholder="Escribe el propósito de este agente..."
                    className="w-full pl-14 pr-6 py-5 rounded-2xl bg-slate-50 border border-slate-100 outline-none focus:ring-4 focus:ring-indigo-500/5 focus:border-indigo-200 transition-all text-slate-900 font-bold resize-none"
                    value={formData.description}
                    onChange={e => setFormData({...formData, description: e.target.value})}
                  />
                </div>
            </div>

            <button 
              type="submit"
              disabled={isLoading}
              className={`w-full py-5 rounded-[2rem] font-black text-white transition-all shadow-2xl flex items-center justify-center gap-3 ${
                isLoading ? 'bg-slate-300 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-700 shadow-indigo-100 hover:-translate-y-1 active:scale-95'
              }`}
            >
              {isLoading ? <Loader2 className="animate-spin" size={24} /> : <Sparkles size={24} />}
              {isLoading ? 'Escaneando Ecosistema...' : 'Analizar y Continuar'}
            </button>
          </form>
        </div>

        <div className="lg:col-span-4 space-y-6">
          <div className="bg-slate-900 text-white rounded-[2.5rem] p-8 shadow-2xl relative overflow-hidden h-full flex flex-col min-h-[500px]">
             <div className="absolute top-0 right-0 p-10 opacity-10">
                <Layout size={180} className="rotate-12" />
             </div>
             
             <div className="relative z-10 flex-1 flex flex-col justify-center text-center">
                <div className="flex justify-center mb-8 text-indigo-400">
                   <Sparkles size={40} className="animate-pulse" />
                </div>
                
                <h4 className="text-3xl font-black mb-6 tracking-tight leading-tight">Crawler Automático</h4>
                
                <p className="text-indigo-200 text-sm leading-relaxed mb-8">
                  Nuestro motor AI (Agente 1) escaneará tu sitio web para extraer:
                </p>

                <div className="text-left space-y-4 px-4">
                  <div className="flex items-center gap-3 text-xs font-bold text-white/80">
                    <CheckCircle2 size={16} className="text-emerald-400" />
                    Propuesta de Valor
                  </div>
                  <div className="flex items-center gap-3 text-xs font-bold text-white/80">
                    <CheckCircle2 size={16} className="text-emerald-400" />
                    Tono de Marca y Voz
                  </div>
                  <div className="flex items-center gap-3 text-xs font-bold text-white/80">
                    <CheckCircle2 size={16} className="text-emerald-400" />
                    Productos Principales
                  </div>
                  <div className="flex items-center gap-3 text-xs font-bold text-white/80">
                    <CheckCircle2 size={16} className="text-emerald-400" />
                    Redes Sociales
                  </div>
                </div>
             </div>

             <div className="mt-8 pt-6 border-t border-white/5 relative z-10">
                <p className="text-[10px] text-indigo-300/50 font-black uppercase tracking-widest text-center">Powered by Gemini 2.0 Web Reader</p>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Intake;
