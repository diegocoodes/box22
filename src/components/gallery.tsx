"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import dynamic from "next/dynamic";
import { Maximize2, X } from "lucide-react";
import { works, type Work } from "@/content/site";
import { Eyebrow } from "./ui";
import { InkText } from "./ink-type";
import { MetalBackground } from "./metal-background";
import { MotionText } from "./motion-text";

const approvedWorks = works.filter((work) => work.approved);
const carouselItems = approvedWorks.map((work) => ({ src: work.image, title: work.title, alt: work.alt, aspect: 3 / 4 }));

function GalleryPreview() {
  return (
    <div className="liquid-carousel">
      <div className="liquid-carousel-fallback">
        <Image src={approvedWorks[0].image} alt={approvedWorks[0].alt} fill sizes="(max-width: 600px) 75vw, 360px" />
      </div>
    </div>
  );
}

const GlassCarousel = dynamic(() => import("./ui/liquid-glass-carousel").then((module) => module.LiquidGlassCarousel), {
  loading: () => <GalleryPreview />,
  ssr: false,
});

export function Gallery() {
  const [selected, setSelected] = useState<Work | null>(null);
  const [enhanced, setEnhanced] = useState(false);
  const [active, setActive] = useState(0);
  const section = useRef<HTMLElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (!section.current) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setEnhanced(true);
        observer.disconnect();
      }
    }, { rootMargin: "300px" });
    observer.observe(section.current);
    return () => observer.disconnect();
  }, []);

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
      ref={section}
      id="trabalhos"
      className="works-section paper-section light-metal-section"
      aria-labelledby="works-title"
    >
      <MetalBackground tone="light" />
      <div className="container gallery-heading">
        <Eyebrow>É aqui que acontece</Eyebrow>
        <h2 id="works-title">
          <MotionText>DENTRO</MotionText>
          <br />
          <InkText>DA OFICINA.</InkText>
        </h2>
      </div>
      <div className="gallery-band">
        <div className="gallery-showcase">
          <div className="gallery-carousel-frame">
            {enhanced ? (
              <GlassCarousel
                items={carouselItems}
                autoPlay={!selected}
                onActiveChange={setActive}
                onItemSelect={(index) => setSelected(approvedWorks[index])}
              />
            ) : <GalleryPreview />}
          </div>
          <div className="container gallery-thumbnails" aria-label="Ampliar fotos da oficina">
            {approvedWorks.map((work, index) => (
              <figure className="gallery-figure" key={work.id}>
                <button
                  className="work-item"
                  data-active={index === active}
                  onClick={() => setSelected(work)}
                  aria-label={`Ampliar: ${work.title}`}
                >
                  <Image
                    src={work.image}
                    alt={work.alt}
                    fill
                    sizes="(max-width: 600px) 84px, 110px"
                  />
                  <span>
                    <span className="sr-only">{work.title}</span>
                    <Maximize2 size={17} aria-hidden="true" />
                  </span>
                </button>
                {work.credit && work.source && (
                  <figcaption>
                    <a
                      href={work.source}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {work.credit}
                    </a>
                  </figcaption>
                )}
              </figure>
            ))}
          </div>
        </div>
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
            {selected.credit && selected.source && (
              <a
                className="photo-credit"
                href={selected.source}
                target="_blank"
                rel="noopener noreferrer"
              >
                Foto: {selected.credit}
              </a>
            )}
          </div>
        )}
      </dialog>
    </section>
  );
}
