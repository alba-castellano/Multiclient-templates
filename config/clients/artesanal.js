const artesanalConfig = {
  nav: {
    logo: "ARTESANAL",
    links: [
      { label: "Problema", href: "#problem" },
      { label: "Proceso", href: "#solution" },
      { label: "Opiniones", href: "#proof" },
      { label: "FAQ", href: "#faq" }
    ],
    cta: { label: "Descargar guia", href: "#lead-magnet" }
  },
  hero: {
    eyebrow: "Piezas con historia",
    title: "Piezas artesanales hechas para emocionar",
    text: "Objetos creados con calma, cuidado y materiales reales para personas que valoran lo hecho a mano.",
    primaryCta: { label: "Ver coleccion", href: "#lead-magnet" },
    secondaryCta: { label: "Conocer proceso", href: "#solution" },
    trustText: "Ideal para marcas artesanales, estudios creativos y productos hechos a mano.",
    stats: [
      { value: "1:1", label: "piezas cuidadas" },
      { value: "100%", label: "hecho a mano" },
      { value: "PDF", label: "guia gratuita" }
    ]
  },
  problem: {
    eyebrow: "El problema",
    title: "Cuando todo parece igual, encontrar algo especial cuesta mas",
    text: "Los productos genericos no transmiten la misma cercania que una pieza hecha con intencion.",
    bullets: [
      "Muchos regalos se sienten impersonales.",
      "Es dificil encontrar objetos con alma.",
      "Las piezas mas especiales necesitan explicar su historia."
    ]
  },
  solution: {
    eyebrow: "El proceso",
    title: "Artesania con intencion, creada pieza a pieza",
    text: "Una forma cercana de mostrar valor, proceso y sensibilidad sin sonar generico.",
    steps: [
      { title: "Materiales", text: "Presenta el origen y el cuidado de cada pieza." },
      { title: "Proceso", text: "Explica como se crea y por que cada detalle importa." },
      { title: "Regalo", text: "Convierte el producto en una experiencia significativa." }
    ]
  },
  leadMagnet: {
    eyebrow: "Guia gratuita",
    title: "Elige regalos artesanales con significado",
    text: "Una guia sencilla para escoger piezas unicas que conectan con la persona adecuada.",
    bullets: [
      "Ideas para regalos con historia.",
      "Criterios para elegir materiales y acabados.",
      "Consejos para comprar con mas calma."
    ],
    form: {
      placeholder: "Tu email",
      buttonLabel: "Descargar guia",
      successMessage: "Gracias. Tu guia esta en camino."
    }
  },
  socialProof: {
    eyebrow: "Opiniones",
    title: "Detalles que se recuerdan",
    metrics: [
      { value: "3", label: "historias de compra" },
      { value: "1", label: "pieza unica" },
      { value: "0", label: "produccion generica" }
    ],
    testimonials: [
      {
        name: "Clara M.",
        role: "Compra para regalo",
        quote: "Buscaba algo diferente y encontre una pieza cuidada con una historia detras."
      },
      {
        name: "Laura R.",
        role: "Cliente recurrente",
        quote: "Se nota el carino en cada detalle. No parece un producto mas."
      },
      {
        name: "Marta S.",
        role: "Regalo especial",
        quote: "La experiencia fue cercana y la pieza emociono muchisimo."
      }
    ]
  },
  cta: {
    title: "Regala algo que no se olvide",
    text: "Explora una propuesta artesanal pensada para quienes valoran los detalles con alma.",
    primaryCta: { label: "Descubrir piezas", href: "#lead-magnet" },
    secondaryCta: { label: "Leer dudas", href: "#faq" }
  },
  faq: {
    eyebrow: "FAQ",
    title: "Dudas habituales",
    items: [
      {
        question: "Cada pieza es unica?",
        answer: "Si. La landing puede explicar variaciones, materiales y proceso de cada coleccion."
      },
      {
        question: "Puedo usar esta pagina para otra marca?",
        answer: "Si. Duplica este archivo, cambia el contenido y registralo en config/clients/index.js."
      },
      {
        question: "Necesito backend?",
        answer: "No para desplegar. El formulario trae un placeholder que puedes conectar mas adelante."
      }
    ]
  }
};

export default artesanalConfig;
