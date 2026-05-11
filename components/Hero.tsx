import Image from "next/image";
import { hero } from "@/content/landing";
import { siteUrls } from "@/lib/site";
import { CtaButton } from "./CtaButton";

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative flex min-h-[min(85vh,640px)] items-center overflow-hidden"
      aria-labelledby="hero-title"
    >
      <Image
        src="/images/hero.jpg"
        alt="Profesionales de la salud en un entorno hospitalario"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-dat-navy/90 via-dat-navy/75 to-dat-navy/35" />
      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="max-w-xl text-white">
          <h1
            id="hero-title"
            className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl"
          >
            {hero.title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-white/90 sm:text-lg">
            {hero.subtitle}
          </p>
          <div className="mt-8">
            <CtaButton href={siteUrls.startPatient}>{hero.cta}</CtaButton>
          </div>
        </div>
      </div>
    </section>
  );
}
