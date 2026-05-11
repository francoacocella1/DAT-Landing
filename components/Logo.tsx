import { MapPin, Stethoscope } from "lucide-react";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-2 font-bold tracking-tight text-dat-navy ${className}`}
    >
      <span className="relative inline-flex h-9 w-9 items-center justify-center rounded-full bg-dat-navy text-white">
        <MapPin className="h-5 w-5" aria-hidden />
        <span className="absolute bottom-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-dat-teal text-white">
          <Stethoscope className="h-2.5 w-2.5" aria-hidden />
        </span>
      </span>
      <span className="text-xl">DAT</span>
    </span>
  );
}
