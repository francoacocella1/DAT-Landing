import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "DAT — Profesionales de la salud cerca tuyo",
  description:
    "Encontrá profesionales de la salud en Rosario y región. Buscá por especialidad, obra social y ubicación con DAT.",
  openGraph: {
    title: "DAT — Profesionales de la salud cerca tuyo",
    description:
      "Encontrá profesionales de la salud en Rosario y región. Buscá por especialidad, obra social y ubicación con DAT.",
    locale: "es_AR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${inter.variable} scroll-smooth`}>
      <body className="min-h-screen flex flex-col font-sans antialiased text-foreground bg-background">
        {children}
      </body>
    </html>
  );
}
