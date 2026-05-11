import { SiteHeader } from "@/components/SiteHeader";
import { Hero } from "@/components/Hero";
import { ValueProposition } from "@/components/ValueProposition";
import { FeatureColumns } from "@/components/FeatureColumns";
import { LifestyleCta } from "@/components/LifestyleCta";
import { FaqSection } from "@/components/FaqSection";
import { Testimonials } from "@/components/Testimonials";
import { SiteFooter } from "@/components/SiteFooter";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <Hero />
        <section id="como-funciona" aria-label="Cómo funciona DAT">
          <ValueProposition />
          <FeatureColumns />
        </section>
        <LifestyleCta />
        <FaqSection />
        <Testimonials />
      </main>
      <SiteFooter />
    </>
  );
}
