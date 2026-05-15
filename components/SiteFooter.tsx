"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { footer } from "@/content/landing";
import { getNavLinks } from "@/content/navigation";

export function SiteFooter() {
  const pathname = usePathname();
  const navLinks = getNavLinks(pathname);

  return (
    <footer
      id="contacto"
      className="border-t border-dat-muted/15 bg-white px-4 py-8 sm:px-6 lg:px-8"
    >
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
        <nav className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-dat-muted" aria-label="Pie de página">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="hover:text-dat-navy focus-visible:rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-dat-teal"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <p className="text-sm text-dat-muted">{footer.copyright}</p>
      </div>
    </footer>
  );
}
