import { proValueProposition } from "@/content/professionals";

export function ProValueSection() {
  return (
    <div className="bg-white px-4 py-16 text-center sm:px-6 sm:py-20 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <h2 className="text-2xl font-bold tracking-tight text-dat-navy sm:text-3xl">
          {proValueProposition.title}
        </h2>
        <p className="mt-4 text-base leading-relaxed text-dat-muted sm:text-lg">
          {proValueProposition.body}
        </p>
      </div>
    </div>
  );
}
