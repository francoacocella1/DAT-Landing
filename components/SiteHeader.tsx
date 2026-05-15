"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { getNavLinks } from "@/content/navigation";
import { siteUrls } from "@/lib/site";
import { CtaButton } from "./CtaButton";
import { Logo } from "./Logo";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const isProPage = pathname.startsWith("/medicos");
  const navLinks = getNavLinks(pathname);
  const ctaHref = isProPage ? siteUrls.proSignup : siteUrls.healthProfessional;
  const ctaLabel = isProPage ? "Sumarme a DAT" : "Soy profesional de la salud";

  return (
    <header className="sticky top-0 z-50 border-b border-dat-surface/80 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="shrink-0 focus-visible:outline-offset-4">
          <Logo />
        </Link>

        <nav
          className="hidden items-center gap-8 text-sm font-medium text-dat-navy md:flex"
          aria-label="Principal"
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-dat-navy-muted transition-colors hover:text-dat-navy focus-visible:rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-dat-teal"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden shrink-0 md:block">
          <CtaButton href={ctaHref} className="px-4 py-2.5 text-xs sm:text-sm">
            {ctaLabel}
          </CtaButton>
        </div>

        <button
          type="button"
          className="inline-flex rounded-lg p-2 text-dat-navy md:hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-dat-teal"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">{open ? "Cerrar menú" : "Abrir menú"}</span>
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open ? (
        <div
          id="mobile-nav"
          className="border-t border-dat-surface bg-white px-4 py-4 md:hidden"
        >
          <nav className="flex flex-col gap-3 text-sm font-medium" aria-label="Móvil">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-lg px-2 py-2 text-dat-navy-muted hover:bg-dat-surface hover:text-dat-navy"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <CtaButton
              href={ctaHref}
              className="mt-2 w-full text-center"
              onClick={() => setOpen(false)}
            >
              {ctaLabel}
            </CtaButton>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
