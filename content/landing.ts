/** @deprecated Use patientNavLinks from @/content/navigation */
export const navLinks = [
  { href: "/#inicio", label: "Inicio" },
  { href: "/#como-funciona", label: "Cómo funciona" },
  { href: "/#preguntas-frecuentes", label: "Preguntas Frecuentes" },
  { href: "/medicos", label: "Médicos" },
  { href: "/#contacto", label: "Contacto" },
] as const;

export const hero = {
  title: "Especialistas de confianza, a la vuelta de tu casa",
  subtitle:
    "Busca por especialidad o nombre, accede a datos de contacto directo y guarda a tus médicos favoritos en un solo lugar.",
  cta: "Comenzar",
};

export const valueProposition = {
  title: "¿Cómo facilitamos tu cuidado?",
  body: "En DAT, no solo te ayudamos a encontrar médicos; te ayudamos a construir tu propio equipo de salud. Conectamos tus necesidades con los profesionales más capacitados, optimizando tu tiempo y brindándote seguridad en cada paso.",
  cta: "Comenzar a buscar",
};

export const features = [
  {
    title: "Búsquedas inteligentes",
    description:
      "Encontrá al especialista ideal filtrando por especialidad, por nombre o simplemente descubre quiénes están más cerca de ti.",
    tone: "light" as const,
  },
  {
    title: "Información completa",
    description:
      "Conoce exactamente dónde atiende cada profesional y accede a sus datos de contacto actualizados para solicitar tu turno sin vueltas.",
    tone: "medium" as const,
  },
  {
    title: "Tu agenda personalizada",
    description:
      "¿Encontraste al pediatra perfecto o a ese dermatólogo que tanto buscabas? Guárdalos en tus favoritos para tener su información siempre a mano, sin necesidad de volver a buscarlos.",
    tone: "dark" as const,
  },
];

export const lifestyleCta = {
  headline:
    "Tu salud es prioridad. Encontrá, conectá y organizá tus consultas de la manera más simple.",
  cta: "Comenzar a buscar",
};

export const faq = {
  title: "Preguntas Frecuentes",
  cta: "Comenzar a buscar",
  items: [
    {
      question: "¿Tiene costo?",
      answer:
        "La plataforma cuenta con funcionalidades gratuitas para pacientes y profesionales. Próximamente se incorporarán opciones adicionales con beneficios extra.",
    },
    {
      question: "¿Para qué sirve crear una cuenta?",
      answer:
        "Crear una cuenta te permite guardar profesionales favoritos, acceder más rápido a tus búsquedas y personalizar tu experiencia dentro de la plataforma.",
    },
    {
      question: "¿Puedo contactar o sacar turno con el médico?",
      answer:
        "La plataforma no gestiona turnos directamente. Te proporciona acceso a los links oficiales de solicitud de turnos de las distintas instituciones donde atiende el profesional, para que puedas acceder de forma rápida y directa.",
    },
    {
      question: "¿Los médicos están verificados?",
      answer:
        "Sí. Los profesionales registrados pasan por un proceso de validación de datos y matrícula para brindar mayor seguridad y confianza a los pacientes.",
    },
    {
      question: "¿Cómo encuentro un médico según mi necesidad?",
      answer:
        "Podés buscar profesionales según especialidad, ubicación, cobertura médica y otros filtros que te ayudarán a encontrar la mejor opción para vos.",
    },
  ],
};

export const testimonials = {
  items: [
    {
      quote:
        "Encontré cardiólogo cerca de casa con mi prepaga en minutos. La información era clara y pude reservar sin vueltas.",
      author: "Mario S.",
    },
    {
      quote:
        "Uso DAT para mi familia: pediatra y clínica en el mismo lugar. Nos ahorró llamadas y tiempo de espera.",
      author: "Laura P.",
    },
    {
      quote:
        "Como paciente crónico, poder filtrar por especialidad y verificar obras sociales me da mucha tranquilidad.",
      author: "Andrés G.",
    },
  ],
};

export const footer = {
  copyright: "© 2026 — Plataforma médica Rosario",
};
