/**
 * Public env vars override placeholder anchors until the client provides real URLs.
 * Example: NEXT_PUBLIC_URL_SEARCH=https://app.dat.com/buscar
 */
export const siteUrls = {
  startPatient:
    process.env.NEXT_PUBLIC_URL_START_PATIENT?.trim() || "#como-funciona",
  startSearch:
    process.env.NEXT_PUBLIC_URL_SEARCH?.trim() || "#como-funciona",
  healthProfessional: "/medicos",
  proSignup:
    process.env.NEXT_PUBLIC_URL_PRO_SIGNUP?.trim() ||
    process.env.NEXT_PUBLIC_URL_HEALTH_PRO?.trim() ||
    "#sumarme",
} as const;
