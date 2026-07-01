
import React, { useState, useRef, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAgentStore } from '../store';
import { webhookClient } from '../lib/api-client';
import AgentTimeline from '../components/agents/AgentTimeline';
import { 
  MessageSquare, 
  Send, 
  RotateCcw, 
  Bug, 
  Lightbulb, 
  Type, 
  Plus, 
  CheckSquare, 
  Trash2, 
  ChevronRight,
  Bot
} from 'lucide-react';
import { Message, Ticket } from '../types';

const Testing: React.FC = () => {
  const { agentId } = useParams<{ agentId: string }>();
  const navigate = useNavigate();
  const { agents, updateAgentStatus, notify } = useAgentStore();
  
  const agent = agents.find(a => a.id === agentId);
  
  // Chat State
  const [messages, setMessages] = useState<Message[]>([
    { id: '0', role: 'assistant', content: `Hola, soy ${agent?.nombre}. Estoy en modo de prueba. ¿Qué quieres validar hoy?`, timestamp: new Date().toISOString() }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Tickets State
  const [tickets, setTickets] = useState<Ticket[]>(agent?.tickets || []);
  const [newTicket, setNewTicket] = useState('');
  const [ticketType, setTicketType] = useState<'bug' | 'improvement' | 'content'>('bug');

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isTyping) return;
    const userMsg: Message = { id: Date.now().toString(), role: 'user', content: input, timestamp: new Date().toISOString() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    try {
      const response = await webhookClient.testAgent(agentId!, userMsg.content);
      const botMsg: Message = { id: (Date.now() + 1).toString(), role: 'assistant', content: response.text, timestamp: new Date().toISOString() };
      setMessages(prev => [...prev, botMsg]);
    } catch (e) {
      notify("Error conectando con el agente", "error");
    } finally {
      setIsTyping(false);
    }
  };

  const handleReset = () => {
    setMessages([{ id: Date.now().toString(), role: 'assistant', content: "Contexto reiniciado. Empecemos de nuevo.", timestamp: new Date().toISOString() }]);
    notify("Memoria del chat reiniciada", "info");
  };

  const addTicket = () => {
    if (!newTicket.trim()) return;
    const ticket: Ticket = {
      id: Date.now().toString(),
      type: ticketType,
      description: newTicket,
      status: 'open'
    };
    const updatedTickets = [...tickets, ticket];
    setTickets(updatedTickets);
    setNewTicket('');
    // En un caso real, guardaríamos esto en el store/backend
    notify("Ticket de corrección creado", "success");
  };

  const removeTicket = (id: string) => {
    setTickets(tickets.filter(t => t.id !== id));
  };

  const nextPhase = () => {
    if (tickets.length === 0) {
      if(!window.confirm("No has creado tickets de corrección. ¿Está todo perfecto para la segunda llamada?")) return;
    }
    updateAgentStatus(agentId!, 'llamada_2', 6, { tickets }); // Guardar tickets en el agente
    navigate(`/${agentId}/review`);
  };

  return (
    <div className="max-w-7xl mx-auto p-6 h-[calc(100vh-80px)] flex flex-col">
      <AgentTimeline currentFase={5} />
      
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-6 overflow-hidden">
        
        {/* Chat Simulator */}
        <div className="lg:col-span-2 bg-white border rounded-3xl flex flex-col shadow-sm overflow-hidden">
          <div className="p-4 border-b bg-gray-50 flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center">
                <Bot size={20} />
              </div>
              <div>
                <h3 className="font-bold text-gray-800 text-sm">Simulador de Chat</h3>
                <p className="text-xs text-gray-400">Prueba lógica y respuestas</p>
              </div>
            </div>
            <button onClick={handleReset} className="text-gray-400 hover:text-blue-600 p-2 rounded-lg hover:bg-blue-50 transition-colors" title="Reiniciar conversación">
              <RotateCcw size={18} />
            </button>
          </div>

          <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6 bg-slate-50">
            {messages.map((m) => (
              <div key={m.id} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] p-4 rounded-2xl text-sm leading-relaxed shadow-sm ${
                  m.role === 'user' ? 'bg-blue-600 text-white rounded-tr-none' : 'bg-white text-gray-800 border rounded-tl-none'
                }`}>
                  {m.content}
                </div>
              </div>
            ))}
            {isTyping && <div className="text-xs text-gray-400 animate-pulse pl-4">Escribiendo...</div>}
          </div>

          <div className="p-4 bg-white border-t">
            <div className="flex gap-2">
              <input 
                type="text" 
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleSend()}
                placeholder="Escribe para testear..."
                className="flex-1 bg-gray-100 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 transition-all text-sm"
              />
              <button onClick={handleSend} className="bg-blue-600 text-white p-3 rounded-xl hover:bg-blue-700 transition-colors">
                <Send size={18} />
              </button>
            </div>
          </div>
        </div>

        {/* Tickets Panel */}
        <div className="bg-white border rounded-3xl flex flex-col shadow-sm overflow-hidden h-full">
          <div className="p-5 border-b bg-gray-50">
            <h3 className="font-bold text-gray-800 flex items-center gap-2">
              <CheckSquare size={18} className="text-purple-600" />
              Correcciones y Tickets
            </h3>
          </div>

          <div className="p-4 border-b bg-white">
            <div className="flex gap-2 mb-3">
              <button onClick={() => setTicketType('bug')} className={`flex-1 py-2 rounded-lg text-xs font-bold flex justify-center items-center gap-1 ${ticketType === 'bug' ? 'bg-red-100 text-red-600' : 'bg-gray-50 text-gray-400'}`}>
                <Bug size={14} /> Error
              </button>
              <button onClick={() => setTicketType('improvement')} className={`flex-1 py-2 rounded-lg text-xs font-bold flex justify-center items-center gap-1 ${ticketType === 'improvement' ? 'bg-blue-100 text-blue-600' : 'bg-gray-50 text-gray-400'}`}>
                <Lightbulb size={14} /> Mejora
              </button>
              <button onClick={() => setTicketType('content')} className={`flex-1 py-2 rounded-lg text-xs font-bold flex justify-center items-center gap-1 ${ticketType === 'content' ? 'bg-green-100 text-green-600' : 'bg-gray-50 text-gray-400'}`}>
                <Type size={14} /> Texto
              </button>
            </div>
            <div className="flex gap-2">
              <input 
                value={newTicket}
                onChange={e => setNewTicket(e.target.value)}
                placeholder="Describe el ajuste necesario..."
                className="flex-1 text-sm border-b-2 border-gray-100 focus:border-purple-500 outline-none py-2 px-1"
                onKeyDown={e => e.key === 'Enter' && addTicket()}
              />
              <button onClick={addTicket} className="bg-gray-900 text-white p-2 rounded-lg hover:bg-black">
                <Plus size={18} />
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50/50">
            {tickets.length === 0 ? (
              <div className="text-center text-gray-400 py-10 text-sm italic">
                No hay tickets creados.<br/>¡El agente parece funcionar bien!
              </div>
            ) : (
              tickets.map((t) => (
                <div key={t.id} className="bg-white p-3 rounded-xl border border-gray-100 shadow-sm flex items-start gap-3 group animate-in slide-in-from-right-5">
                  <div className={`mt-1 w-2 h-2 rounded-full flex-shrink-0 ${
                    t.type === 'bug' ? 'bg-red-500' : t.type === 'improvement' ? 'bg-blue-500' : 'bg-green-500'
                  }`} />
                  <p className="text-sm text-gray-700 flex-1">{t.description}</p>
                  <button onClick={() => removeTicket(t.id)} className="text-gray-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all">
                    <Trash2 size={16} />
                  </button>
                </div>
              ))
            )}
          </div>

          <div className="p-4 border-t bg-white">
            <button 
              onClick={nextPhase}
              className="w-full bg-purple-600 text-white py-4 rounded-xl font-bold hover:bg-purple-700 transition-all shadow-xl shadow-purple-100 flex justify-center items-center gap-2"
            >
              Aplicar Correcciones y Revalidar
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Testing;
