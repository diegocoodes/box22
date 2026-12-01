"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Instagram, Maximize2, X } from "lucide-react";
import {
  services,
  site,
  works,
  type Work,
  type ServiceId,
} from "@/content/site";
import { Eyebrow } from "./ui";

export function Gallery() {
  const approved = works.filter((work) => work.approved);
  const [category, setCategory] = useState<ServiceId | "all">("all");
  const [selected, setSelected] = useState<Work | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const visible = approved.filter(
    (work) => category === "all" || work.category === category,
  );
  const categories = services.filter((service) =>
    approved.some((work) => work.category === service.id),
  );

  useEffect(() => {
    if (!selected) return;
    dialog.current?.showModal();
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = overflow;
    };
  }, [selected]);

  function close() {
    dialog.current?.close();
    setSelected(null);
  }

  return (
    <section id="trabalhos" className="section works-section">
      <div className="container">
        <div className="section-heading">
          <div>
            <Eyebrow>DENTRO DA BOX22</Eyebrow>
            <h2>O detalhe é a nossa arte.</h2>
          </div>
          <a
            href={site.instagram}
            className="text-link"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Instagram size={19} /> Acompanhe @box22br
            <span className="sr-only"> (nova aba)</span>
          </a>
        </div>
        {approved.length ? (
          <>
            {categories.length > 1 && (
              <div className="gallery-filters" aria-label="Filtrar trabalhos">
                <button
                  className={category === "all" ? "selected" : ""}
                  aria-pressed={category === "all"}
                  onClick={() => setCategory("all")}
                >
                  Todos
                </button>
                {categories.map((service) => (
                  <button
                    key={service.id}
                    aria-pressed={category === service.id}
                    className={category === service.id ? "selected" : ""}
                    onClick={() => setCategory(service.id)}
                  >
                    {service.title}
                  </button>
                ))}
              </div>
            )}
            <div className="gallery-grid">
              {visible.map((work) => (
                <button
                  key={work.id}
                  className="work-item"
                  onClick={() => setSelected(work)}
                  aria-label={`Ampliar: ${work.title}`}
                >
                  <Image
                    src={work.image}
                    alt={work.alt}
                    fill
                    sizes="(max-width: 700px) 100vw, 33vw"
                  />
                  <span>
                    {work.title}
                    <Maximize2 size={18} />
                  </span>
                </button>
              ))}
            </div>
            <p className="sr-only" aria-live="polite">
              {visible.length} trabalhos exibidos
            </p>
            <p className="photo-source">
              Foto pública do perfil da Box22 · {site.google.photoDate}.{" "}
              <a
                href={site.google.photoSource}
                target="_blank"
                rel="noopener noreferrer"
              >
                Ver no Google Maps
              </a>
            </p>
          </>
        ) : (
          <div className="instagram-feature">
            <div className="instagram-feature-copy">
              <span className="overline">DIRETO DO NOSSO DIA A DIA</span>
              <h3>
                Os detalhes dizem mais.
                <br />
                Veja de perto no Instagram.
              </h3>
              <p>
                Conheça os veículos, os cuidados e os trabalhos que passam pela
                Box22.
              </p>
              <a
                href={site.instagram}
                className="button button-outline"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Instagram size={19} /> Ver trabalhos no Instagram
                <span className="sr-only"> (nova aba)</span>
              </a>
            </div>
            <div className="instagram-art" aria-hidden="true">
              <Instagram strokeWidth={0.65} />
              <span>@box22br</span>
            </div>
          </div>
        )}
        <dialog
          ref={dialog}
          className="lightbox"
          onCancel={() => setSelected(null)}
          onClick={(event) => {
            if (event.target === event.currentTarget) close();
          }}
          aria-label={selected?.title ?? "Foto do trabalho"}
        >
          {selected && (
            <div className="lightbox-content">
              <button
                className="icon-button lightbox-close"
                onClick={close}
                aria-label="Fechar foto"
              >
                <X />
              </button>
              <div className="lightbox-image">
                <Image
                  src={selected.image}
                  alt={selected.alt}
                  fill
                  sizes="90vw"
                />
              </div>
              <p>{selected.title}</p>
            </div>
          )}
        </dialog>
      </div>
    </section>
  );
}
