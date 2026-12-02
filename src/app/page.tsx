import Image from "next/image";
import { ArrowUpRight, Instagram } from "lucide-react";
import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { Brand, Eyebrow, WhatsAppLink } from "@/components/ui";
import { Gallery } from "@/components/gallery";
import { QuoteForm } from "@/components/quote-form";
import { Services } from "@/components/services";
import { Reviews } from "@/components/reviews";
import { WorkshopVideo } from "@/components/workshop-video";
import { MetalBackground } from "@/components/metal-background";
import { InkFilters, InkText } from "@/components/ink-type";
import { MotionText } from "@/components/motion-text";
import { SiteMotion } from "@/components/site-motion";
import { site } from "@/content/site";

export default function Home() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "AutomotiveBusiness",
    name: site.fullName,
    url: site.url,
    logo: `${site.url}${site.logo}`,
    image: `${site.url}${site.hero.image}`,
    description: "Pintura e estética automotiva em Cuiabá.",
    telephone: site.contacts.map((contact) => `+${contact.phone}`),
    sameAs: [site.instagram, site.maps],
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address,
      addressLocality: site.city,
      addressRegion: site.state,
      addressCountry: "BR",
    },
  };

  return (
    <>
      <InkFilters />
      <SiteMotion />
      <a className="skip-link" href="#conteudo">
        Pular para o conteúdo
      </a>
      <Header />
      <main id="conteudo">
        <Hero />

        <section
          id="sobre"
          className="section about-section paper-section light-metal-section"
          aria-labelledby="about-title"
        >
          <MetalBackground tone="light" />
          <div className="container about-layout">
            <div className="about-topline">
              <Eyebrow>A nossa oficina</Eyebrow>
              <span>Box22 · Cuiabá, MT</span>
            </div>
            <div className="about-content">
              <div className="about-video-frame">
                <WorkshopVideo src={site.studio.video} poster={site.studio.poster} />
              </div>
              <div className="about-copy">
                <h2 id="about-title" className="about-lead">
                  <MotionText>Paixão por carros.</MotionText>
                  <br />
                  <InkText>Cuidado em cada detalhe.</InkText>
                </h2>
                <div className="about-description">
                  <p>
                    <strong>A Box22 nasceu da paixão</strong> dos irmãos Fabio e
                    Eduardo Fontolan por carros. Em Cuiabá, a oficina reúne
                    pintura e estética automotiva no mesmo espaço.
                  </p>
                  <p>
                    <strong>Antes de começar, a gente olha de perto.</strong>{" "}
                    Entende o que o carro precisa, conversa sobre o serviço e
                    cuida do acabamento.
                  </p>
                </div>
                <a className="text-link" href="#servicos">
                  Conheça nossos serviços
                  <ArrowUpRight size={18} aria-hidden="true" />
                </a>
                <div className="credentials" aria-label="Credenciais da Box22">
                  <p>
                    <Image
                      className="credential-logo"
                      src="/images/gyeon-logo.svg"
                      alt="GYEON"
                      width={136}
                      height={46}
                    />
                    <span>Certificado GYEON</span>
                  </p>
                  <p>
                    <Image
                      className="credential-logo"
                      src="/images/3m-logo.svg"
                      alt="3M"
                      width={87}
                      height={46}
                    />
                    <span>Aplicador autorizado</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <Services />
        <Gallery />
        <Reviews />

        <section
          id="contato"
          className="section contact-section dark-section"
          aria-labelledby="contact-title"
        >
          <MetalBackground />
          <div className="container contact-grid">
            <div className="contact-copy">
              <Eyebrow>Vamos conversar</Eyebrow>
              <h2 id="contact-title">
                <MotionText>TRAZ</MotionText>
                <br />
                <MotionText>SEU</MotionText>
                <br />
                <span><MotionText>CARRO.</MotionText></span>
              </h2>
              <p>
                Conte o que você precisa. Envie fotos na conversa pelo WhatsApp
                para ajudar na avaliação.
              </p>
              <div className="contact-direct">
                {site.contacts.map((contact) => (
                  <WhatsAppLink
                    key={contact.phone}
                    phone={contact.phone}
                    className="phone-link"
                  >
                    {contact.display}
                  </WhatsAppLink>
                ))}
                <a
                  href={site.instagram}
                  className="instagram-contact"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Instagram size={19} aria-hidden="true" />
                  {site.instagramHandle}
                </a>
              </div>
              <div className="location-layout">
                <p>
                  {site.address}
                  <br />
                  Cuiabá, Mato Grosso
                </p>
                <a
                  href={site.maps}
                  className="text-link"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Como chegar
                </a>
              </div>
            </div>
            <QuoteForm />
          </div>
        </section>
      </main>
      <footer className="footer paper-surface light-metal-section">
        <MetalBackground tone="light" />
        <div className="container footer-inner">
          <Brand footer />
          <p>
            Pintura e estética automotiva.
            <br />
            Cuiabá, Mato Grosso.
          </p>
          <span>Box22. Todos os direitos reservados.</span>
        </div>
      </footer>
      <WhatsAppLink className="floating-whatsapp">
        <span className="sr-only">Solicitar orçamento pelo WhatsApp</span>
      </WhatsAppLink>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
    </>
  );
}
