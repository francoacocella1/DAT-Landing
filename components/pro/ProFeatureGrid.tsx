import {
  Info,
  Link2,
  Search,
  Share2,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import type { FeatureItem } from "@/components/FeatureColumns";
import { proFeatures } from "@/content/professionals";

const icons = [Search, Info, Wallet, Share2, Link2] as const;

/** Row-major 2×2: col1 light→medium, col2 medium→light (both lighter than featured) */
const secondaryGridOrder = [0, 3, 1, 4] as const;

const toneClass = {
  light: "bg-dat-feature-light text-dat-navy",
  medium: "bg-dat-feature-mid text-white",
  dark: "bg-dat-feature-dark text-white",
} as const;

function FeatureCard({
  feature,
  icon: Icon,
  variant,
}: {
  feature: FeatureItem;
  icon: LucideIcon;
  variant: "default" | "featured";
}) {
  const featured = variant === "featured";

  return (
    <article
      className={`relative flex h-full flex-col gap-4 ${toneClass[feature.tone]} ${
        featured
          ? "px-8 py-12 sm:px-10 sm:py-14 lg:px-12 lg:py-16"
          : "px-6 py-10 sm:px-8 sm:py-12"
      }`}
    >
      {featured ? (
        <span className="inline-flex w-fit rounded-full bg-white/20 px-3 py-1 text-xs font-semibold uppercase tracking-wide">
          Destacado
        </span>
      ) : null}
      <Icon
        className={`shrink-0 opacity-95 ${featured ? "h-12 w-12" : "h-10 w-10"}`}
        strokeWidth={1.5}
        aria-hidden
      />
      <h3 className={`font-semibold ${featured ? "text-xl sm:text-2xl" : "text-lg"}`}>
        {feature.title}
      </h3>
      <p className={`leading-relaxed opacity-95 ${featured ? "text-base sm:text-lg" : "text-sm"}`}>
        {feature.description}
      </p>
    </article>
  );
}

export function ProFeatureGrid() {
  const featuredIndex = proFeatures.findIndex((f) => f.highlighted);
  const featured = proFeatures[featuredIndex]!;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 lg:grid-rows-2">
      <div className="order-1 lg:col-start-1 lg:row-span-2">
        <FeatureCard
          feature={featured}
          icon={icons[featuredIndex] ?? Wallet}
          variant="featured"
        />
      </div>

      <div className="order-2 grid grid-cols-1 sm:grid-cols-2 lg:col-span-2 lg:col-start-2 lg:row-span-2">
        {secondaryGridOrder.map((featureIndex) => {
          const feature = proFeatures[featureIndex];
          return (
            <FeatureCard
              key={feature.title}
              feature={feature}
              icon={icons[featureIndex]}
              variant="default"
            />
          );
        })}
      </div>
    </div>
  );
}
