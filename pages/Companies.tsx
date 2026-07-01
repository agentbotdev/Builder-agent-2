
import React, { useState } from 'react';
import { useAgentStore } from '../store';
import { 
  Building2, 
  Search, 
  Plus, 
  Globe, 
  FileText, 
  Database, 
  Lightbulb, 
  Save, 
  Trash2, 
  PenLine, 
  ChevronRight,
  Briefcase,
  Users,
  FolderOpen,
  Upload,
  File,
  Phone,
  Mail,
  MoreVertical,
  Activity
} from 'lucide-react';
import { Company, ClientContact, KnowledgeFile } from '../types';

type Tab = 'profile' | 'contacts' | 'knowledge' | 'strategy';

const Companies: React.FC = () => {
  const { companies, addCompany, updateCompany, deleteCompany, notify, agents } = useAgentStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCompanyId, setSelectedCompanyId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<Tab>('profile');
  const [isEditing, setIsEditing] = useState(false);

  // Local state for the form
  const [formData, setFormData] = useState<Partial<Company>>({});

  const filteredCompanies = companies.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    c.sector.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const selectedCompany = companies.find(c => c.id === selectedCompanyId);
  const activeAgentsCount = agents.filter(a => a.company_id === selectedCompanyId).length;

  const handleSelectCompany = (company: Company) => {
    setSelectedCompanyId(company.id);
    setFormData(company);
    setIsEditing(false);
    setActiveTab('profile');
  };

  const handleCreateNew = () => {
    const newId = Math.random().toString(36).substr(2, 9);
    const newCompany: Company = {
      id: newId,
      name: "Nueva Empresa",
      sector: "Tecnología",
      website: "https://",
      description: "Descripción de la empresa...",
      created_at: new Date().toISOString(),
      logo_initials: "NE",
      contacts: [],
      knowledge_base: []
    };
    addCompany(newCompany);
    handleSelectCompany(newCompany);
    setIsEditing(true);
    notify("Nueva empresa creada. Completa los datos.", "success");
  };

  const handleSave = () => {
    if (selectedCompanyId && formData) {
      updateCompany(selectedCompanyId, formData);
      setIsEditing(false);
      notify("Datos de empresa actualizados correctamente.", "success");
    }
  };

  const handleDelete = () => {
    if (selectedCompanyId && window.confirm("¿Seguro que deseas eliminar esta empresa y toda su data asociada?")) {
      deleteCompany(selectedCompanyId);
      setSelectedCompanyId(null);
      notify("Empresa eliminada.", "info");
    }
  };

  // Mock functions for sub-lists
  const addContact = () => {
    const newContact: ClientContact = { id: Date.now().toString(), name: 'Nuevo Contacto', role: 'Staff', email: 'email@empresa.com' };
    setFormData({ ...formData, contacts: [...(formData.contacts || []), newContact] });
  };

  const removeContact = (id: string) => {
    setFormData({ ...formData, contacts: formData.contacts?.filter(c => c.id !== id) });
  };

  const uploadFile = () => {
    const newFile: KnowledgeFile = { 
      id: Date.now().toString(), 
      name: `Documento_${Math.floor(Math.random()*100)}.pdf`, 
      type: 'pdf', 
      size: '1.2 MB', 
      uploaded_at: new Date().toISOString().split('T')[0] 
    };
    setFormData({ ...formData, knowledge_base: [...(formData.knowledge_base || []), newFile] });
    notify("Archivo simulado subido exitosamente", "success");
  };

  const removeFile = (id: string) => {
    setFormData({ ...formData, knowledge_base: formData.knowledge_base?.filter(f => f.id !== id) });
  };

  const renderTabContent = () => {
    if (!formData) return null;

    switch (activeTab) {
      case 'profile':
        return (
          <div className="space-y-6 animate-in fade-in duration-300">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Nombre Comercial</label>
                <div className="relative">
                  <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                  <input 
                    type="text" 
                    value={formData.name || ''}
                    disabled={!isEditing}
                    onChange={e => setFormData({...formData, name: e.target.value})}
                    className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-100 rounded-xl font-bold text-slate-700 outline-none focus:ring-2 focus:ring-indigo-500/20 disabled:bg-slate-50 disabled:text-slate-500"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Sector / Industria</label>
                <div className="relative">
                  <Briefcase className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                  <input 
                    type="text" 
                    value={formData.sector || ''}
                    disabled={!isEditing}
                    onChange={e => setFormData({...formData, sector: e.target.value})}
                    className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-100 rounded-xl font-bold text-slate-700 outline-none focus:ring-2 focus:ring-indigo-500/20 disabled:bg-slate-50 disabled:text-slate-500"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Sitio Web</label>
                <div className="relative">
                  <Globe className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                  <input 
                    type="text" 
                    value={formData.website || ''}
                    disabled={!isEditing}
                    onChange={e => setFormData({...formData, website: e.target.value})}
                    className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-100 rounded-xl font-bold text-slate-700 outline-none focus:ring-2 focus:ring-indigo-500/20 disabled:bg-slate-50 disabled:text-slate-500"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Iniciales Logo</label>
                <input 
                  type="text" 
                  maxLength={2}
                  value={formData.logo_initials || ''}
                  disabled={!isEditing}
                  onChange={e => setFormData({...formData, logo_initials: e.target.value.toUpperCase()})}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl font-bold text-slate-700 outline-none focus:ring-2 focus:ring-indigo-500/20 disabled:bg-slate-50 disabled:text-slate-500 uppercase"
                />
              </div>
            </div>
            
            <div className="space-y-2 mt-6">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1 flex items-center gap-2">
                <FileText size={12} /> Descripción del Negocio (Brief)
              </label>
              <textarea 
                rows={4}
                value={formData.description || ''}
                disabled={!isEditing}
                onChange={e => setFormData({...formData, description: e.target.value})}
                className="w-full p-4 bg-slate-50 border border-slate-100 rounded-xl font-medium text-slate-700 outline-none focus:ring-2 focus:ring-indigo-500/20 disabled:bg-slate-50 resize-none"
              />
            </div>
          </div>
        );
      
      case 'contacts':
        return (
          <div className="space-y-6 animate-in fade-in duration-300">
             <div className="flex justify-between items-center mb-4">
                <h4 className="font-bold text-slate-700">Stakeholders</h4>
                {isEditing && (
                  <button onClick={addContact} className="text-xs bg-indigo-50 text-indigo-600 px-3 py-1.5 rounded-lg font-bold hover:bg-indigo-100 transition-colors">
                    + Agregar Contacto
                  </button>
                )}
             </div>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {formData.contacts?.map((contact) => (
                  <div key={contact.id} className="bg-white border border-slate-100 p-4 rounded-xl shadow-sm flex items-start gap-4 group">
                     <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center text-slate-400 font-bold">
                        {contact.name.charAt(0)}
                     </div>
                     <div className="flex-1 min-w-0">
                        {isEditing ? (
                          <div className="space-y-2">
                             <input className="w-full border-b border-slate-200 text-sm font-bold outline-none" value={contact.name} onChange={e => {
                                const newContacts = formData.contacts?.map(c => c.id === contact.id ? {...c, name: e.target.value} : c);
                                setFormData({...formData, contacts: newContacts});
                             }} />
                             <input className="w-full border-b border-slate-200 text-xs text-slate-500 outline-none" value={contact.role} onChange={e => {
                                const newContacts = formData.contacts?.map(c => c.id === contact.id ? {...c, role: e.target.value} : c);
                                setFormData({...formData, contacts: newContacts});
                             }} />
                             <input className="w-full border-b border-slate-200 text-xs text-slate-500 outline-none" value={contact.email} onChange={e => {
                                const newContacts = formData.contacts?.map(c => c.id === contact.id ? {...c, email: e.target.value} : c);
                                setFormData({...formData, contacts: newContacts});
                             }} />
                          </div>
                        ) : (
                          <>
                            <h5 className="font-bold text-slate-800 truncate">{contact.name}</h5>
                            <p className="text-xs text-indigo-500 font-medium mb-1">{contact.role}</p>
                            <div className="flex flex-col gap-1 text-xs text-slate-400">
                               <span className="flex items-center gap-1"><Mail size={10} /> {contact.email}</span>
                               {contact.phone && <span className="flex items-center gap-1"><Phone size={10} /> {contact.phone}</span>}
                            </div>
                          </>
                        )}
                     </div>
                     {isEditing && (
                        <button onClick={() => removeContact(contact.id)} className="text-slate-300 hover:text-red-500 p-1">
                           <Trash2 size={14} />
                        </button>
                     )}
                  </div>
                ))}
                {(!formData.contacts || formData.contacts.length === 0) && (
                   <div className="col-span-2 text-center py-8 text-slate-400 text-sm italic bg-slate-50 rounded-xl border border-dashed border-slate-200">
                      No hay contactos registrados.
                   </div>
                )}
             </div>
          </div>
        );

      case 'knowledge':
        return (
          <div className="space-y-6 animate-in fade-in duration-300 h-full flex flex-col">
            <div className="flex items-center justify-between bg-indigo-50 p-4 rounded-xl border border-indigo-100">
               <div className="flex items-center gap-3">
                  <Database className="text-indigo-600" size={20} />
                  <div>
                     <h4 className="font-bold text-indigo-900 text-sm">Base de Conocimiento</h4>
                     <p className="text-xs text-indigo-600/80">Archivos que los agentes usarán para RAG (Retrieval Augmented Generation).</p>
                  </div>
               </div>
               {isEditing && (
                 <button onClick={uploadFile} className="flex items-center gap-2 bg-white text-indigo-600 px-3 py-1.5 rounded-lg text-xs font-bold shadow-sm hover:bg-indigo-50 transition-all">
                    <Upload size={14} /> Subir PDF
                 </button>
               )}
            </div>

            <div className="space-y-2">
               {formData.knowledge_base?.map(file => (
                  <div key={file.id} className="flex items-center justify-between p-3 bg-white border border-slate-100 rounded-xl hover:shadow-sm transition-all group">
                     <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-red-50 text-red-500 rounded-lg flex items-center justify-center">
                           <File size={16} />
                        </div>
                        <div>
                           <p className="text-sm font-bold text-slate-700">{file.name}</p>
                           <p className="text-[10px] text-slate-400 uppercase font-bold">{file.type} • {file.size} • {file.uploaded_at}</p>
                        </div>
                     </div>
                     <div className="flex items-center gap-2">
                        {isEditing && (
                           <button onClick={() => removeFile(file.id)} className="p-2 text-slate-300 hover:text-red-500 transition-colors">
                              <Trash2 size={16} />
                           </button>
                        )}
                     </div>
                  </div>
               ))}
               {(!formData.knowledge_base || formData.knowledge_base.length === 0) && (
                  <div className="text-center py-12 text-slate-400 text-sm bg-slate-50/50 rounded-xl border border-dashed border-slate-200">
                     <FolderOpen size={32} className="mx-auto mb-2 opacity-50" />
                     <p>La bóveda está vacía.</p>
                  </div>
               )}
            </div>

            <div className="mt-auto pt-6 border-t border-slate-100">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1 flex items-center gap-2 mb-2">
                Scraping Data (Raw)
              </label>
              <textarea 
                value={formData.scraping_data || ''}
                disabled={!isEditing}
                onChange={e => setFormData({...formData, scraping_data: e.target.value})}
                className="w-full h-32 p-4 bg-slate-900 border border-slate-800 rounded-xl font-mono text-xs text-emerald-400 outline-none focus:ring-2 focus:ring-indigo-500/50 disabled:opacity-80 resize-none"
                placeholder="Datos crudos del crawler..."
              />
            </div>
          </div>
        );

      case 'strategy':
        return (
          <div className="space-y-6 animate-in fade-in duration-300">
             <div className="bg-amber-50 border border-amber-100 p-4 rounded-xl flex items-start gap-3">
                <Lightbulb className="text-amber-600 mt-1" size={20} />
                <div>
                  <h4 className="text-sm font-bold text-amber-900">Insights de Discovery</h4>
                  <p className="text-xs text-amber-700 mt-1">Estos puntos clave son usados por los agentes para personalizar las conversaciones.</p>
                </div>
             </div>

             <div className="space-y-3">
                {formData.insights?.map((insight, idx) => (
                  <div key={idx} className="flex gap-3 items-start group">
                    <div className="mt-1 w-5 h-5 rounded-full bg-slate-100 flex items-center justify-center text-[10px] font-bold text-slate-500 border border-slate-200">
                      {idx + 1}
                    </div>
                    {isEditing ? (
                      <input 
                        type="text"
                        value={insight}
                        onChange={(e) => {
                          const newInsights = [...(formData.insights || [])];
                          newInsights[idx] = e.target.value;
                          setFormData({...formData, insights: newInsights});
                        }}
                        className="flex-1 bg-white border-b border-slate-200 focus:border-indigo-500 outline-none py-1 text-sm font-medium text-slate-700"
                      />
                    ) : (
                      <p className="text-sm font-medium text-slate-700 py-1">{insight}</p>
                    )}
                    {isEditing && (
                      <button 
                        onClick={() => {
                          const newInsights = formData.insights?.filter((_, i) => i !== idx);
                          setFormData({...formData, insights: newInsights});
                        }}
                        className="text-slate-300 hover:text-red-500 transition-colors"
                      >
                        <Trash2 size={16} />
                      </button>
                    )}
                  </div>
                ))}
                
                {isEditing && (
                  <button 
                    onClick={() => setFormData({...formData, insights: [...(formData.insights || []), "Nuevo insight..."]})}
                    className="flex items-center gap-2 text-xs font-bold text-indigo-600 mt-4 hover:bg-indigo-50 px-3 py-2 rounded-lg transition-colors"
                  >
                    <Plus size={14} /> Agregar Insight
                  </button>
                )}
             </div>
          </div>
        );
    }
  };

  return (
    <div className="max-w-7xl mx-auto pb-10 h-[calc(100vh-140px)] animate-in fade-in duration-500">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight leading-none mb-2">Portafolio de Empresas</h1>
          <p className="text-slate-400 font-medium text-lg">Centraliza la información estratégica de tus clientes.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 h-full">
        
        {/* LEFT PANEL: LIST */}
        <div className="lg:col-span-4 bg-white border border-slate-100 rounded-[2.5rem] p-6 shadow-sm flex flex-col overflow-hidden custom-shadow">
          <div className="flex gap-2 mb-6">
            <div className="relative flex-1">
              <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" />
              <input 
                type="text" 
                placeholder="Buscar empresa..." 
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                className="w-full bg-slate-50 border border-slate-100 rounded-2xl pl-12 pr-4 py-3 text-sm outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all"
              />
            </div>
            <button 
              onClick={handleCreateNew}
              className="bg-slate-900 text-white p-3 rounded-2xl hover:bg-slate-800 transition-all shadow-lg"
              title="Nueva Empresa"
            >
              <Plus size={20} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto space-y-3 pr-2 scrollbar-hide">
            {filteredCompanies.map(company => (
              <div 
                key={company.id}
                onClick={() => handleSelectCompany(company)}
                className={`p-5 rounded-[1.5rem] cursor-pointer transition-all border group relative overflow-hidden ${
                  selectedCompanyId === company.id 
                    ? 'bg-indigo-600 border-indigo-600 shadow-xl shadow-indigo-200' 
                    : 'bg-white border-slate-100 hover:border-indigo-100 hover:shadow-md'
                }`}
              >
                <div className="flex items-center gap-4 relative z-10">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-black text-lg shadow-sm ${
                    selectedCompanyId === company.id ? 'bg-white text-indigo-600' : 'bg-slate-100 text-slate-400 group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-colors'
                  }`}>
                    {company.logo_initials || company.name.substring(0,2).toUpperCase()}
                  </div>
                  <div className="flex-1 overflow-hidden">
                    <h4 className={`font-bold truncate text-lg ${selectedCompanyId === company.id ? 'text-white' : 'text-slate-800'}`}>
                      {company.name}
                    </h4>
                    <p className={`text-xs font-medium truncate ${selectedCompanyId === company.id ? 'text-indigo-200' : 'text-slate-400'}`}>
                      {company.sector}
                    </p>
                  </div>
                  {selectedCompanyId === company.id && <ChevronRight size={20} className="text-white opacity-50" />}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT PANEL: DETAIL */}
        <div className="lg:col-span-8 h-full">
          {selectedCompany ? (
            <div className="bg-white border border-slate-100 rounded-[2.5rem] shadow-sm flex flex-col h-full custom-shadow overflow-hidden relative">
              
              {/* Header */}
              <div className="px-8 py-6 border-b border-slate-50 flex items-center justify-between bg-white z-20">
                <div className="flex items-center gap-4">
                   <div className="w-14 h-14 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center text-white font-black text-2xl shadow-lg">
                      {selectedCompany.logo_initials}
                   </div>
                   <div>
                      <h2 className="text-2xl font-black text-slate-900 leading-none">{selectedCompany.name}</h2>
                      <div className="flex items-center gap-4 mt-1.5">
                         <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-500 text-[10px] font-bold uppercase tracking-wide border border-slate-200">
                            {selectedCompany.sector}
                         </span>
                         <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-wide">
                            <Activity size={12} className="text-emerald-500" />
                            <span>Score: 92/100</span>
                         </div>
                         <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-wide">
                            <Database size={12} className="text-indigo-500" />
                            <span>{activeAgentsCount} Agentes</span>
                         </div>
                      </div>
                   </div>
                </div>

                <div className="flex gap-2">
                   {!isEditing ? (
                      <button 
                        onClick={() => setIsEditing(true)}
                        className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-50 text-slate-600 font-bold text-sm hover:bg-slate-100 transition-all"
                      >
                        <PenLine size={16} /> Editar
                      </button>
                   ) : (
                      <div className="flex gap-2">
                        <button 
                          onClick={() => { setIsEditing(false); setFormData(selectedCompany); }}
                          className="px-5 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-500 font-bold text-sm hover:bg-slate-50 transition-all"
                        >
                          Cancelar
                        </button>
                        <button 
                          onClick={handleSave}
                          className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-indigo-600 text-white font-bold text-sm hover:bg-indigo-700 shadow-lg shadow-indigo-200 transition-all active:scale-95"
                        >
                          <Save size={16} /> Guardar
                        </button>
                      </div>
                   )}
                   <button 
                      onClick={handleDelete}
                      className="p-3 rounded-xl bg-white border border-slate-100 text-slate-300 hover:text-red-500 hover:bg-red-50 transition-all"
                   >
                      <Trash2 size={18} />
                   </button>
                </div>
              </div>

              {/* Tabs Navigation */}
              <div className="px-8 pt-6 pb-0 flex gap-6 border-b border-slate-50">
                 <button 
                    onClick={() => setActiveTab('profile')}
                    className={`pb-4 text-sm font-bold transition-all border-b-2 flex items-center gap-2 ${activeTab === 'profile' ? 'text-indigo-600 border-indigo-600' : 'text-slate-400 border-transparent hover:text-slate-600'}`}
                 >
                    <Building2 size={14} /> Perfil
                 </button>
                 <button 
                    onClick={() => setActiveTab('contacts')}
                    className={`pb-4 text-sm font-bold transition-all border-b-2 flex items-center gap-2 ${activeTab === 'contacts' ? 'text-indigo-600 border-indigo-600' : 'text-slate-400 border-transparent hover:text-slate-600'}`}
                 >
                    <Users size={14} /> Contactos
                 </button>
                 <button 
                    onClick={() => setActiveTab('knowledge')}
                    className={`pb-4 text-sm font-bold transition-all border-b-2 flex items-center gap-2 ${activeTab === 'knowledge' ? 'text-indigo-600 border-indigo-600' : 'text-slate-400 border-transparent hover:text-slate-600'}`}
                 >
                    <FolderOpen size={14} /> Base de Conocimiento
                 </button>
                 <button 
                    onClick={() => setActiveTab('strategy')}
                    className={`pb-4 text-sm font-bold transition-all border-b-2 flex items-center gap-2 ${activeTab === 'strategy' ? 'text-indigo-600 border-indigo-600' : 'text-slate-400 border-transparent hover:text-slate-600'}`}
                 >
                    <Lightbulb size={14} /> Estrategia
                 </button>
              </div>

              {/* Content Area */}
              <div className="p-8 flex-1 overflow-y-auto bg-slate-50/50">
                 {renderTabContent()}
              </div>

            </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-slate-300 bg-slate-50/50 rounded-[2.5rem] border border-dashed border-slate-200">
              <div className="w-20 h-20 bg-slate-100 rounded-[2rem] flex items-center justify-center mb-4">
                 <Building2 size={40} className="opacity-50" />
              </div>
              <p className="font-bold text-lg text-slate-400">Selecciona una empresa para gestionar su data</p>
              <p className="text-sm font-medium text-slate-300 mt-2">O crea una nueva para comenzar</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default Companies;
