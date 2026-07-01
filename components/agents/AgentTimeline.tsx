
import React from 'react';
import { Check, ChevronRight, Lock } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';

interface TimelineProps {
  currentFase: number;
}

const AgentTimeline: React.FC<TimelineProps> = ({ currentFase }) => {
  const navigate = useNavigate();
  const { agentId } = useParams<{ agentId: string }>();
  
  const phases = [
    { id: 1, name: 'Intake', path: 'intake' },
    { id: 2, name: 'Discovery', path: 'discovery' },
    { id: 3, name: 'Design', path: 'preview' },
    { id: 4, name: 'Voice 1', path: 'llamada' },
    { id: 5, name: 'Testing', path: 'testing' },
    { id: 6, name: 'Voice 2', path: 'review' },
    { id: 7, name: 'Live', path: 'produccion' },
  ];

  const handleNavigate = (phase: typeof phases[0]) => {
    // Only allow navigation to completed phases or current phase
    if (phase.id <= currentFase && agentId) {
      navigate(`/${agentId}/${phase.path}`);
    }
  };

  return (
    <div className="w-full mb-10">
      <div className="bg-white/60 backdrop-blur-xl p-2 md:p-3 rounded-[2rem] border border-white/40 shadow-sm overflow-x-auto scrollbar-hide">
        <div className="flex items-center min-w-max px-2">
          {phases.map((phase, index) => {
            const isCompleted = currentFase > phase.id;
            const isCurrent = currentFase === phase.id;
            const isPending = currentFase < phase.id;

            return (
              <React.Fragment key={phase.id}>
                <button
                  onClick={() => handleNavigate(phase)}
                  disabled={isPending}
                  className={`group relative flex items-center gap-3 px-5 py-3 rounded-2xl transition-all duration-300 outline-none ${
                    isCurrent 
                      ? 'bg-slate-900 text-white shadow-xl shadow-slate-200 scale-100 ring-4 ring-slate-100' 
                      : isCompleted 
                      ? 'bg-white text-slate-700 hover:bg-slate-50 border border-slate-100' 
                      : 'text-slate-300 cursor-not-allowed'
                  }`}
                >
                  <div className={`w-6 h-6 rounded-lg flex items-center justify-center text-[10px] font-black transition-colors ${
                    isCurrent 
                      ? 'bg-indigo-500 text-white' 
                      : isCompleted 
                      ? 'bg-emerald-100 text-emerald-600' 
                      : 'bg-slate-100 text-slate-300'
                  }`}>
                    {isCompleted ? <Check size={14} strokeWidth={4} /> : isPending ? <Lock size={12} /> : phase.id}
                  </div>
                  
                  <div className="flex flex-col items-start">
                    <span className={`text-xs font-bold uppercase tracking-widest leading-none ${
                       isCurrent ? 'text-white' : isCompleted ? 'text-slate-700' : 'text-slate-300'
                    }`}>
                      {phase.name}
                    </span>
                    {isCurrent && (
                      <span className="text-[9px] font-bold text-slate-400 mt-1.5 leading-none animate-pulse">
                        EN PROGRESO
                      </span>
                    )}
                  </div>
                </button>

                {index < phases.length - 1 && (
                  <div className="px-2 text-slate-300/50">
                     <ChevronRight size={16} strokeWidth={3} />
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default AgentTimeline;
