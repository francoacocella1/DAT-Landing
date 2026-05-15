import Image from "next/image";
import { proHero } from "@/content/professionals";
import { siteUrls } from "@/lib/site";
import { CtaButton } from "../CtaButton";

export function ProHero() {
  return (
    <section
      id="inicio"
      className="relative flex min-h-[min(85vh,640px)] items-center overflow-hidden"
      aria-labelledby="pro-hero-title"
    >
      <Image
        src="/images/hero.jpg"
        alt="Profesional de la salud atendiendo en consultorio"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-dat-navy/92 via-dat-navy/78 to-dat-navy/40" />
      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="max-w-xl text-white">
          <p className="text-sm font-semibold tracking-wide text-dat-teal sm:text-base">
            {proHero.eyebrow}
          </p>
          <h1
            id="pro-hero-title"
            className="mt-3 text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl"
          >
            {proHero.title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-white/90 sm:text-lg">
            {proHero.subtitle}
          </p>
          <div className="mt-8" id="sumarme">
            <CtaButton href={siteUrls.proSignup}>{proHero.cta}</CtaButton>
          </div>
        </div>
      </div>
    </section>
  );
}
