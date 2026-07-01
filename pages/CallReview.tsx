
import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAgentStore } from '../store';
import AgentTimeline from '../components/agents/AgentTimeline';
import { Phone, CheckCircle, ChevronRight, ListChecks } from 'lucide-react';
import { webhookClient } from '../lib/api-client';
import { RetellWebClient } from 'retell-client-js-sdk';

const retellWebClient = new RetellWebClient();

const CallReview: React.FC = () => {
  const { agentId } = useParams<{ agentId: string }>();
  const navigate = useNavigate();
  const { agents, updateAgentStatus, notify } = useAgentStore();
  const [callStatus, setCallStatus] = useState<'idle' | 'active'>('idle');
  
  const agent = agents.find(a => a.id === agentId);

  const startReviewCall = async () => {
    setCallStatus('active');
    try {
      // In this phase, we inject context acknowledging corrections
      const variables = {
        business_name: agent?.config_intake?.business_name,
        // Hypothetically merging tickets into context
        context_modifier: `ATENCIÓN: Se han aplicado ${agent?.tickets?.length || 0} correcciones. Valida específicamente estos puntos.`
      };
      const data = await webhookClient.createRetellCall(variables);
      await retellWebClient.startCall({ accessToken: data.access_token });
      notify("Llamada de revisión iniciada", "success");
    } catch (e) {
      notify("Error iniciando llamada", "error");
      setCallStatus('idle');
    }
  };

  const finishPhase = () => {
    retellWebClient.stopCall();
    updateAgentStatus(agentId!, 'produccion', 7);
    navigate(`/${agentId}/produccion`);
  };

  return (
    <div className="max-w-4xl mx-auto p-8">
      <AgentTimeline currentFase={6} />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white border rounded-[2.5rem] p-10 shadow-sm text-center">
          <div className="w-20 h-20 bg-green-50 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <Phone size={36} />
          </div>
          <h2 className="text-2xl font-black text-gray-900 mb-2">Llamada de Validación #2</h2>
          <p className="text-gray-500 mb-8">
            Verifica que los {agent?.tickets?.length || 0} tickets reportados en la fase anterior hayan sido resueltos correctamente por el modelo.
          </p>
          
          {callStatus === 'idle' ? (
            <button 
              onClick={startReviewCall}
              className="w-full bg-green-600 text-white py-4 rounded-xl font-bold hover:bg-green-700 transition-all shadow-xl shadow-green-100"
            >
              Iniciar Validación
            </button>
          ) : (
            <button 
              onClick={finishPhase}
              className="w-full bg-red-500 text-white py-4 rounded-xl font-bold hover:bg-red-600 transition-all shadow-xl shadow-red-100"
            >
              Finalizar y Aprobar
            </button>
          )}
        </div>

        <div className="bg-gray-50 border rounded-3xl p-8">
          <div className="flex items-center gap-3 mb-6">
            <ListChecks className="text-gray-400" />
            <h3 className="font-bold text-gray-700">Tickets a Validar</h3>
          </div>
          <div className="space-y-3">
            {agent?.tickets && agent.tickets.length > 0 ? (
              agent.tickets.map(t => (
                <div key={t.id} className="flex gap-3 items-start bg-white p-3 rounded-lg border border-gray-200">
                  <div className="mt-1 w-4 h-4 rounded-full border-2 border-gray-300"></div>
                  <p className="text-sm text-gray-600">{t.description}</p>
                </div>
              ))
            ) : (
              <p className="text-gray-400 italic text-sm">No hubo tickets reportados, esta es una validación de rutina.</p>
            )}
          </div>
        </div>
      </div>
      
      <div className="mt-8 flex justify-end">
         <button 
            onClick={() => {
                updateAgentStatus(agentId!, 'produccion', 7);
                navigate(`/${agentId}/produccion`);
            }}
            className="flex items-center gap-2 text-gray-500 hover:text-blue-600 font-bold px-6 py-3"
         >
            Saltar a Producción <ChevronRight size={18} />
         </button>
      </div>
    </div>
  );
};

export default CallReview;
