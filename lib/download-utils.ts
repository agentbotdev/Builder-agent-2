
/**
 * Utility for robust file downloads and Document Generation Engine
 * STANDARDS: Based on AgentBot Builder Methodology v2.0
 */

import { Agent } from "../types";

export type FileExtension = 'txt' | 'json' | 'md' | 'pdf' | 'yaml';

interface DownloadOptions {
  fileName: string;
  extension: FileExtension;
  mimeType?: string;
}

/**
 * Trigger a browser download of a string or blob with correct encoding
 */
export const downloadFile = (content: string | Blob, options: DownloadOptions): boolean => {
  try {
    if (!content) throw new Error("No content provided for download");
    
    let blob: Blob;
    
    if (content instanceof Blob) {
      blob = content;
    } else {
      // For text based files, add BOM for Windows compatibility (UTF-8)
      // This ensures characters like 'ñ', 'á', emojis render correctly in Excel/Notepad
      const bom = new Uint8Array([0xEF, 0xBB, 0xBF]);
      blob = new Blob([bom, content], { 
        type: options.mimeType || getMimeType(options.extension) 
      });
    }
    
    if (blob.size === 0) throw new Error("Generated file is empty");

    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    
    // Sanitize filename
    const safeName = options.fileName.replace(/[^a-z0-9_\-\.]/gi, '_');
    const fullFileName = safeName.endsWith(`.${options.extension}`) 
      ? safeName 
      : `${safeName}.${options.extension}`;

    link.href = url;
    link.download = fullFileName;
    document.body.appendChild(link);
    link.click();
    
    setTimeout(() => {
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    }, 100);

    return true;
  } catch (error) {
    console.error("Download failed:", error);
    return false;
  }
};

const getMimeType = (ext: FileExtension): string => {
  switch (ext) {
    case 'json': return 'application/json;charset=utf-8';
    case 'md': return 'text/markdown;charset=utf-8';
    case 'pdf': return 'application/pdf';
    case 'yaml': return 'text/yaml;charset=utf-8';
    case 'txt': return 'text/plain;charset=utf-8';
    default: return 'text/plain;charset=utf-8';
  }
};

// --- DOCUMENT GENERATORS (ENHANCED) ---

export const generateBriefInitial = (agent: Agent) => {
  return `
# BRIEF INICIAL DEL PROYECTO
# ${agent.config_intake?.business_name?.toUpperCase() || 'EMPRESA'}

**Project ID:** ${agent.id}
**Fecha de Generación:** ${new Date().toLocaleDateString()}
**Generado por:** AGENTE 1 (Analizador + Web Scraper)

---

## 1. INFORMACIÓN DE CONTACTO & NEGOCIO
- **Cliente:** ${agent.user_id || 'Usuario'}
- **Negocio:** ${agent.config_intake?.business_name || 'N/A'}
- **Rubro:** ${agent.config_intake?.sector || 'N/A'}
- **Web:** ${agent.config_intake?.website_url || 'N/A'}

---

## 2. OBJETIVO ESTRATÉGICO
### Descripción del Usuario:
"${agent.config_intake?.description || 'Sin descripción'}"

### Objetivos Detectados:
1. Automatización de atención al cliente.
2. Cualificación de leads entrantes.
3. Disponibilidad 24/7.

---

## 3. REPORTE DE DIGITAL SCAN (SCRAPING)
Este contenido ha sido extraído automáticamente del sitio web del cliente:

${agent.scraping_data || "No se pudo realizar el scraping profundo."}

---
**Fin del Brief Inicial v2.0**
  `.trim();
};

export const generateDiscoveryResults = (agent: Agent) => {
  return `
# DISCOVERY - RESULTADOS DE PROFUNDIZACIÓN
# ${agent.config_intake?.business_name?.toUpperCase() || 'EMPRESA'}

**Fecha de Discovery:** ${new Date().toLocaleDateString()}
**Conductor:** Martina - Consultora Digital (AI)

---

## 1. RESUMEN EJECUTIVO
Se ha realizado una sesión de discovery interactiva para validar hipótesis del scraping y definir reglas de negocio.

---

## 2. INSIGHTS ESTRATÉGICOS
${agent.insights?.map((i, idx) => `### Insight #${idx + 1}\n${i}`).join('\n\n') || "Pendiente de validación."}

---

## 3. DEFINICIÓN DEL AGENTE (PERSONA)
- **Nombre:** ${agent.nombre}
- **Rol:** Asistente Virtual Especializado
- **Tono de Voz:** Profesional, Empático y Resolutivo.
- **Restricciones:** 
  - No discutir política o religión.
  - No ofrecer descuentos fuera de política.

---

## 4. INTEGRACIONES REQUERIDAS
- [ ] CRM (HubSpot/Salesforce)
- [ ] Calendario (Google Calendar/Calendly)
- [ ] Base de Conocimiento (Docs/PDFs)

---
**Fin del Documento Discovery v2.0**
  `.trim();
};

export const generatePVA7Bloques = (agent: Agent) => {
  return `
# PVA - PROCESO DE VENTA AUTOMATIZABLE (7 BLOQUES)
# ${agent.config_intake?.business_name?.toUpperCase() || 'EMPRESA'}

**Generado por:** AGENTE 3 (Consultor Voz PVA)
**Metodología:** Conversational Flow v2

---

## BLOQUE 1: APERTURA & ENGAGEMENT
**Objetivo:** Romper el hielo y validar interlocutor.
**Script Base:**
"Hola, hablo con el encargado de [Area]? Soy ${agent.nombre} de ${agent.config_intake?.business_name || 'la empresa'}..."

## BLOQUE 2: INDAGACIÓN (QUALIFICATION)
**Preguntas Filtro:**
1. Necesidad actual.
2. Presupuesto aproximado.
3. Plazo de decisión.

## BLOQUE 3: PRESENTACIÓN DE VALOR
**Pitch Adaptativo:**
Presentar solución basada en los dolores detectados en el Discovery:
${agent.insights?.join('\n') || 'Sin insights registrados.'}

## BLOQUE 4: MANEJO DE OBJECIONES
**Matriz de Respuesta:**
- *Precio:* Enfocar en ROI y financiación.
- *Competencia:* Resaltar USPs (Calidad, Soporte).
- *Duda Técnica:* Ofrecer demo o llamada con especialista.

## BLOQUE 5: CIERRE (CALL TO ACTION)
**Objetivo:** Agendar reunión o cerrar venta.
**Soft Close:** "¿Te parece bien si te envío la info por WhatsApp?"
**Hard Close:** "¿Prefieres el martes a las 10 o el jueves a las 15?"

## BLOQUE 6: CAPTURA DE DATOS
Confirmar email y teléfono secundario.

## BLOQUE 7: DESPEDIDA & FOLLOW-UP
Agradecimiento y seteo de expectativas para el próximo contacto.

---
**Fin del Guion PVA**
  `.trim();
};

export const generateTestingFeedback = (agent: Agent) => {
  return `
# REPORTE DE QA & TESTING
# ${agent.config_intake?.business_name?.toUpperCase() || 'EMPRESA'}

**Fecha:** ${new Date().toLocaleDateString()}
**Estado Final:** ${agent.tickets && agent.tickets.length > 0 ? 'APROBADO CON CAMBIOS' : 'APROBADO DIRECTO'}

---

## HISTORIAL DE TICKETS (BUGS & MEJORAS)
${agent.tickets?.map(t => `
### [${t.status.toUpperCase()}] Ticket #${t.id}
- **Tipo:** ${t.type}
- **Descripción:** ${t.description}
- **Resolución:** Ajuste en System Prompt aplicado.
`).join('\n') || "No se reportaron incidentes durante la fase de testing."}

---

## CONCLUSIÓN
El agente cumple con los estándares de calidad para despliegue en producción.
  `.trim();
};

export const generateParametrizationMaster = (agent: Agent) => {
  const jsonConfig = generateMasterJSON(agent);

  return `
# DOCUMENTO MAESTRO DE PARAMETRIZACIÓN
# ${agent.config_intake?.business_name?.toUpperCase() || 'EMPRESA'}

**Versión:** RELEASE CANDIDATE 1.0
**Hash:** ${agent.id.substring(0,8)}

---

## 1. VISIÓN GENERAL
Este documento consolida todas las configuraciones técnicas y de negocio para el despliegue.

## 2. CONFIGURACIÓN TÉCNICA (JSON)
\`\`\`json
${JSON.stringify(jsonConfig, null, 2)}
\`\`\`

## 3. FLUJO DE CONVERSACIÓN DEFINIDO
Se utilizará la estructura PVA de 7 Bloques definida en la fase de diseño.

## 4. MATRIZ DE ESCALAMIENTO
- **Nivel 1 (IA):** Preguntas frecuentes, Cualificación, Agendamiento simple.
- **Nivel 2 (Humano):** Quejas complejas, Negociación de precios especiales, Clientes VIP.

## 5. CHECKLIST DE DESPLIEGUE
- [x] Webhook configurado
- [x] Números telefónicos provisionados
- [x] Base de conocimiento indexada
- [x] Pruebas de carga realizadas

---
**Firma de Aprobación:** __________________________
  `.trim();
};

export const generateMasterJSON = (agent: Agent) => {
  return {
    agent_id: agent.id,
    agent_name: agent.nombre,
    business: agent.config_intake?.business_name,
    created_at: agent.created_at,
    model_config: {
      provider: "google",
      model: "gemini-3-flash",
      temperature: 0.2,
      max_tokens: 1024
    },
    system_prompt: {
      role: "Sales Representative",
      tone: "Professional",
      context: agent.insights || []
    },
    tools: ["schedule_meeting", "lookup_inventory", "transfer_agent"],
    deployment: {
      channel: "whatsapp_voice",
      webhook_url: `https://api.agentbot.ai/v1/webhook/${agent.id}`
    }
  };
};

export const generateDossier = (agent: Agent) => {
  return `
# DOSSIER COMPLETO DEL PROYECTO
# AGENTE: ${agent.nombre.toUpperCase()}
# EMPRESA: ${agent.config_intake?.business_name?.toUpperCase()}

Fecha de Compilación: ${new Date().toLocaleDateString()}

================================================================================
SECCIÓN 1: BRIEF INICIAL
================================================================================

${generateBriefInitial(agent)}

================================================================================
SECCIÓN 2: DISCOVERY & ESTRATEGIA
================================================================================

${generateDiscoveryResults(agent)}

================================================================================
SECCIÓN 3: PROCESO DE VENTA (PVA)
================================================================================

${generatePVA7Bloques(agent)}

================================================================================
SECCIÓN 4: PARAMETRIZACIÓN TÉCNICA
================================================================================

${generateParametrizationMaster(agent)}

  `.trim();
};
