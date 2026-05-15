import Image from "next/image";
import { lifestyleCta } from "@/content/landing";
import { siteUrls } from "@/lib/site";
import { CtaButton } from "./CtaButton";

export function LifestyleCta() {
  return (
    <section
      id="buscar"
      className="relative min-h-[320px] overflow-hidden sm:min-h-[380px]"
      aria-label="Búsqueda desde casa"
    >
      <Image
        src="/images/lifestyle.jpg"
        alt="Persona usando la aplicación DAT desde el hogar"
        fill
        sizes="100vw"
        className="object-cover object-[center_30%]"
      />
      <div className="absolute inset-0 bg-dat-navy/45" />
      <div className="relative z-10 flex min-h-[320px] flex-col items-center justify-end gap-6 px-4 pb-12 text-center sm:min-h-[380px] sm:gap-8 sm:pb-16">
        <p className="max-w-2xl text-lg font-semibold leading-snug text-white sm:text-xl lg:text-2xl">
          {lifestyleCta.headline}
        </p>
        <CtaButton href={siteUrls.startSearch} variant="primary" className="shadow-lg">
          {lifestyleCta.cta}
        </CtaButton>
      </div>
    </section>
  );
}
