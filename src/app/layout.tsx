import type { Metadata, Viewport } from "next";
import "@fontsource/barlow-condensed/600.css";
import "@fontsource/barlow-condensed/700.css";
import "@fontsource/manrope/400.css";
import "@fontsource/manrope/500.css";
import "@fontsource/manrope/600.css";
import "@fontsource/manrope/700.css";
import "./globals.css";
import { site } from "@/content/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: "Box22 | Pintura e Estética Automotiva de Alto Padrão",
  description:
    "Pintura e estética automotiva de alto padrão na Box22. Certificado GYEON® e aplicador autorizado 3M. Fale com a equipe e solicite seu orçamento pelo WhatsApp.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: site.fullName,
    title: "Box22 — O padrão está nos detalhes.",
    description:
      "Pintura e estética automotiva de alto padrão. Solicite seu orçamento pelo WhatsApp.",
    url: site.url,
    images: [
      {
        url: "/images/social.webp",
        width: 1200,
        height: 630,
        alt: "Box22 — Pintura e Estética Automotiva. Fotografia ilustrativa.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Box22 | Pintura e Estética Automotiva",
    description: "O padrão está nos detalhes. Fale com a equipe pelo WhatsApp.",
    images: ["/images/social.webp"],
  },
  robots: { index: true, follow: true },
  icons: { icon: "/icon.svg" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#101214",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
