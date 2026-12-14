/* =========================================================
   "Tu proceso, pieza a pieza": TODO el copy de la sección.
   Edita aquí los textos; el componente (js/proceso.js) solo pinta.

   - Para añadir un sector: copia un bloque de `sectores`, cambia la
     clave (sin espacios), la etiqueta de la pestaña y los 7 textos.
     El orden y el tipo de cada pieza los fija `piezas` (abajo) y
     son iguales para todos los sectores.
   - Tipos válidos: 'script' (se muestra como "Automático"), 'ia', 'persona'. La formación va
     siempre como halo alrededor de la pieza 'persona'.
   - Colores: variables --proc-script, --proc-ia, --proc-persona y
     --proc-formacion en style.css (bloque 20).
   - Idiomas: ES y EN tienen la misma forma. Lo común (piezas, horas,
     teléfono, sector por defecto) se define una vez en COMUN; si
     cambias un texto en español, cambia también su versión en inglés.
   ========================================================= */

const COMUN = {
  // Orden y tipo de las 7 piezas (común a todos los sectores e idiomas).
  piezas: ['script', 'ia', 'ia', 'script', 'ia', 'persona', 'script'],
  sectorPorDefecto: 'despacho',
  horas: { antes: 15, despues: 4 },
  telefono: '34626356949',
};

const ES = {
  titulo: 'Tu proceso, pieza a pieza',
  entradilla:
    'Separo tu proceso en piezas y cada una va a quien mejor la resuelve: una regla automática, la IA o una persona de tu equipo.',
  tabsLabel: 'Elige un tipo de negocio',

  escenas: [
    'Así funciona hoy un proceso cualquiera de tu negocio',
    'Lo desmontamos pieza a pieza',
    'Automatización donde hay reglas. IA donde hay lenguaje. Personas donde hay decisiones.',
    'El mismo proceso, en menos tiempo y sin perder el control',
  ],

  pistaScroll: 'Baja para desmontar el proceso',

  contador: {
    unidad: 'h/semana',
    unidadLarga: 'a la semana',
    etiqueta: 'Tiempo dedicado a este proceso',
    nota: 'Ejemplo orientativo',
  },

  leyenda: {
    script: { nombre: 'Automático', texto: 'Reglas fijas: mover datos, validar, rellenar el sistema' },
    ia: { nombre: 'IA', texto: 'Entender texto libre, clasificar, extraer datos, redactar borradores' },
    persona: { nombre: 'Persona', texto: 'Decide, revisa y aprueba. Esta pieza no desaparece' },
    formacion: { nombre: 'Formación', texto: 'Tu equipo aprende a usarlo' },
  },

  halo: 'Tu equipo aprende a usarlo',

  cta: {
    texto: 'Pide tu diagnóstico de automatización',
    // {sector} se sustituye por el nombre del sector en minúsculas.
    mensaje: 'Hola Miguel, me interesa un diagnóstico de automatización para mi negocio ({sector}).',
    alternativa: 'o escríbeme por email',
    alternativaHref: '#contact',
  },

  sectores: {
    despacho: {
      tab: 'Despacho',
      textos: [
        'Llega un email con documentación',
        'Clasifica el documento (factura, notificación…)',
        'Extrae los datos clave',
        'Los registra en el programa de gestión',
        'Redacta un borrador de respuesta',
        'El asesor revisa y aprueba',
        'Envío y control de plazos',
      ],
    },
    distribuidora: {
      tab: 'Distribuidora',
      textos: [
        'Llega un pedido por email o PDF',
        'Identifica cliente y productos',
        'Extrae las líneas del pedido',
        'Crea el pedido en el ERP',
        'Prepara la confirmación de pedido',
        'El comercial revisa y aprueba',
        'Envío y aviso de entrega',
      ],
    },
    clinica: {
      tab: 'Clínica',
      textos: [
        'Llega una petición de cita por WhatsApp o web',
        'Entiende el motivo de la consulta',
        'Recoge los datos del paciente',
        'Agenda la cita en el calendario',
        'Prepara el mensaje de confirmación',
        'Recepción revisa y aprueba',
        'Recordatorio y seguimiento',
      ],
    },
  },
};

const EN = {
  titulo: 'Your process, piece by piece',
  entradilla:
    'I split your process into pieces and give each one to whatever handles it best: an automated rule, AI or a person on your team.',
  tabsLabel: 'Choose a type of business',

  escenas: [
    'This is how any process in your business works today',
    'We take it apart, piece by piece',
    'Automation where there are rules. AI where there is language. People where there are decisions.',
    'The same process, in less time and still under your control',
  ],

  pistaScroll: 'Scroll down to take the process apart',

  contador: {
    unidad: 'h/week',
    unidadLarga: 'a week',
    etiqueta: 'Time spent on this process',
    nota: 'Illustrative example',
  },

  leyenda: {
    script: { nombre: 'Automated', texto: 'Fixed rules: move data, validate, fill in the system' },
    ia: { nombre: 'AI', texto: 'Understand free text, classify, extract data, draft replies' },
    persona: { nombre: 'Person', texto: 'Decides, reviews and approves. This piece stays' },
    formacion: { nombre: 'Training', texto: 'Your team learns to use it' },
  },

  halo: 'Your team learns to use it',

  cta: {
    texto: 'Get your automation assessment',
    mensaje: "Hi Miguel, I'm interested in an automation assessment for my business ({sector}).",
    alternativa: 'or email me',
    alternativaHref: '#contact',
  },

  sectores: {
    despacho: {
      tab: 'Accounting firm',
      textos: [
        'An email arrives with documents',
        'Classifies the document (invoice, notice…)',
        'Extracts the key data',
        'Records it in the management software',
        'Drafts a reply',
        'The accountant reviews and approves',
        'Sending and deadline tracking',
      ],
    },
    distribuidora: {
      tab: 'Distributor',
      textos: [
        'An order arrives by email or PDF',
        'Identifies the customer and products',
        'Extracts the order lines',
        'Creates the order in the ERP',
        'Prepares the order confirmation',
        'The sales rep reviews and approves',
        'Shipping and delivery notice',
      ],
    },
    clinica: {
      tab: 'Clinic',
      textos: [
        'An appointment request arrives via WhatsApp or the website',
        'Understands the reason for the visit',
        "Collects the patient's details",
        'Books the appointment in the calendar',
        'Prepares the confirmation message',
        'Reception reviews and approves',
        'Reminder and follow-up',
      ],
    },
  },
};

/* Devuelve el copy del idioma pedido con la misma forma que antes
   (contador.antes/despues y cta.telefono incluidos). */
export function procesoTexto(lang) {
  const t = lang === 'en' ? EN : ES;
  return {
    ...COMUN,
    ...t,
    contador: { ...t.contador, ...COMUN.horas },
    cta: { ...t.cta, telefono: COMUN.telefono },
  };
}
