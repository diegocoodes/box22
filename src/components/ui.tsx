import type { ReactNode } from "react";
import Image from "next/image";
import { site, whatsappUrl } from "@/content/site";

export function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M20.5 11.7a8.5 8.5 0 0 1-12.6 7.5L3 20.5l1.3-4.8a8.5 8.5 0 1 1 16.2-4Z" />
      <path d="M8.4 7.4c.3-.1.6 0 .7.3l.9 1.9c.1.3 0 .5-.2.8l-.6.7c.7 1.5 1.8 2.6 3.4 3.2l.8-.9c.2-.2.4-.2.7-.1l1.9.9c.3.1.4.4.3.7-.2 1.1-1 1.7-2.1 1.7-3.9-.1-7.5-3.5-7.5-7.2 0-1 .6-1.7 1.7-2Z" />
    </svg>
  );
}

export function Brand({ footer = false }: { footer?: boolean }) {
  return (
    <a
      href="#inicio"
      className={`brand${footer ? " brand-footer" : ""}`}
      aria-label="Box22 — início"
    >
      {site.logo ? (
        <Image
          src={site.logo}
          width={152}
          height={54}
          alt="Box22 Pintura e Estética Automotiva"
        />
      ) : (
        <>
          <span className="brand-name">
            BOX<span>22</span>
            <i aria-hidden="true" />
          </span>
          <span className="brand-caption">PINTURA & ESTÉTICA AUTOMOTIVA</span>
        </>
      )}
    </a>
  );
}

export function WhatsAppLink({
  children = "Solicitar orçamento",
  className = "button button-primary",
  phone,
  message,
}: {
  children?: ReactNode;
  className?: string;
  phone?: string;
  message?: string;
}) {
  return (
    <a
      className={className}
      href={whatsappUrl(phone, message)}
      target="_blank"
      rel="noopener noreferrer"
    >
      <WhatsAppIcon />
      {children}
      <span className="sr-only"> (abre o WhatsApp em nova aba)</span>
    </a>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="eyebrow">
      <span aria-hidden="true" />
      {children}
    </p>
  );
}
