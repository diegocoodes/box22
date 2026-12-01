import type { Metadata, Viewport } from "next";
import "@fontsource/barlow-condensed/600.css";
import "@fontsource/barlow-condensed/700.css";
import "@fontsource/permanent-marker/400.css";
import "@fontsource/manrope/400.css";
import "@fontsource/manrope/500.css";
import "@fontsource/manrope/600.css";
import "@fontsource/manrope/700.css";
import "./globals.css";
import { site } from "@/content/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: "Box22 | Pintura e Estética Automotiva em Cuiabá",
  description:
    "Pintura e estética automotiva de alto padrão na Box22. Certificado GYEON® e aplicador autorizado 3M. Fale com a equipe e solicite seu orçamento pelo WhatsApp.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: site.fullName,
    title: "Box22 | Pintura e estética automotiva",
    description:
      "Pintura e estética automotiva de alto padrão. Solicite seu orçamento pelo WhatsApp.",
    url: site.url,
    images: [
      {
        url: "/images/box22-mclaren.webp",
        width: 1440,
        height: 811,
        alt: "McLaren no estúdio Box22",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Box22 | Pintura e Estética Automotiva",
    description:
      "Pintura e estética automotiva em Cuiabá. Fale com a equipe pelo WhatsApp.",
    images: ["/images/box22-mclaren.webp"],
  },
  robots: { index: true, follow: true },
  icons: { icon: "/images/box22-logo.jpg" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#101010",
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
