import { valueProposition } from "@/content/landing";
import { siteUrls } from "@/lib/site";
import { CtaButton } from "./CtaButton";

export function ValueProposition() {
  return (
    <div className="bg-white px-4 py-16 text-center sm:px-6 sm:py-20 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <h2 className="text-2xl font-bold tracking-tight text-dat-navy sm:text-3xl">
          {valueProposition.title}
        </h2>
        <p className="mt-4 text-base leading-relaxed text-dat-muted sm:text-lg">
          {valueProposition.body}
        </p>
        <div className="mt-8 flex justify-center">
          <CtaButton href={siteUrls.startSearch}>{valueProposition.cta}</CtaButton>
        </div>
      </div>
    </div>
  );
}
