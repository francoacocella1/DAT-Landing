export const patientNavLinks = [
  { href: "/#inicio", label: "Inicio" },
  { href: "/#como-funciona", label: "Cómo funciona" },
  { href: "/#preguntas-frecuentes", label: "Preguntas Frecuentes" },
  { href: "/medicos", label: "Médicos" },
  { href: "/#contacto", label: "Contacto" },
] as const;

export const professionalNavLinks = [
  { href: "/", label: "Inicio" },
  { href: "/medicos#como-funciona", label: "Cómo funciona" },
  { href: "/medicos#preguntas-frecuentes", label: "Preguntas Frecuentes" },
  { href: "/medicos", label: "Médicos" },
  { href: "/medicos#contacto", label: "Contacto" },
] as const;

export function getNavLinks(pathname: string) {
  return pathname.startsWith("/medicos") ? professionalNavLinks : patientNavLinks;
}
