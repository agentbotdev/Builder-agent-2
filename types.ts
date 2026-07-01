
export type AgentStatus = 
  | 'intake'        // Fase 1: Formulario
  | 'pre-discovery' // Fase 1.5: Review Scraping & Form
  | 'discovery'     // Fase 2: Chat Discovery
  | 'preview'       // Fase 3: Previsualización Docs
  | 'llamada_1'     // Fase 4: Primera Llamada
  | 'testing'       // Fase 5: Testeo y Tickets
  | 'llamada_2'     // Fase 6: Segunda Llamada (Correcciones)
  | 'produccion';   // Fase 7: Entrega Final

export interface IntakeData {
  business_name: string;
  sector: string;
  website_url: string;
  description: string;
}

export interface Ticket {
  id: string;
  type: 'bug' | 'improvement' | 'content';
  description: string;
  status: 'open' | 'resolved';
}

export interface ClientContact {
  id: string;
  name: string;
  role: string;
  email: string;
  phone?: string;
}

export interface KnowledgeFile {
  id: string;
  name: string;
  type: 'pdf' | 'doc' | 'txt' | 'link';
  size: string;
  uploaded_at: string;
}

export interface Company {
  id: string;
  name: string;
  sector: string;
  website: string;
  description: string;
  scraping_data?: string;
  insights?: string[];
  logo_initials?: string;
  contact_email?: string;
  created_at: string;
  contacts?: ClientContact[];
  knowledge_base?: KnowledgeFile[];
}

export interface Agent {
  id: string;
  user_id: string;
  agent_id: string;
  nombre: string;
  status: AgentStatus;
  fase_actual: 1 | 2 | 3 | 4 | 5 | 6 | 7;
  created_at: string;
  updated_at: string;
  config_intake?: IntakeData;
  company_id?: string;
  scraping_data?: string; 
  insights?: string[];
  tickets?: Ticket[];
}

export interface Message {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: string;
}

export interface Voice {
  id: string;
  name: string;
  provider: 'ElevenLabs' | 'OpenAI' | 'PlayHT' | 'Retell';
  gender: 'Male' | 'Female';
  accent: string;
  preview_url?: string;
  tags: string[];
}

export interface ToolDefinition {
  id: string;
  name: string;
  description: string;
  schema: string; // JSON string
  category: 'CRM' | 'Utility' | 'Calendar' | 'Payment';
}
