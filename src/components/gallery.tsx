"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Maximize2, X } from "lucide-react";
import { site, works, type Work } from "@/content/site";
import { Eyebrow } from "./ui";

export function Gallery() {
  const [selected, setSelected] = useState<Work | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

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
    <section
      id="trabalhos"
      className="works-section"
      aria-labelledby="works-title"
    >
      <div className="container gallery-heading">
        <Eyebrow>É aqui que acontece</Eyebrow>
        <h2 id="works-title">
          DENTRO
          <br />
          <span>DA OFICINA.</span>
        </h2>
      </div>
      <div className="gallery-band">
        <div className="container gallery-grid">
          {works
            .filter((work) => work.approved)
            .map((work) => (
              <figure className="gallery-figure" key={work.id}>
                <button
                  className="work-item"
                  onClick={() => setSelected(work)}
                  aria-label={`Ampliar: ${work.title}`}
                >
                  <Image
                    src={work.image}
                    alt={work.alt}
                    fill
                    sizes="(max-width: 700px) 88vw, 33vw"
                  />
                  <span>
                    {work.title}
                    <Maximize2 size={17} aria-hidden="true" />
                  </span>
                </button>
                <figcaption>
                  <a
                    href={work.source}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {work.credit}
                  </a>
                </figcaption>
              </figure>
            ))}
        </div>
      </div>
      <div className="container gallery-bottom">
        <p>O estúdio, os carros e o trabalho de cada dia.</p>
        <a
          href={site.instagram}
          className="text-link"
          target="_blank"
          rel="noopener noreferrer"
        >
          Mais no Instagram
        </a>
      </div>
      <dialog
        ref={dialog}
        className="lightbox"
        onCancel={() => setSelected(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}
        aria-label={selected?.title ?? "Foto da Box22"}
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
            <a
              className="photo-credit"
              href={selected.source}
              target="_blank"
              rel="noopener noreferrer"
            >
              Foto: {selected.credit}
            </a>
          </div>
        )}
      </dialog>
    </section>
  );
}
