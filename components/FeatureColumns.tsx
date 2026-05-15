import { BookUser, Info, Search } from "lucide-react";
import { features } from "@/content/landing";

export type FeatureItem = {
  title: string;
  description: string;
  tone: "light" | "medium" | "dark";
  highlighted?: boolean;
};

const icons = [Search, Info, BookUser] as const;

const toneClass = {
  light: "bg-dat-feature-light text-dat-navy",
  medium: "bg-dat-feature-mid text-white",
  dark: "bg-dat-feature-dark text-white",
} as const;

export function FeatureColumns() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3">
      {features.map((f, i) => {
        const Icon = icons[i];
        return (
          <div
            key={f.title}
            className={`flex flex-col gap-4 px-6 py-12 sm:px-10 sm:py-14 ${toneClass[f.tone]}`}
          >
            <Icon className="h-10 w-10 shrink-0 opacity-95" strokeWidth={1.5} aria-hidden />
            <h3 className="text-lg font-semibold">{f.title}</h3>
            <p className="text-sm leading-relaxed opacity-95">{f.description}</p>
          </div>
        );
      })}
    </div>
  );
}
