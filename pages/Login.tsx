
import React, { useState } from 'react';
import { useAgentStore } from '../store';
import { useNavigate } from 'react-router-dom';
import { Box, Lock, Mail, ArrowRight, Loader2, User } from 'lucide-react';

const Login: React.FC = () => {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [isLoading, setIsLoading] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const [error, setError] = useState('');
  
  const { login, register, loginWithGoogle } = useAgentStore();
  const navigate = useNavigate();

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    // Simulate network delay
    await new Promise(r => setTimeout(r, 1500));

    let success = false;
    if (mode === 'login') {
      success = await login(formData.email, formData.password);
      if (!success) setError('Credenciales inválidas. Prueba con dev/dev');
    } else {
      success = await register(formData.name, formData.email, formData.password);
    }

    if (success) {
      navigate('/');
    } else {
      setIsLoading(false);
    }
  };

  const handleGoogleAuth = async () => {
    if (isGoogleLoading) return;
    setIsGoogleLoading(true);
    
    // Simulate popup window behavior for realistic feel
    const width = 500;
    const height = 600;
    const left = window.screen.width / 2 - width / 2;
    const top = window.screen.height / 2 - height / 2;
    
    // Check if we are on mobile to decide between popup or direct redirect sim
    const isMobile = window.innerWidth < 768;
    
    let popup: Window | null = null;
    
    if (!isMobile) {
      popup = window.open(
        'about:blank', 
        'Google Sign In', 
        `width=${width},height=${height},top=${top},left=${left}`
      );
    }

    if (popup) {
      popup.document.write(`
        <html>
          <head>
            <title>Google Sign In</title>
            <style>
               body { display:flex; justify-content:center; align-items:center; height:100vh; margin:0; font-family: 'Segoe UI', sans-serif; background:#fff; flex-direction: column; }
               .loader { border: 4px solid #f3f3f3; border-top: 4px solid #3498db; border-radius: 50%; width: 30px; height: 30px; animation: spin 1s linear infinite; margin-bottom: 20px; }
               @keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
            </style>
          </head>
          <body>
            <svg width="48" height="48" viewBox="0 0 48 48" style="margin-bottom:20px;">
              <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"></path>
              <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"></path>
              <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"></path>
              <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"></path>
            </svg>
            <div class="loader"></div>
            <h3 style="color:#555;">Conectando cuenta...</h3>
          </body>
        </html>
      `);
      
      setTimeout(async () => {
        if (!popup?.closed) popup?.close();
        await performGoogleLogin();
      }, 2000);
    } else {
        // Fallback for mobile or popup blockers
        await performGoogleLogin();
    }
  };

  const performGoogleLogin = async () => {
      await loginWithGoogle();
      setIsGoogleLoading(false);
      navigate('/');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-white p-4 relative overflow-hidden">
      
      {/* Background Animation */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <img 
          src="https://whazlatbnqxmrnhpvvwe.supabase.co/storage/v1/object/sign/agent-animate/17679958242062-ezgif.com-video-to-webp-converter.webp?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV9kY2Y5NWE4Yi03M2I5LTRlMzktYjBjYS0wMzU1YTRjNjY0ODAiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJhZ2VudC1hbmltYXRlLzE3Njc5OTU4MjQyMDYyLWV6Z2lmLmNvbS12aWRlby10by13ZWJwLWNvbnZlcnRlci53ZWJwIiwiaWF0IjoxNzY3OTk3MTY2LCJleHAiOjIwODMzNTcxNjZ9.Nm8FLvIsjUN8N1Cr8lp4nOVrP5JeB1t29nWQd10dxbg" 
          alt="Background"
          className="w-full h-full object-cover opacity-60 mix-blend-multiply"
        />
        {/* Gradient overlays for white fusion */}
        <div className="absolute inset-0 bg-gradient-to-t from-white via-white/80 to-transparent"></div>
        <div className="absolute inset-0 bg-white/40 backdrop-blur-[1px]"></div>
      </div>

      <div className="max-w-md w-full bg-white/90 backdrop-blur-xl border border-slate-100/50 rounded-[2.5rem] p-8 md:p-12 shadow-2xl shadow-indigo-100/50 relative z-10 overflow-hidden">
        
        <div className="text-center mb-10 relative z-10">
          <div className="w-16 h-16 bg-indigo-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-indigo-200 mx-auto mb-6">
            <Box size={32} />
          </div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight mb-2">
            {mode === 'login' ? 'Bienvenido' : 'Crear Cuenta'}
          </h1>
          <p className="text-slate-400">
            {mode === 'login' ? 'Ingresa a tu consola de AgentBot' : 'Empieza a construir agentes hoy'}
          </p>
        </div>

        <form onSubmit={handleAuth} className="space-y-5 relative z-10">
          {mode === 'register' && (
            <div className="space-y-2 animate-in slide-in-from-left-5">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Nombre Completo</label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={20} />
                <input 
                  type="text" 
                  placeholder="Juan Pérez"
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                  className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all font-medium text-slate-800"
                  required
                />
              </div>
            </div>
          )}

          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Usuario / Email</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={20} />
              <input 
                type="text" 
                placeholder="dev@agentbot.io"
                value={formData.email}
                onChange={e => setFormData({...formData, email: e.target.value})}
                className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all font-medium text-slate-800"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Contraseña</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={20} />
              <input 
                type="password" 
                placeholder="••••••••"
                value={formData.password}
                onChange={e => setFormData({...formData, password: e.target.value})}
                className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all font-medium text-slate-800"
                required
              />
            </div>
          </div>

          {error && (
            <div className="p-3 bg-red-50 text-red-600 text-sm font-bold rounded-xl text-center animate-in fade-in slide-in-from-top-2">
              {error}
            </div>
          )}

          <button 
            type="submit"
            disabled={isLoading || isGoogleLoading}
            className="w-full bg-indigo-600 text-white py-4 rounded-2xl font-black hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-200 active:scale-95 flex items-center justify-center gap-2 group disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {isLoading ? <Loader2 className="animate-spin" size={20} /> : (
              <>
                {mode === 'login' ? 'Iniciar Sesión' : 'Registrarse'} 
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </>
            )}
          </button>
        </form>

        <div className="mt-8 pt-8 border-t border-slate-50 relative z-10">
          <button 
            type="button"
            onClick={handleGoogleAuth}
            disabled={isLoading || isGoogleLoading}
            className="w-full bg-white border border-slate-200 text-slate-600 py-4 rounded-2xl font-bold hover:bg-slate-50 transition-all flex items-center justify-center gap-3 mb-4 active:scale-95 disabled:opacity-70"
          >
            {isGoogleLoading ? <Loader2 className="animate-spin text-indigo-600" size={20} /> : (
                <>
                    <img src="https://www.google.com/favicon.ico" alt="Google" className="w-5 h-5" />
                    Continuar con Google
                </>
            )}
          </button>
          
          <p className="text-center text-xs text-slate-400 font-medium mt-6">
            {mode === 'login' ? '¿No tienes cuenta?' : '¿Ya tienes cuenta?'} 
            <span 
              onClick={() => {
                setMode(mode === 'login' ? 'register' : 'login');
                setError('');
              }}
              className="text-indigo-600 font-bold cursor-pointer hover:underline ml-1"
            >
              {mode === 'login' ? 'Crear cuenta gratis' : 'Inicia Sesión'}
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
