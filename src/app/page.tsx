import Image from "next/image";
import { Instagram } from "lucide-react";
import { Header } from "@/components/header";
import { Brand, Eyebrow, WhatsAppLink } from "@/components/ui";
import { Gallery } from "@/components/gallery";
import { QuoteForm } from "@/components/quote-form";
import { Services } from "@/components/services";
import { Reviews } from "@/components/reviews";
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
      <a className="skip-link" href="#conteudo">
        Pular para o conteúdo
      </a>
      <Header />
      <main id="conteudo">
        <section id="inicio" className="hero" aria-labelledby="hero-title">
          <div className="container">
            <div className="hero-top">
              <Eyebrow>Pintura e estética automotiva</Eyebrow>
              <span>Cuiabá, Mato Grosso</span>
            </div>
            <div className="hero-composition">
              <span className="hero-paint" aria-hidden="true" />
              <h1 id="hero-title">
                SEU CARRO.
                <br />
                SUA PRESENÇA.
              </h1>
              <span className="hero-handwriting" aria-hidden="true">
                No capricho.
              </span>
            </div>
            <div className="hero-bottom">
              <div className="hero-intro">
                <p>
                  Cor, acabamento e atenção a cada superfície. A Box22 cuida da
                  pintura e da estética do seu carro em Cuiabá.
                </p>
                <WhatsAppLink>Fale com a Box22</WhatsAppLink>
              </div>
              <a className="hero-photo" href="#trabalhos">
                <Image
                  src={site.hero.image}
                  alt={site.hero.alt}
                  fill
                  loading="eager"
                  fetchPriority="high"
                  sizes="(max-width: 600px) 100vw, 40vw"
                />
                <span>O trabalho de perto</span>
              </a>
            </div>
          </div>
        </section>

        <section
          id="sobre"
          className="section about-section"
          aria-labelledby="about-title"
        >
          <div className="container about-layout">
            <div className="about-art">
              <Eyebrow>A nossa oficina</Eyebrow>
              <span className="about-loop" aria-hidden="true" />
              <h2 id="about-title">
                CUIDAR
                <br />É O NOSSO
                <br />
                <span>OFÍCIO.</span>
              </h2>
            </div>
            <div className="about-copy">
              <p>
                A Box22 nasceu da paixão dos irmãos Fabio e Eduardo Fontolan por
                carros. Em Cuiabá, a oficina reúne pintura e estética automotiva
                no mesmo espaço.
              </p>
              <p>
                Antes de começar, a gente olha de perto. Entende o que o carro
                precisa, conversa sobre o serviço e cuida do acabamento.
              </p>
              <div className="credentials" aria-label="Credenciais da Box22">
                <p>
                  <strong>
                    GYEON<sup>®</sup>
                  </strong>
                  <span>Certificado GYEON</span>
                </p>
                <p>
                  <strong>3M</strong>
                  <span>Aplicador autorizado</span>
                </p>
              </div>
              <a className="text-link" href="#servicos">
                Conheça os serviços
              </a>
            </div>
          </div>
        </section>

        <Services />
        <Gallery />
        <Reviews />

        <section
          id="contato"
          className="section contact-section"
          aria-labelledby="contact-title"
        >
          <div className="container contact-grid">
            <div className="contact-copy">
              <Eyebrow>Vamos conversar</Eyebrow>
              <h2 id="contact-title">
                TRAZ
                <br />
                SEU
                <br />
                <span>CARRO.</span>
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
      <footer className="footer">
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
