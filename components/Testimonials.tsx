import { Star } from "lucide-react";
import { testimonials } from "@/content/landing";

const columnTint = ["bg-dat-teal", "bg-dat-teal-deep", "bg-dat-teal-darker"] as const;

export function Testimonials() {
  return (
    <section
      id="testimonios"
      className="grid grid-cols-1 md:grid-cols-3"
      aria-label="Testimonios de usuarios"
    >
      {testimonials.items.map((t, i) => (
        <figure
          key={t.author}
          className={`flex min-h-[240px] flex-col justify-between px-8 py-10 text-white ${columnTint[i]}`}
        >
          <div>
            <div className="flex gap-0.5" aria-label="5 de 5 estrellas">
              {Array.from({ length: 5 }).map((_, j) => (
                <Star
                  key={j}
                  className="h-5 w-5 fill-white text-white"
                  strokeWidth={1.2}
                  aria-hidden
                />
              ))}
            </div>
            <blockquote className="mt-6 text-base font-medium leading-relaxed">
              “{t.quote}”
            </blockquote>
          </div>
          <figcaption className="mt-8 text-right text-sm font-semibold text-white/95">
            — {t.author}
          </figcaption>
        </figure>
      ))}
    </section>
  );
}
