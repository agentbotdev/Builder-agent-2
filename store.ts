
import { create } from 'zustand';
import { Agent, AgentStatus, Company, Voice, ToolDefinition } from './types';

interface Notification {
  message: string;
  type: 'success' | 'error' | 'info';
}

interface User {
  name: string;
  email: string;
  avatar?: string;
  isGoogle?: boolean;
  role?: string;
  company?: string;
}

interface AgentStore {
  // Auth State
  isAuthenticated: boolean;
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  register: (name: string, email: string, password: string) => Promise<boolean>;
  loginWithGoogle: () => Promise<boolean>;
  logout: () => void;
  updateUser: (data: Partial<User>) => void;

  // Company State
  companies: Company[];
  addCompany: (company: Company) => void;
  updateCompany: (id: string, data: Partial<Company>) => void;
  deleteCompany: (id: string) => void;

  // Global Assets
  voices: Voice[];
  tools: ToolDefinition[];

  // Agent State
  agents: Agent[];
  currentAgent: Agent | null;
  loading: boolean;
  error: string | null;
  notification: Notification | null;
  setAgents: (agents: Agent[]) => void;
  setCurrentAgent: (agent: Agent | null) => void;
  addAgent: (agent: Agent) => void;
  updateAgentStatus: (agentId: string, status: AgentStatus, fase: number, extraData?: Partial<Agent>) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  notify: (message: string, type?: 'success' | 'error' | 'info') => void;
  clearNotification: () => void;
}

const INITIAL_COMPANIES: Company[] = [
  {
    id: 'c1',
    name: "Gourmet Coffee Roasters",
    sector: "Alimentación y Bebidas",
    website: "https://gourmetcoffee.example.com",
    description: "Tostadores de café de especialidad que venden suscripciones mensuales a oficinas.",
    logo_initials: "GC",
    scraping_data: "OFFER: Premium Beans, Office Delivery. \nLOCATIONS: Palermo, Recoleta.\nPRICING: Tiered subscriptions.",
    insights: ["Cliente valora procedencia ética", "Tono sofisticado", "Foco en B2B"],
    created_at: new Date().toISOString(),
    contacts: [
      { id: 'ct1', name: 'Roberto Bean', role: 'CEO', email: 'roberto@gourmet.com', phone: '+5491155556666' }
    ],
    knowledge_base: [
      { id: 'k1', name: 'Lista_Precios_2024.pdf', type: 'pdf', size: '2.4 MB', uploaded_at: '2023-10-01' },
      { id: 'k2', name: 'Manual_Marca.pdf', type: 'pdf', size: '5.1 MB', uploaded_at: '2023-09-15' }
    ]
  },
  {
    id: 'c2',
    name: "Hotel Ayres del Champaquí",
    sector: "Hotelería",
    website: "https://hotelayres.com",
    description: "Hotel boutique en las sierras con spa y actividades outdoor.",
    logo_initials: "HA",
    scraping_data: "AMENITIES: Spa, Pool, Trekking. \nCHECKIN: 14:00. \nPOLICY: No pets allowed.",
    insights: ["Público: Parejas y familias", "Temporada alta: Enero/Febrero", "Upsell: Masajes"],
    created_at: new Date().toISOString(),
    contacts: [
      { id: 'ct2', name: 'Lucía Sierras', role: 'Gerente Comercial', email: 'lucia@ayres.com' }
    ],
    knowledge_base: []
  }
];

const INITIAL_VOICES: Voice[] = [
  { id: 'v1', name: 'Sara', provider: 'ElevenLabs', gender: 'Female', accent: 'Mexicano Neutro', tags: ['Calm', 'Professional'] },
  { id: 'v2', name: 'Matías', provider: 'Retell', gender: 'Male', accent: 'Argentino Rioplatense', tags: ['Energetic', 'Sales'] },
  { id: 'v3', name: 'Elena', provider: 'OpenAI', gender: 'Female', accent: 'Español España', tags: ['Formal', 'News'] },
  { id: 'v4', name: 'Alex', provider: 'ElevenLabs', gender: 'Male', accent: 'American English', tags: ['Deep', 'Narrative'] },
];

const INITIAL_TOOLS: ToolDefinition[] = [
  { 
    id: 't1', 
    name: 'calendar_check', 
    description: 'Check availability in Google Calendar', 
    category: 'Calendar',
    schema: '{\n  "type": "function",\n  "function": {\n    "name": "calendar_check",\n    "parameters": {\n      "type": "object",\n      "properties": {\n        "date": {"type": "string"}\n      }\n    }\n  }\n}' 
  },
  { 
    id: 't2', 
    name: 'crm_create_lead', 
    description: 'Create a new lead in HubSpot CRM', 
    category: 'CRM',
    schema: '{\n  "type": "function",\n  "function": {\n    "name": "crm_create_lead",\n    "parameters": {\n      "type": "object",\n      "properties": {\n        "email": {"type": "string"},\n        "name": {"type": "string"}\n      }\n    }\n  }\n}' 
  },
];

const INITIAL_AGENTS: Agent[] = [
  {
    id: 'demo-ready-sofia',
    user_id: 'u1',
    agent_id: 'ag-demo-call',
    nombre: '🚀 Demo: Test de Voz Real',
    status: 'llamada_1', 
    fase_actual: 4,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    config_intake: {
      business_name: "Gourmet Coffee Roasters",
      sector: "Alimentación y Bebidas",
      website_url: "https://gourmetcoffee.example.com",
      description: "Tostadores de café de especialidad..."
    },
    insights: [
      "El cliente valora la procedencia ética del grano",
      "Principal objeción: Precio vs cápsulas",
      "Tono: Sofisticado pero cercano"
    ],
    tickets: [],
    company_id: 'c1'
  },
  {
    id: 'hotel-ayres-demo',
    user_id: 'u1',
    agent_id: 'ag-hotel-demo',
    nombre: 'Hotel Ayres - Luxury Stay',
    status: 'produccion', 
    fase_actual: 7,
    created_at: new Date(Date.now() - 172800000).toISOString(),
    updated_at: new Date().toISOString(),
    config_intake: {
      business_name: "Hotel Ayres del Champaquí",
      sector: "Hotelería",
      website_url: "https://hotelayres.com",
      description: "Hotel boutique en las sierras."
    },
    company_id: 'c2'
  }
];

export const useAgentStore = create<AgentStore>((set) => ({
  // Auth Logic
  isAuthenticated: false,
  user: null,
  login: async (email, password) => {
    if (email === 'dev' && password === 'dev') {
      set({ 
        isAuthenticated: true, 
        user: { name: 'Developer', email: 'dev@agentbot.io', avatar: 'DV', role: 'Admin', company: 'Indie Hacker Inc.' } 
      });
      return true;
    }
    return false;
  },
  register: async (name, email, password) => {
    set({
      isAuthenticated: true,
      user: { name, email, avatar: name.substring(0, 2).toUpperCase(), role: 'Owner', company: 'Mi Startup' }
    });
    return true;
  },
  loginWithGoogle: async () => {
    await new Promise(resolve => setTimeout(resolve, 1500));
    set({
      isAuthenticated: true,
      user: { 
        name: 'Ignacio Demo', 
        email: 'ignacio@gmail.com', 
        avatar: 'IG',
        isGoogle: true,
        role: 'CTO',
        company: 'Demo Corp'
      }
    });
    return true;
  },
  logout: () => set({ isAuthenticated: false, user: null }),
  updateUser: (data) => set((state) => ({ user: state.user ? { ...state.user, ...data } : null })),

  // Global Assets
  voices: INITIAL_VOICES,
  tools: INITIAL_TOOLS,

  // Company Logic
  companies: INITIAL_COMPANIES,
  addCompany: (company) => set((state) => ({ companies: [company, ...state.companies] })),
  updateCompany: (id, data) => set((state) => ({
    companies: state.companies.map(c => c.id === id ? { ...c, ...data } : c)
  })),
  deleteCompany: (id) => set((state) => ({
    companies: state.companies.filter(c => c.id !== id)
  })),

  // Agent Logic
  agents: INITIAL_AGENTS,
  currentAgent: null,
  loading: false,
  error: null,
  notification: null,
  setAgents: (agents) => set({ agents }),
  setCurrentAgent: (agent) => set({ currentAgent: agent }),
  addAgent: (agent) => set((state) => ({ agents: [agent, ...state.agents] })),
  updateAgentStatus: (agentId, status, fase, extraData = {}) => set((state) => ({
    agents: state.agents.map(a => a.id === agentId ? { ...a, ...extraData, status, fase_actual: fase as any } : a),
    currentAgent: state.currentAgent?.id === agentId ? { ...state.currentAgent, ...extraData, status, fase_actual: fase as any } : state.currentAgent
  })),
  setLoading: (loading) => set({ loading }),
  setError: (error) => set({ error }),
  notify: (message, type = 'info') => {
    set({ notification: { message, type } });
    setTimeout(() => {
      set((state) => {
        if (state.notification?.message === message) return { notification: null };
        return state;
      });
    }, 5000);
  },
  clearNotification: () => set({ notification: null }),
}));
