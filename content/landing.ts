export const navLinks = [
  { href: "#inicio", label: "Inicio" },
  { href: "#como-funciona", label: "Cómo funciona" },
  { href: "#preguntas-frecuentes", label: "Preguntas Frecuentes" },
  { href: "#medicos", label: "Médicos" },
  { href: "#contacto", label: "Contacto" },
] as const;

export const hero = {
  title: "Encontrá profesionales de la salud, fácil y rápido",
  subtitle:
    "Buscá por especialidad, obra social o ubicación y armá tu red de confianza con profesionales verificados, cuando los necesites.",
  cta: "Comenzar",
};

export const valueProposition = {
  title: "Tu círculo de salud y cuidado, siempre cerca",
  body: "DAT te ayuda a conectar con los mejores profesionales para vos y tu familia. Encontrá información clara, turnos y seguimiento en un solo lugar, con un enfoque humano y cercano.",
  cta: "Comenzar a buscar",
};

export const features = [
  {
    title: "Búsquedas inteligentes",
    description:
      "Filtrá por especialidad, cobertura y zona para ver opciones que realmente encajan con lo que necesitás.",
    tone: "light" as const,
  },
  {
    title: "Información completa",
    description:
      "Perfiles con datos útiles para decidir con tranquilidad: formación, obras sociales y formas de contacto.",
    tone: "medium" as const,
  },
  {
    title: "Tu agenda personalizada",
    description:
      "Guardá favoritos y organizá tus próximas consultas sin perder de vista tu historial de cuidado.",
    tone: "dark" as const,
  },
];

export const lifestyleCta = {
  cta: "Comenzar a buscar",
};

export const faq = {
  title: "Preguntas Frecuentes",
  cta: "Comenzar a buscar",
  items: [
    {
      question: "¿Tiene costo?",
      answer:
        "Usar DAT para buscar e informarte es gratuito para pacientes. Los honorarios de cada consulta dependen del profesional y de tu cobertura.",
    },
    {
      question: "¿Cómo elijo un profesional?",
      answer:
        "Podés comparar especialidad, ubicación, obras sociales y reseñas. Cuando encuentres la opción adecuada, contactás o solicitás turno según lo que ofrezca ese perfil.",
    },
    {
      question: "¿Mis datos están protegidos?",
      answer:
        "Tratamos tus datos con criterios de seguridad y confidencialidad acordes a buenas prácticas. Solo compartimos lo necesario para coordinar la atención.",
    },
    {
      question: "¿Puedo usar mi obra social?",
      answer:
        "Sí. Filtrá por tu cobertura para ver profesionales que trabajen con tu prepaga u obra social, cuando esa información esté disponible.",
    },
    {
      question: "¿Está disponible en mi ciudad?",
      answer:
        "Estamos expandiendo la red de profesionales. Si no encontrás resultados en tu zona, dejanos un mensaje y te avisamos cuando haya novedades.",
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
