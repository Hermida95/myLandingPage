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
   ========================================================= */

export const PROCESO = {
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
    antes: 15,
    despues: 4,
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
    telefono: '34626356949',
    alternativa: 'o escríbeme por email',
    alternativaHref: '#contact',
  },

  // Orden y tipo de las 7 piezas (común a todos los sectores).
  piezas: ['script', 'ia', 'ia', 'script', 'ia', 'persona', 'script'],

  sectorPorDefecto: 'despacho',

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
