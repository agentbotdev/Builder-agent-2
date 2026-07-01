
import React, { useState } from 'react';
import { useAgentStore } from '../store';
import { User, Building, CreditCard, Bell, Shield, Save, Copy, RefreshCw, Eye, EyeOff, CheckCircle, Users, Mail, Plus, Receipt } from 'lucide-react';

type Tab = 'profile' | 'team' | 'billing' | 'security' | 'notifications';

const Settings: React.FC = () => {
  const { user, updateUser, notify } = useAgentStore();
  const [activeTab, setActiveTab] = useState<Tab>('profile');
  const [isLoading, setIsLoading] = useState(false);

  // Local state for forms
  const [formData, setFormData] = useState({
    name: user?.name || '',
    company: user?.company || '',
    role: user?.role || ''
  });

  const [teamMembers, setTeamMembers] = useState([
    { id: 1, name: 'Tú', email: user?.email, role: 'Owner', status: 'Active' },
    { id: 2, name: 'Ana Developer', email: 'ana@dev.com', role: 'Editor', status: 'Active' },
    { id: 3, name: 'Carlos Sales', email: 'carlos@sales.com', role: 'Viewer', status: 'Pending' },
  ]);

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    await new Promise(r => setTimeout(r, 1000));
    updateUser({ name: formData.name, company: formData.company, role: formData.role });
    setIsLoading(false);
    notify("Perfil actualizado correctamente", "success");
  };

  const inviteMember = () => {
    notify("Invitación enviada a nuevo miembro", "success");
  };

  const TabButton = ({ id, label, icon: Icon }: { id: Tab, label: string, icon: any }) => (
    <button 
      onClick={() => setActiveTab(id)}
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-bold ${
        activeTab === id 
          ? 'bg-white text-indigo-600 shadow-sm border border-slate-100' 
          : 'text-slate-500 hover:bg-white hover:text-slate-800'
      }`}
    >
      <Icon size={18} /> {label}
    </button>
  );

  return (
    <div className="max-w-5xl mx-auto animate-in fade-in duration-500 pb-12">
      <div className="mb-10">
        <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight leading-none mb-4">Configuración</h1>
        <p className="text-slate-400 font-medium text-lg">Administra tu identidad, equipo y seguridad.</p>
      </div>

      <div className="bg-white border border-slate-100 rounded-[2.5rem] shadow-sm overflow-hidden custom-shadow flex flex-col md:flex-row min-h-[600px]">
        
        {/* Sidebar */}
        <div className="bg-slate-50 p-6 border-r border-slate-100 w-full md:w-64 flex-shrink-0">
          <div className="space-y-2">
            <TabButton id="profile" label="Perfil" icon={User} />
            <TabButton id="team" label="Equipo" icon={Users} />
            <TabButton id="notifications" label="Notificaciones" icon={Bell} />
            <TabButton id="billing" label="Plan & Billing" icon={CreditCard} />
            <TabButton id="security" label="Seguridad API" icon={Shield} />
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 p-8 md:p-12">
          
          {/* --- TAB: PROFILE --- */}
          {activeTab === 'profile' && (
            <div className="animate-in slide-in-from-right-4 duration-300">
              <div className="flex items-center gap-6 mb-10">
                <div className="w-24 h-24 bg-indigo-600 rounded-[1.5rem] flex items-center justify-center text-4xl font-bold text-white shadow-2xl shadow-indigo-200">
                  {user?.avatar || 'U'}
                </div>
                <div>
                  <h3 className="text-2xl font-black text-slate-900">{user?.name || 'Usuario'}</h3>
                  <p className="text-slate-400 font-medium">{user?.email}</p>
                  <span className="inline-block mt-2 px-3 py-1 bg-emerald-50 text-emerald-600 text-[10px] font-black uppercase tracking-widest rounded-lg border border-emerald-100">
                    Online
                  </span>
                </div>
              </div>

              <form onSubmit={handleSaveProfile} className="space-y-6 max-w-lg">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Nombre Completo</label>
                  <input 
                    type="text" 
                    value={formData.name}
                    onChange={e => setFormData({...formData, name: e.target.value})}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl font-bold text-slate-700 outline-none focus:ring-2 focus:ring-indigo-500/20" 
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Email (Solo Lectura)</label>
                    <input type="email" value={user?.email || ''} disabled className="w-full px-4 py-3 bg-slate-100 border border-slate-100 rounded-xl font-bold text-slate-500 cursor-not-allowed" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Empresa</label>
                    <input 
                      type="text" 
                      value={formData.company}
                      onChange={e => setFormData({...formData, company: e.target.value})}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl font-bold text-slate-700 outline-none focus:ring-2 focus:ring-indigo-500/20" 
                    />
                  </div>
                </div>

                <div className="pt-6 border-t border-slate-50 flex justify-end">
                  <button 
                    type="submit" 
                    disabled={isLoading}
                    className="bg-indigo-600 text-white px-8 py-3 rounded-xl font-bold shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition-all flex items-center gap-2 active:scale-95 disabled:opacity-70"
                  >
                    {isLoading ? <RefreshCw className="animate-spin" size={18} /> : <Save size={18} />}
                    {isLoading ? 'Guardando...' : 'Guardar Cambios'}
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* --- TAB: TEAM (NEW) --- */}
          {activeTab === 'team' && (
            <div className="animate-in slide-in-from-right-4 duration-300">
               <div className="flex justify-between items-center mb-8">
                  <h3 className="text-2xl font-black text-slate-900">Gestión de Equipo</h3>
                  <button onClick={inviteMember} className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-xl font-bold text-sm hover:bg-indigo-700 transition-colors">
                     <Plus size={16} /> Invitar Miembro
                  </button>
               </div>

               <div className="bg-slate-50 rounded-2xl border border-slate-100 overflow-hidden">
                  <table className="w-full text-left">
                     <thead className="bg-slate-100/50 text-[10px] uppercase font-black text-slate-400 tracking-widest">
                        <tr>
                           <th className="px-6 py-4">Usuario</th>
                           <th className="px-6 py-4">Rol</th>
                           <th className="px-6 py-4">Estado</th>
                           <th className="px-6 py-4 text-right">Acción</th>
                        </tr>
                     </thead>
                     <tbody className="divide-y divide-slate-100">
                        {teamMembers.map(member => (
                           <tr key={member.id} className="hover:bg-white transition-colors">
                              <td className="px-6 py-4">
                                 <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold text-xs">
                                       {member.name.charAt(0)}
                                    </div>
                                    <div>
                                       <p className="font-bold text-sm text-slate-800">{member.name}</p>
                                       <p className="text-xs text-slate-400">{member.email}</p>
                                    </div>
                                 </div>
                              </td>
                              <td className="px-6 py-4">
                                 <span className="bg-white border border-slate-200 px-3 py-1 rounded-lg text-xs font-bold text-slate-600">
                                    {member.role}
                                 </span>
                              </td>
                              <td className="px-6 py-4">
                                 <span className={`inline-flex items-center gap-1.5 px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wide ${member.status === 'Active' ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'}`}>
                                    <span className={`w-1.5 h-1.5 rounded-full ${member.status === 'Active' ? 'bg-emerald-500' : 'bg-amber-500'}`}></span>
                                    {member.status}
                                 </span>
                              </td>
                              <td className="px-6 py-4 text-right">
                                 <button className="text-slate-400 hover:text-indigo-600 font-bold text-xs">Editar</button>
                              </td>
                           </tr>
                        ))}
                     </tbody>
                  </table>
               </div>
            </div>
          )}

          {/* --- TAB: NOTIFICATIONS (NEW) --- */}
          {activeTab === 'notifications' && (
             <div className="animate-in slide-in-from-right-4 duration-300">
                <h3 className="text-2xl font-black text-slate-900 mb-6">Preferencias de Alerta</h3>
                <div className="space-y-6">
                   {[
                      { title: 'Resumen Semanal', desc: 'Recibe un reporte de rendimiento cada lunes.' },
                      { title: 'Alertas de Billing', desc: 'Notificar cuando se consuma el 80% de los créditos.' },
                      { title: 'Testing Feedback', desc: 'Notificar cuando un test de QA finalice.' },
                      { title: 'Nuevos Leads', desc: 'Email inmediato cuando un agente capture un lead.' }
                   ].map((pref, idx) => (
                      <div key={idx} className="flex items-center justify-between p-4 bg-slate-50 border border-slate-100 rounded-2xl">
                         <div>
                            <h4 className="font-bold text-slate-800">{pref.title}</h4>
                            <p className="text-xs text-slate-500 mt-1">{pref.desc}</p>
                         </div>
                         <div className="relative inline-block w-12 mr-2 align-middle select-none transition duration-200 ease-in">
                            <input type="checkbox" name="toggle" id={`toggle-${idx}`} className="toggle-checkbox absolute block w-6 h-6 rounded-full bg-white border-4 appearance-none cursor-pointer border-slate-200 checked:right-0 checked:border-green-400 transition-all duration-300" defaultChecked={idx % 2 === 0} />
                            <label htmlFor={`toggle-${idx}`} className="toggle-label block overflow-hidden h-6 rounded-full bg-slate-200 cursor-pointer checked:bg-green-400"></label>
                         </div>
                      </div>
                   ))}
                </div>
             </div>
          )}

          {/* --- TAB: SECURITY --- */}
          {activeTab === 'security' && (
            <div className="animate-in slide-in-from-right-4 duration-300">
               <h3 className="text-2xl font-black text-slate-900 mb-6">Credenciales de API</h3>
               
               <div className="bg-amber-50 border border-amber-100 rounded-2xl p-4 mb-8 flex gap-3 text-amber-800 text-sm font-medium">
                  <Shield size={20} className="flex-shrink-0 mt-0.5" />
                  <p>Estas claves permiten acceso programático total a tus agentes. No las compartas en repositorios públicos.</p>
               </div>

               <div className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Production API Key</label>
                    <div className="flex gap-2">
                      <div className="relative flex-1">
                        <input 
                          type="password" 
                          value="sk-live_51M0...92xL" 
                          disabled 
                          className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl font-mono text-slate-600 tracking-wider" 
                        />
                      </div>
                      <button className="bg-white border border-slate-200 p-3 rounded-xl text-slate-500 hover:text-indigo-600 hover:border-indigo-200 transition-all" title="Copiar">
                        <Copy size={20} />
                      </button>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Test Environment Key</label>
                    <div className="flex gap-2">
                      <div className="relative flex-1">
                        <input 
                          type="text" 
                          value="sk-test_88X9...11mP" 
                          disabled 
                          className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl font-mono text-slate-600 tracking-wider" 
                        />
                      </div>
                      <button 
                        onClick={() => notify("Clave de prueba copiada", "success")}
                        className="bg-white border border-slate-200 p-3 rounded-xl text-slate-500 hover:text-indigo-600 hover:border-indigo-200 transition-all"
                      >
                        <Copy size={20} />
                      </button>
                      <button 
                        onClick={() => notify("Clave regenerada exitosamente", "success")}
                        className="bg-white border border-slate-200 p-3 rounded-xl text-slate-500 hover:text-indigo-600 hover:border-indigo-200 transition-all" 
                        title="Regenerar"
                      >
                        <RefreshCw size={20} />
                      </button>
                    </div>
                  </div>
               </div>
            </div>
          )}

          {/* --- TAB: BILLING --- */}
          {activeTab === 'billing' && (
            <div className="animate-in slide-in-from-right-4 duration-300">
               <h3 className="text-2xl font-black text-slate-900 mb-6">Plan & Consumo</h3>
               
               <div className="bg-gradient-to-r from-indigo-600 to-indigo-800 rounded-[2rem] p-8 text-white mb-8 relative overflow-hidden shadow-2xl shadow-indigo-200">
                  <div className="relative z-10">
                    <p className="text-indigo-200 font-bold uppercase tracking-widest text-xs mb-1">Plan Actual</p>
                    <div className="flex items-end gap-2 mb-6">
                      <h2 className="text-4xl font-black">Pro Builder</h2>
                      <span className="mb-1.5 text-indigo-300 font-medium">/ mes</span>
                    </div>
                    
                    <div className="space-y-4">
                      <div>
                        <div className="flex justify-between text-xs font-bold mb-2 uppercase tracking-wide">
                          <span>Créditos de Voz</span>
                          <span>1,450 / 5,000 min</span>
                        </div>
                        <div className="w-full bg-indigo-900/50 h-2 rounded-full overflow-hidden">
                          <div className="bg-emerald-400 h-full w-[29%]"></div>
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between text-xs font-bold mb-2 uppercase tracking-wide">
                          <span>Agentes Activos</span>
                          <span>3 / 10</span>
                        </div>
                        <div className="w-full bg-indigo-900/50 h-2 rounded-full overflow-hidden">
                          <div className="bg-amber-400 h-full w-[30%]"></div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <CreditCard size={180} className="absolute -bottom-10 -right-10 opacity-10 rotate-12" />
               </div>

               <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                 <div className="p-5 border border-slate-100 rounded-2xl">
                   <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-2">Próxima Factura</p>
                   <p className="text-2xl font-black text-slate-900">Oct 24, 2023</p>
                   <p className="text-slate-500 text-sm">$49.00 USD</p>
                 </div>
                 <div className="p-5 border border-slate-100 rounded-2xl">
                   <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-2">Método de Pago</p>
                   <div className="flex items-center gap-2">
                     <div className="bg-slate-800 text-white text-[10px] font-bold px-1.5 rounded">VISA</div>
                     <p className="text-lg font-bold text-slate-900">•••• 4242</p>
                   </div>
                   <button className="text-indigo-600 text-sm font-bold mt-1 hover:underline">Cambiar tarjeta</button>
                 </div>
               </div>

               <h4 className="font-bold text-slate-800 mb-4">Historial de Transacciones</h4>
               <div className="bg-slate-50 rounded-2xl border border-slate-100 overflow-hidden">
                  {[
                     { date: 'Sep 24, 2023', id: 'INV-001', amount: '$49.00', status: 'Paid' },
                     { date: 'Aug 24, 2023', id: 'INV-002', amount: '$49.00', status: 'Paid' },
                     { date: 'Jul 24, 2023', id: 'INV-003', amount: '$49.00', status: 'Paid' },
                  ].map((inv, i) => (
                     <div key={i} className="flex justify-between items-center px-6 py-4 border-b border-slate-100 last:border-0 hover:bg-white transition-colors">
                        <div className="flex items-center gap-4">
                           <div className="p-2 bg-indigo-100 text-indigo-600 rounded-lg"><Receipt size={16} /></div>
                           <div>
                              <p className="text-sm font-bold text-slate-800">Pro Plan - {inv.date}</p>
                              <p className="text-xs text-slate-400">{inv.id}</p>
                           </div>
                        </div>
                        <div className="text-right">
                           <p className="text-sm font-bold text-slate-800">{inv.amount}</p>
                           <span className="text-[10px] text-emerald-600 font-bold bg-emerald-50 px-2 py-0.5 rounded uppercase tracking-wide">{inv.status}</span>
                        </div>
                     </div>
                  ))}
               </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default Settings;
