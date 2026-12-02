"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import { services } from "@/content/site";
import { Eyebrow, WhatsAppLink } from "./ui";
import { WorkshopVideo } from "./workshop-video";
import { MetalBackground } from "./metal-background";
import { MotionText } from "./motion-text";

export function Services() {
  const [selected, setSelected] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const service = services[selected];

  function navigate(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next = index;
    if (event.key === "ArrowDown" || event.key === "ArrowRight")
      next = (index + 1) % services.length;
    else if (event.key === "ArrowUp" || event.key === "ArrowLeft")
      next = (index - 1 + services.length) % services.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = services.length - 1;
    else return;
    event.preventDefault();
    setSelected(next);
    tabs.current[next]?.focus();
  }

  return (
    <section
      id="servicos"
      className="section services-section dark-section"
      aria-labelledby="services-title"
    >
      <MetalBackground />
      <div className="container">
        <div className="section-heading">
          <Eyebrow>O que fazemos</Eyebrow>
          <h2 id="services-title">
            <MotionText>COR. BRILHO.</MotionText>
            <br />
            <span><MotionText>ACABAMENTO.</MotionText></span>
          </h2>
        </div>
        <div className="service-layout">
          <div
            className="service-tabs"
            role="tablist"
            aria-label="Nossos serviços"
            aria-orientation="horizontal"
          >
            {services.map((item, index) => (
              <button
                key={item.id}
                ref={(element) => {
                  tabs.current[index] = element;
                }}
                id={`tab-${item.id}`}
                role="tab"
                aria-selected={index === selected}
                aria-controls={`panel-${item.id}`}
                tabIndex={index === selected ? 0 : -1}
                onClick={() => setSelected(index)}
                onKeyDown={(event) => navigate(event, index)}
              >
                {item.title}
              </button>
            ))}
          </div>
          <div
            key={service.id}
            id={`panel-${service.id}`}
            className="service-panel"
            role="tabpanel"
            aria-labelledby={`tab-${service.id}`}
            tabIndex={0}
          >
            <div className={`service-photo animated-border${service.video ? " service-video-frame" : ""}`}>
              {service.video ? (
                <WorkshopVideo
                  src={service.video}
                  poster={service.image}
                  className="service-video"
                  label={`vídeo de ${service.title.toLowerCase()}`}
                />
              ) : (
                <Image
                  src={service.image}
                  alt={service.alt}
                  fill
                  sizes="(max-width: 700px) 100vw, 40vw"
                />
              )}
            </div>
            <div className="service-copy">
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <WhatsAppLink
                className="text-link"
                message={`Olá! Gostaria de um orçamento de ${service.title.toLowerCase()} para meu veículo. Posso enviar fotos?`}
              >
                Conversar sobre esse serviço
              </WhatsAppLink>
              <p className="service-note">
                O orçamento depende da avaliação do veículo.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
