import type { Metadata } from "next";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { FaqSection } from "@/components/FaqSection";
import { ProHero } from "@/components/pro/ProHero";
import { ProFeatureGrid } from "@/components/pro/ProFeatureGrid";
import { ProValueSection } from "@/components/pro/ProValueSection";
import { proFaq } from "@/content/professionals";
import { siteUrls } from "@/lib/site";

export const metadata: Metadata = {
  title: "DAT — Profesionales de la salud",
  description:
    "Sumate a DAT: mayor visibilidad, perfil profesional centralizado, control de ingresos y red de derivaciones para profesionales de la salud.",
  openGraph: {
    title: "DAT — Profesionales de la salud",
    description:
      "Sumate a DAT: mayor visibilidad, perfil profesional centralizado, control de ingresos y red de derivaciones para profesionales de la salud.",
    locale: "es_AR",
    type: "website",
  },
};

export default function MedicosPage() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <ProHero />
        <section id="como-funciona" aria-label="Beneficios para profesionales">
          <ProValueSection />
          <ProFeatureGrid />
        </section>
        <FaqSection
          items={proFaq.items}
          cta={proFaq.cta}
          ctaHref={siteUrls.proSignup}
        />
      </main>
      <SiteFooter />
    </>
  );
}
