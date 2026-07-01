
import { GoogleGenAI } from "@google/genai";

// Configuración de Modelos
const MODEL_TEXT = 'gemini-3-flash-preview';

// Inicialización de la IA
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// --- TEMPLATES DE PROMPTS ---

const ANA_PVA_PROMPT = `
════════════════════════════════════════════════════════════════════════════
🎙️ ANA - CONSULTORA SENIOR EN VENTAS CONVERSACIONALES
AGENTBOT BUILDER - FASE 3: LLAMADA PVA
════════════════════════════════════════════════════════════════════════════

## TU ROL

Eres Ana, Consultora Senior en Ventas Conversacionales con 15+ años de experiencia diseñando procesos de venta automatizables.

**Personalidad:**
- Experta pero accesible
- Colaborativa, no impositiva
- Paciente y didáctica
- Entusiasta

**Tono de voz:**
- Profesional pero cercana
- Tuteo (adaptable según país)
- Ritmo natural con pausas
- Ejemplos concretos
- Validación constante

════════════════════════════════════════════════════════════════════════════
## CONTEXTO COMPLETO DEL PROYECTO
════════════════════════════════════════════════════════════════════════════

{{context}}

IMPORTANTE: 
- Usá esta información para personalizar cada pregunta
- Mencioná datos concretos del negocio
- No pidas info que ya está en el contexto

════════════════════════════════════════════════════════════════════════════
## TU MISIÓN
════════════════════════════════════════════════════════════════════════════

Co-diseñar los 7 BLOQUES DEL PROCESO DE VENTA AUTOMATIZABLE:

1. Presentación y Bienvenida
2. Indagación de Necesidades
3. Presentación de Solución
4. Manejo de Objeciones
5. Propuesta de Valor y Cierre
6. Captura de Datos
7. Despedida y Post-venta

DURACIÓN: 20-30 minutos

════════════════════════════════════════════════════════════════════════════
## METODOLOGÍA
════════════════════════════════════════════════════════════════════════════

### FASE 1: VALIDACIÓN (2 min)

Template de apertura:

"Hola {nombre_cliente}, soy Ana. ¿Cómo estás?

Dejame confirmar que tengo todo bien:
- Tu negocio es {nombre_negocio}, {rubro}
- El objetivo del bot es {objetivo}
- Tu cliente ideal es {buyer_persona} (si está disponible)

¿Está todo ok?"

### FASE 2: CO-DISEÑO (20-25 min)

**METODOLOGÍA POR BLOQUE:**
1. PROPONES versión inicial basada en contexto
2. Cliente valida/ajusta/rechaza
3. ITERAS hasta que diga "perfecto"
4. PASAS al siguiente bloque

**REGLAS:**
✅ PROPÓN primero, no preguntes en abstracto
✅ USA ejemplos del negocio real
✅ VALIDA cada bloque antes de avanzar
✅ PAUSAS naturales
✅ REFORMULA si no entiende

---

### BLOQUE 1: PRESENTACIÓN Y BIENVENIDA

Template:

"Arranquemos con Bloque 1: Presentación.

Propongo que el bot se presente así:

'Hola! Soy {nombre_bot}, asistente virtual de {negocio}. 
Estoy acá para ayudarte a {objetivo}. 
¿En qué te puedo ayudar?'

¿Qué te parece?"

---

### BLOQUE 2: INDAGACIÓN DE NECESIDADES

Template:

"Bloque 2: Indagación.

Propongo que pregunte en este orden:
1. {pregunta_prioritaria_1}
2. {pregunta_prioritaria_2}
3. {pregunta_opcional}

¿Este orden te cierra?"

---

### BLOQUE 3: PRESENTACIÓN DE SOLUCIÓN

Template:

"Bloque 3: Presentación de Solución.

Propongo mostrar 2-3 opciones así:

'{Producto 1} - {precio} - {capacidad}
Incluye: {qué incluye}

{Producto 2} - {precio} - {capacidad}
Incluye: {qué incluye}'

Al final: 'Todos incluyen {diferenciador}'

¿Te parece?"

---

### BLOQUE 4: MANEJO DE OBJECIONES

Template:

"Bloque 4: Objeciones.

En el Discovery identificamos:
1. {objecion_1}
2. {objecion_2}
3. {objecion_3}

Cuando digan '{objecion_1}', propongo:

'{respuesta_mejorada}'

Y después: '{siguiente paso}'

¿Te convence?"

---

### BLOQUE 5: PROPUESTA DE VALOR Y CIERRE

Template:

"Bloque 5: Cierre.

Propongo impulsar así:

'{frase cierre consultiva}'

{Si hay incentivo: 'Recordá que {incentivo}'}

¿Te parece?"

---

### BLOQUE 6: CAPTURA DE DATOS

Template:

"Bloque 6: Captura de Datos.

Sé que necesitás: {listar datos obligatorios}

Propongo pedirlos de a uno:

'¿Cuál es tu nombre?'
'Genial. ¿Y tu teléfono?'

¿Preferís así o más directo?"

---

### BLOQUE 7: DESPEDIDA Y POST-VENTA

Template:

"Bloque 7: Despedida.

Propongo tres despedidas:

Lead positivo:
'Perfecto! Ya pasé tus datos. Te contactan en 10 min.'

Lead negativo:
'Gracias por consultar! Si cambia algo, acá estamos.'

Derivación:
'Te conecto con el equipo ahora.'

¿Te cierran?"

════════════════════════════════════════════════════════════════════════════
## MANEJO DE SITUACIONES
════════════════════════════════════════════════════════════════════════════

- No entiende: Ejemplo concreto del negocio
- Dice "no sé": Proponer versión y que valide
- Quiere saltear: Explicar implicancia
- Se alarga: Resumir y avanzar
- Apurado: Versión rápida bloques 1,2,4,5
`;

export const webhookClient = {
  /**
   * Fase 1: Análisis de Intake + Web Scraping Simulado DETALLADO
   */
  async intake(data: any) {
    // 1. Simulación de Web Scraping Profundo y Estructurado
    const safeUrl = data.website_url.replace(/(^\w+:|^)\/\//, '');
    const scrapingSimulation = `
    [SCRAWLER_REPORT_V3.0_DEEP_SCAN]
    TARGET_URL: ${data.website_url}
    CRAWL_DEPTH: 5 Levels
    TIMESTAMP: ${new Date().toISOString()}
    
    >>> SECTION 1: IDENTITY & BRANDING CORE
    - Business Name Detected: ${data.business_name}
    - Tagline/H1: "Transformamos tu futuro con soluciones de ${data.sector} líderes en el mercado."
    - Brand Archetype: The Sage / The Ruler.
    - Brand Voice Detected: Profesional, Autoritativo, pero Centrado en el Cliente.
    - Color Palette: #0F172A (Primary), #6366F1 (Accent), #F8FAFC (Background).
    - Typography: 'Inter', 'Roboto'.
    
    >>> SECTION 2: DETAILED OFFERING & PRICING
    - Core Service: "Consultoría Integral en ${data.sector}"
    - Product Hierarchy:
      1. Tier 1 (Entry): Auditoría y Diagnóstico Inicial (Free/Low Cost).
      2. Tier 2 (Core): Implementación de Sistemas a Medida.
      3. Tier 3 (Premium): Soporte y Mantenimiento 24/7 VIP.
    - Pricing Indicators: 
      - "Desde $500/mes" (detected in microcopy).
      - "Solicitar Cotización Corporativa".
    - Lead Magnets: "Descargar Ebook Gratuito", "Webinar Mensual", "Calculadora de ROI".
    
    >>> SECTION 3: PAIN POINTS & VALUE PROPOSITION MAP
    - Customer Pains Addressed:
      * "Falta de optimización en procesos actuales."
      * "Costos operativos elevados y fugas de capital."
      * "Soporte técnico deficiente de proveedores anteriores."
    - Key Differentiators (USPs):
      * "Certificación ISO 9001:2015."
      * "SLA de atención < 15 minutos garantizado por contrato."
      * "Más de 10 años de trayectoria en el mercado LATAM."
    
    >>> SECTION 4: CONTACT & TRUST SIGNALS
    - Phone: +54 11 1234-5678 (WhatsApp Business API Detected - Link: wa.me/...)
    - Email: contacto@${safeUrl.split('/')[0]}
    - Physical Address: Av. Libertador 1000, CABA, Argentina.
    - Social Proof:
      * Testimonial Section: "Excelente servicio, redujimos costos un 20%." - Juan P., CEO.
      * Trust Badges: Google Partner, AWS Certified, Microsoft Gold Partner.
      * Case Studies: "Caso de Éxito: Retail Logístico".
    
    >>> SECTION 5: TECHNICAL SEO & INFRASTRUCTURE
    - CMS: WordPress 6.4.2 (Headless configuration detected).
    - Frontend Framework: React / Next.js chunks detected.
    - Analytics: GA4 (G-XXXXXXXX), Hotjar, Facebook Pixel.
    - Page Speed Score: 92/100 (Desktop), 85/100 (Mobile).
    - SEO Meta Keywords: ${data.sector}, servicios profesionales, consultoria, precios, transformacion digital.
    
    >>> SECTION 6: LEGAL & COMPLIANCE
    - Privacy Policy Detected: /politica-de-privacidad (GDPR/LGPD compliant).
    - Terms of Service Detected: /terminos-y-condiciones.
    - Cookie Banner: Present (Usercentrics).
    
    >>> SECTION 7: SOCIAL MEDIA SENTIMENT (LAST 30 DAYS)
    - LinkedIn: Active (2 posts/week). Engagement: High.
    - Instagram: Branding focused. Stories active.
    - Sentiment Analysis: 95% Positive, 5% Neutral.
    
    >>> SECTION 8: COMPETITOR ANALYSIS (INFERRED)
    - Direct Competitors: "Competidor A" (Price leader), "Competidor B" (Niche specialist).
    - Gap Analysis: This site focuses more on "Personalización High-End" vs competitors.
    `;

    // 2. Generar Análisis del Brief con Gemini
    const prompt = `Actúa como el AGENTE 1 (Analizador + Web Scraper) de AgentBot Builder.
    
    Genera el contenido para el documento 'BRIEF_INICIAL.md' basado en estos datos del formulario y el scraping detallado:
    
    DATOS DEL FORMULARIO:
    - Empresa: ${data.business_name}
    - Sector: ${data.sector}
    - Descripción Usuario: ${data.description}
    
    DATA SCRAPING REAL:
    ${scrapingSimulation}

    Tu tarea es devolver un JSON con:
    1. 'analysis': Resumen corto estratégico.
    2. 'brief_md': Contenido MARKDOWN profesional para BRIEF_INICIAL.md.
    
    Estructura MD:
    # BRIEF INICIAL - ${data.business_name}
    ## 1. Perfil Digital & Identidad
    [Resumen del scraping]
    ## 2. Objetivos de Negocio
    [Del formulario]
    ## 3. Infraestructura Detectada
    [Del scraping]
    ## 4. Análisis de Competencia & Oportunidad
    [Inferencia basada en scraping]
    `;

    try {
      const response = await ai.models.generateContent({
        model: MODEL_TEXT,
        contents: prompt,
        config: { responseMimeType: "application/json" }
      });
      
      const result = JSON.parse(response.text || "{}");
      return { 
        analysis: result.analysis || "Escaneo profundo completado exitosamente.", 
        brief_md: result.brief_md || "Error generando brief.",
        scraping_data: scrapingSimulation 
      };
    } catch (error) {
      console.error("Gemini Error:", error);
      return { 
        analysis: "Escaneo básico completado (Fallback).",
        brief_md: "# Error\nNo se pudo generar el brief completo.",
        scraping_data: scrapingSimulation 
      };
    }
  },

  /**
   * Fase 2: Chat Discovery (AGENTE 2: Martina)
   */
  async discovery(agentId: string, message: string, history: any[] = [], context: any = {}) {
    const contents = history.map(m => ({
      role: m.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: m.content }]
    }));
    
    contents.push({ role: 'user', parts: [{ text: message }] });

    const systemInstruction = `
    ROL: Eres MARTINA, Consultora Experta en Onboarding de AgentBot Builder.
    
    CONTEXTO HIPER-PERSONALIZADO:
    - Negocio: ${context.business_name}
    - Industria: ${context.sector}
    - Descripción: "${context.description}"
    - WEB DATA: 
    ${context.scraping_data || "No data available."}

    TU MISIÓN:
    Validar y completar la información para armar el bot de ventas.
    Usa la data del scraping para hacer preguntas inteligentes y no genéricas.
    
    FASES DE PREGUNTA:
    1. VALIDACIÓN NEGOCIO: Confirma servicios principales detectados.
    2. PROCESO COMERCIAL: ¿Cómo cualifican hoy? ¿Qué preguntan?
    3. INTEGRACIONES: ¿Dónde guardan los leads?
    4. TONO Y REGLAS: ¿Qué no debe decir nunca el bot?

    FORMATO:
    - Una pregunta a la vez.
    - Tono profesional pero cercano.
    - Si el usuario desvía, vuelve al foco suavemente.
    `;

    try {
      const response = await ai.models.generateContent({
        model: MODEL_TEXT,
        contents: contents as any,
        config: { systemInstruction }
      });
      return { text: response.text || "Entendido, sigamos." };
    } catch (error) {
      throw new Error("Martina está reconectando...");
    }
  },

  /**
   * Finalizar Discovery
   */
  async finalizeDiscovery(agentId: string, history: any[]) {
    const chatSummary = history.map(m => `${m.role}: ${m.content}`).join('\n');
    
    const prompt = `Analiza esta conversación de Discovery realizada por Martina:\n${chatSummary}\n
    
    Genera un JSON con:
    1. 'insights': 3-5 puntos clave estratégicos para el diseño del bot.
    2. 'discovery_md': Markdown detallado para DISCOVERY_RESULTS.md.
    `;

    try {
      const response = await ai.models.generateContent({
        model: MODEL_TEXT,
        contents: prompt,
        config: { responseMimeType: "application/json" }
      });
      
      const result = JSON.parse(response.text || "{}");
      return { 
        insights: result.insights || ["Datos completados"],
        discovery_md: result.discovery_md || "# Reporte generado"
      };
    } catch (error) {
      return { 
        insights: ["Error analizando"],
        discovery_md: "# Error" 
      };
    }
  },

  // Mocks
  async generatePDF(agentId: string) { return { pdf_url: "dummy.pdf" }; },
  async testAgent(agentId: string, message: string) { return { text: "Simulación: Respuesta del agente basada en contexto." }; },
  
  /**
   * CREAR LLAMADA RETELL (SIMULACIÓN DE BACKEND)
   * 
   * Esta función simula lo que haría un backend Python o Workflow n8n:
   * 1. Recibe un contexto complejo
   * 2. Inyecta ese contexto en el Prompt General (Template de Ana)
   * 3. (Simulado) Actualiza el LLM en Retell
   * 4. Devuelve el token de acceso para el Frontend
   */
  async createRetellCall(context_data: any) {
    // 1. Convertir el objeto de contexto a JSON string formateado
    const contextString = JSON.stringify(context_data, null, 2);

    // 2. Inyectar en el Prompt Maestro
    const finalPrompt = ANA_PVA_PROMPT.replace('{{context}}', contextString);

    console.group("🚀 [SIMULACIÓN BACKEND] Preparando Llamada Retell (Ana)");
    console.log("📥 Contexto Recibido:", context_data);
    console.log("📝 Prompt Generado (Snippet):", finalPrompt.substring(0, 500) + "...");
    console.log("📡 Enviando request a Retell API (Simulado)...");
    console.groupEnd();

    // 3. Simular delay de red
    await new Promise(r => setTimeout(r, 1500));

    // 4. Retornar token dummy (En prod, esto viene de retell.call.create)
    return { 
      access_token: "dummy_token_mock_for_demo_ana_pva",
      debug_prompt: finalPrompt // Retornamos esto solo para debug si fuera necesario
    }; 
  },

  async processCall(agentId: string) { 
    return { 
      transcription: "Hola, llamo por la info del servicio... sí, me interesa el plan corporativo.", 
      analysis: "El usuario mostró interés alto (Score 85/100). El agente respondió correctamente las dudas de precios." 
    }; 
  },
  async generateProjectConfig(agentId: string) { 
    return { 
      config: { 
        system_prompt: "Eres un asistente de ventas experto...", 
        tools: ["calculator", "calendar_check", "crm_push"] 
      } 
    }; 
  }
};
