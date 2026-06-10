const defaultConfig = {
  nav: {
    logo: "LANDING",
    links: [
      { label: "Problema", href: "#problem" },
      { label: "Solucion", href: "#solution" },
      { label: "Prueba", href: "#proof" },
      { label: "FAQ", href: "#faq" }
    ],
    cta: { label: "Descargar guia", href: "#lead-magnet" }
  },
  hero: {
    eyebrow: "Sistema de landing optimizada",
    title: "Ayuda a tu cliente ideal a conseguir resultados reales sin complicaciones",
    text: "Una pagina preparada para explicar tu oferta, generar confianza y capturar leads desde el primer dia.",
    primaryCta: { label: "Descargar guia gratuita", href: "#lead-magnet" },
    secondaryCta: { label: "Ver como funciona", href: "#solution" },
    trustText: "Plantilla modular para consultores, negocios locales, creadores y servicios profesionales.",
    stats: [
      { value: "7", label: "secciones clave" },
      { value: "2 min", label: "para cambiar textos" },
      { value: "100%", label: "lista para Vercel" }
    ]
  },
  problem: {
    eyebrow: "El problema",
    title: "Muchas landings no convierten porque el mensaje no es claro",
    text: "Cuando una pagina intenta decirlo todo, el visitante no sabe que hacer despues.",
    bullets: [
      "La oferta no se entiende en segundos.",
      "El texto no conecta con el dolor real del cliente.",
      "No hay un camino claro hacia la conversion."
    ]
  },
  solution: {
    eyebrow: "La solucion",
    title: "Una estructura simple para convertir visitas en oportunidades",
    text: "Cada bloque guia al visitante desde el problema hasta la accion.",
    steps: [
      { title: "Claridad", text: "Explica el resultado principal con un mensaje directo." },
      { title: "Confianza", text: "Muestra pruebas, metricas y objeciones resueltas." },
      { title: "Captura", text: "Recoge emails con un formulario ligero y facil de adaptar." }
    ]
  },
  leadMagnet: {
    eyebrow: "Lead magnet",
    title: "Descarga la guia de conversion",
    text: "Entrega un recurso gratuito y convierte visitas anonimas en contactos.",
    bullets: [
      "Promesa clara y especifica.",
      "Formulario listo para conectar con tu herramienta.",
      "Texto editable desde el archivo de cliente."
    ],
    form: {
      placeholder: "Tu email",
      buttonLabel: "Recibir guia",
      successMessage: "Perfecto. Revisa tu bandeja de entrada."
    }
  },
  socialProof: {
    eyebrow: "Prueba social",
    title: "Una pagina que se siente concreta desde el primer vistazo",
    metrics: [
      { value: "+35%", label: "mejor lectura del mensaje" },
      { value: "4 bloques", label: "para generar confianza" },
      { value: "0", label: "imports rotos en Vercel" }
    ],
    testimonials: [
      {
        name: "Cliente A",
        role: "Servicio profesional",
        quote: "Por fin la oferta se entiende sin tener que explicarla aparte."
      },
      {
        name: "Cliente B",
        role: "Negocio local",
        quote: "Cambiamos textos y colores rapido sin tocar la estructura."
      },
      {
        name: "Cliente C",
        role: "Consultoria",
        quote: "La landing queda clara, ligera y preparada para campanas."
      }
    ]
  },
  cta: {
    title: "Crea una landing para cada cliente sin rehacer el proyecto",
    text: "Duplica un archivo de configuracion, cambia el slug y despliega.",
    primaryCta: { label: "Capturar leads", href: "#lead-magnet" },
    secondaryCta: { label: "Resolver dudas", href: "#faq" }
  },
  faq: {
    eyebrow: "FAQ",
    title: "Preguntas frecuentes",
    items: [
      {
        question: "Como anado otro cliente?",
        answer: "Crea un archivo en config/clients, importalo en config/clients/index.js y anade su slug al objeto clients."
      },
      {
        question: "Por que no se usa import dinamico?",
        answer: "El registro fijo evita errores de resolucion durante el build de Vercel."
      },
      {
        question: "Puedo cambiar colores y textos?",
        answer: "Si. Los textos viven en config/clients y los colores base en tailwind.config.js."
      }
    ]
  }
};

export default defaultConfig;
