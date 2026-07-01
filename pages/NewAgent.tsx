
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAgentStore } from '../store';
import { ArrowLeft, ArrowRight, Loader2, Sparkles } from 'lucide-react';

const NewAgent: React.FC = () => {
  const [nombre, setNombre] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const addAgent = useAgentStore((state) => state.addAgent);
  const navigate = useNavigate();

  const VIDEO_URL = "https://whazlatbnqxmrnhpvvwe.supabase.co/storage/v1/object/sign/agent-animate/lv_0_202601101415182-ezgif.com-video-to-webp-converter.webp?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV9kY2Y5NWE4Yi03M2I5LTRlMzktYjBjYS0wMzU1YTRjNjY0ODAiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJhZ2VudC1hbmltYXRlL2x2XzBfMjAyNjAxMTAxNDE1MTgyLWV6Z2lmLmNvbS12aWRlby10by13ZWJwLWNvbnZlcnRlci53ZWJwIiwiaWF0IjoxNzY4MDY2MDAwLCJleHAiOjI1NTY0NjYwMDB9.G9iKFnanm7TDWQYlNYz1DqlZcUmmZ49NDysL_4-T2RQ";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!nombre.trim()) return;

    setIsSubmitting(true);
    const id = Math.random().toString(36).substr(2, 9);
    const newAgent = {
      id,
      user_id: 'u1',
      agent_id: `ag-${id}`,
      nombre,
      status: 'intake' as const,
      fase_actual: 1 as const,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    // Simulate database delay
    await new Promise(r => setTimeout(r, 1000));
    addAgent(newAgent);
    setIsSubmitting(false);
    navigate(`/${id}/intake`);
  };

  return (
    <div className="relative h-[calc(100vh-100px)] flex flex-col items-center justify-between pb-10 overflow-hidden animate-in fade-in duration-700">
      
      {/* Back Button */}
      <div className="w-full max-w-4xl px-4 pt-4 z-20">
        <button 
          onClick={() => navigate('/')}
          className="flex items-center gap-2 text-slate-400 hover:text-slate-700 transition-colors font-bold text-sm bg-white/50 backdrop-blur-sm px-4 py-2 rounded-full"
        >
          <ArrowLeft size={16} />
          Cancelar
        </button>
      </div>

      {/* Visual Centerpiece (Fused Video) */}
      <div className="absolute top-0 inset-x-0 bottom-32 z-0 flex items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-lg aspect-square">
          <img 
            src={VIDEO_URL} 
            alt="Agent Birth"
            className="w-full h-full object-contain mix-blend-multiply opacity-90 scale-125"
          />
          {/* Gradients to fuse the video with white background */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#fcfdfe] via-transparent to-transparent h-full w-full"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-[#fcfdfe] via-transparent to-transparent h-40 w-full"></div>
          <div className="absolute inset-0 bg-radial-gradient from-transparent to-[#fcfdfe]/50 w-full h-full"></div>
        </div>
      </div>

      {/* Content Spacer */}
      <div className="flex-1"></div>

      {/* Bottom Input Section */}
      <div className="relative z-20 w-full max-w-2xl px-6 flex flex-col items-center gap-6">
        
        <div className="text-center space-y-2">
            <h1 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight">
              ¿Cómo llamaremos a tu Agente?
            </h1>
            <p className="text-slate-400 font-medium">Dale una identidad para comenzar su entrenamiento.</p>
        </div>

        <form onSubmit={handleSubmit} className="w-full relative group">
          {/* Glowing effect behind input */}
          <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-indigo-500 rounded-full blur opacity-20 group-hover:opacity-40 transition duration-1000 group-hover:duration-200"></div>
          
          <div className="relative flex items-center bg-white rounded-full shadow-2xl shadow-indigo-100 border border-slate-100 p-2">
            <div className="pl-6 text-indigo-500">
              <Sparkles size={24} className="animate-pulse" />
            </div>
            <input 
              type="text"
              autoFocus
              required
              placeholder="Ej: Sofía Ventas, Agente Soporte..."
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              className="w-full bg-transparent border-none outline-none px-4 py-4 text-xl font-bold text-slate-800 placeholder:text-slate-300"
            />
            <button 
              type="submit"
              disabled={isSubmitting || !nombre.trim()}
              className={`p-4 rounded-full transition-all duration-300 flex items-center justify-center ${
                !nombre.trim() 
                  ? 'bg-slate-100 text-slate-300 cursor-not-allowed' 
                  : 'bg-indigo-600 text-white shadow-lg shadow-indigo-200 hover:scale-105 active:scale-95'
              }`}
            >
              {isSubmitting ? (
                <Loader2 size={24} className="animate-spin" />
              ) : (
                <ArrowRight size={24} strokeWidth={3} />
              )}
            </button>
          </div>
        </form>

        <p className="text-[10px] text-slate-300 font-bold uppercase tracking-widest">
          Fase 1: Configuración Inicial
        </p>
      </div>
    </div>
  );
};

export default NewAgent;
