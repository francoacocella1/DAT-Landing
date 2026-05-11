import Link from "next/link";
import type { ComponentProps } from "react";

type Props = Omit<ComponentProps<typeof Link>, "className"> & {
  className?: string;
  variant?: "primary" | "outline";
};

export function CtaButton({
  variant = "primary",
  className = "",
  ...props
}: Props) {
  const base =
    "inline-flex items-center justify-center rounded-lg px-6 py-3 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dat-teal";
  const styles =
    variant === "primary"
      ? "bg-dat-teal text-white hover:bg-dat-teal-hover"
      : "border-2 border-white text-white hover:bg-white/10";

  return <Link className={`${base} ${styles} ${className}`} {...props} />;
}
