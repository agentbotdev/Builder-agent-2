
import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAgentStore } from '../store';
import { webhookClient } from '../lib/api-client';
import AgentTimeline from '../components/agents/AgentTimeline';
import { Send, Bot, User, CheckCircle2, Sparkles, Loader2, Mic } from 'lucide-react';
import { Message } from '../types';

const DiscoveryChat: React.FC = () => {
  const { agentId } = useParams<{ agentId: string }>();
  const navigate = useNavigate();
  const { agents, updateAgentStatus, notify } = useAgentStore();
  
  const currentAgent = agents.find(a => a.id === agentId);
  const businessName = currentAgent?.config_intake?.business_name || "tu negocio";

  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: `¡Hola! Soy Martina. Ya analicé a fondo la web de **${businessName}** y tengo una idea clara de lo que hacen 🕵️‍♀️.\n\nPara calibrar el bot, quiero validar algo: vi sus servicios principales, pero ¿cuál es el producto o servicio que MÁS ganancia les deja hoy en día?`,
      timestamp: new Date().toISOString()
    }
  ]);
  const [input, setInput] = useState('');
  const [isBotTyping, setIsBotTyping] = useState(false);
  const [isFinalizing, setIsFinalizing] = useState(false);
  const [insights, setInsights] = useState<string[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isBotTyping]);

  const handleSend = async () => {
    if (!input.trim() || isBotTyping) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: new Date().toISOString()
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsBotTyping(true);

    try {
      // AQUÍ PASAMOS EL CONTEXTO COMPLETO PARA QUE MARTINA LO USE
      const context = {
        business_name: currentAgent?.config_intake?.business_name,
        sector: currentAgent?.config_intake?.sector,
        description: currentAgent?.config_intake?.description,
        scraping_data: currentAgent?.scraping_data // Data real del "scraping"
      };

      const response = await webhookClient.discovery(agentId!, userMsg.content, messages, context);
      
      const botMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: response.text,
        timestamp: new Date().toISOString()
      };
      setMessages(prev => [...prev, botMsg]);
    } catch (e: any) {
      console.error(e);
      notify("Martina perdió la conexión momentáneamente.", "error");
      setIsBotTyping(false); // Ensure typing stops on error
    } finally {
      setIsBotTyping(false);
    }
  };

  const finalizeSession = async () => {
    setIsFinalizing(true);
    try {
      const result = await webhookClient.finalizeDiscovery(agentId!, messages);
      setInsights(result.insights);
      
      updateAgentStatus(agentId!, 'discovery', 2, { 
        insights: result.insights,
      });

      notify("Discovery finalizado exitosamente.", "success");
    } catch (err: any) {
      notify(err.message, "error");
    } finally {
      setIsFinalizing(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-4 md:p-8 h-[calc(100vh-80px)] flex flex-col">
      <AgentTimeline currentFase={2} />
      
      <div className="flex-1 grid grid-cols-1 md:grid-cols-4 gap-6 md:gap-8 overflow-hidden">
        {/* Columna Principal Chat */}
        <div className="md:col-span-3 bg-white border border-gray-200 rounded-3xl shadow-sm flex flex-col overflow-hidden">
          <div className="p-4 md:p-5 border-b bg-gray-50 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-200">
                <Bot size={20} />
              </div>
              <div>
                <span className="font-bold text-gray-900 block leading-none">Martina</span>
                <span className="text-[10px] font-bold text-indigo-500 uppercase tracking-widest">Consultora Digital</span>
              </div>
            </div>
            <div className="flex gap-2">
                <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-[10px] font-bold uppercase tracking-wide">Fase 2: Discovery</span>
            </div>
          </div>

          <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 md:p-8 space-y-8 scrollbar-hide bg-[#f8fafc]">
            {messages.map((m) => (
              <div key={m.id} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'} animate-in slide-in-from-bottom-2 duration-300`}>
                <div className={`flex gap-3 md:gap-4 max-w-[90%] md:max-w-[85%] ${m.role === 'user' ? 'flex-row-reverse' : ''}`}>
                  <div className={`w-8 h-8 md:w-9 md:h-9 rounded-xl flex-shrink-0 flex items-center justify-center mt-1 shadow-sm ${
                    m.role === 'user' ? 'bg-gray-900 text-white' : 'bg-white text-indigo-600 border border-gray-100'
                  }`}>
                    {m.role === 'user' ? <User size={16} /> : <Bot size={16} />}
                  </div>
                  <div className={`p-4 md:p-5 rounded-2xl text-sm leading-relaxed shadow-sm whitespace-pre-wrap ${
                    m.role === 'user' ? 'bg-indigo-600 text-white rounded-tr-none' : 'bg-white text-gray-800 rounded-tl-none border border-gray-100'
                  }`}>
                    {m.content}
                  </div>
                </div>
              </div>
            ))}
            {isBotTyping && (
              <div className="flex justify-start">
                <div className="flex gap-4 max-w-[80%]">
                  <div className="w-9 h-9 rounded-xl bg-white border border-gray-100 text-indigo-600 flex items-center justify-center shadow-sm">
                    <Bot size={18} />
                  </div>
                  <div className="p-5 rounded-2xl bg-white border border-gray-100 flex gap-1.5 shadow-sm">
                    <div className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce"></div>
                    <div className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                    <div className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce [animation-delay:0.4s]"></div>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="p-4 md:p-6 bg-white border-t border-gray-100">
            <div className="flex gap-3">
               <div className="relative flex-1">
                  <textarea 
                    rows={1}
                    placeholder="Responde a Martina..."
                    value={input}
                    onChange={e => setInput(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && !e.shiftKey && (e.preventDefault(), handleSend())}
                    className="w-full pr-14 md:pr-16 pl-4 md:pl-6 py-3 md:py-4 bg-gray-50 border border-gray-200 rounded-2xl outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all resize-none text-slate-900 font-medium shadow-inner text-sm md:text-base"
                  />
                  <button 
                    onClick={handleSend}
                    disabled={!input.trim() || isBotTyping}
                    className={`absolute right-2.5 top-2 p-2 rounded-xl transition-all shadow-lg ${
                      !input.trim() || isBotTyping ? 'text-gray-300 bg-gray-100' : 'text-white bg-indigo-600 hover:bg-indigo-700'
                    }`}
                  >
                    <Send size={20} className="md:w-6 md:h-6" />
                  </button>
               </div>
            </div>
          </div>
        </div>

        {/* Barra Lateral Insights */}
        <div className="flex flex-col h-full overflow-hidden bg-white border border-gray-200 rounded-3xl p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-6 text-gray-900">
            <Sparkles size={20} className="text-indigo-600" />
            <h3 className="font-bold text-lg">Insights en Vivo</h3>
          </div>

          <div className="flex-1 overflow-y-auto pr-2 space-y-4 scrollbar-hide pb-6">
            {insights.length > 0 ? (
              insights.map((insight, i) => (
                <div key={i} className="flex gap-3 text-sm text-gray-700 bg-indigo-50 p-4 rounded-2xl border border-indigo-100 animate-in fade-in slide-in-from-right-2 duration-300">
                  <CheckCircle2 size={18} className="text-indigo-500 flex-shrink-0 mt-0.5" />
                  <span className="font-medium text-slate-800">{insight}</span>
                </div>
              ))
            ) : (
              <div className="text-sm text-gray-400 italic py-12 text-center bg-gray-50/50 rounded-3xl border border-dashed border-gray-200 px-4">
                Martina está usando la data del scraping para personalizar su análisis...
              </div>
            )}
          </div>

          <div className="pt-4 border-t border-gray-100">
            {messages.length >= 6 && insights.length === 0 && (
              <button 
                onClick={finalizeSession}
                disabled={isFinalizing}
                className="w-full bg-emerald-600 text-white py-4 rounded-2xl font-black hover:bg-emerald-700 transition-all shadow-xl flex items-center justify-center gap-2 group active:scale-95"
              >
                {isFinalizing ? <Loader2 className="animate-spin" size={20} /> : (
                  <>
                    Generar Reporte Discovery
                    <CheckCircle2 size={20} className="group-hover:scale-110 transition-transform" />
                  </>
                )}
              </button>
            )}

            {insights.length > 0 && (
              <button 
                onClick={() => {
                  updateAgentStatus(agentId!, 'preview', 3);
                  navigate(`/${agentId}/preview`);
                }}
                className="w-full bg-indigo-600 text-white py-4 rounded-2xl font-black hover:bg-indigo-700 transition-all shadow-xl flex items-center justify-center gap-2 group active:scale-95"
              >
                Ver Documentos Generados
                <Sparkles size={20} className="group-hover:rotate-12 transition-transform" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DiscoveryChat;
