import Image from "next/image";
import { Instagram } from "lucide-react";
import { Header } from "@/components/header";
import { Brand, Eyebrow, WhatsAppLink } from "@/components/ui";
import { Gallery } from "@/components/gallery";
import { QuoteForm } from "@/components/quote-form";
import { Services } from "@/components/services";
import { site } from "@/content/site";

export default function Home() {
  const rating = site.google.rating.toLocaleString("pt-BR", {
    minimumFractionDigits: 1,
  });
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
          <div className="container hero-heading">
            <Eyebrow>Pintura e estética automotiva em Cuiabá</Eyebrow>
            <h1 id="hero-title">
              SEU CARRO.
              <br />
              <span>BEM CUIDADO.</span>
            </h1>
          </div>
          <div className="hero-ribbon">
            <div className="hero-photo">
              <Image
                src={site.hero.image}
                alt={site.hero.alt}
                fill
                loading="eager"
                fetchPriority="high"
                sizes="(max-width: 700px) 100vw, 85vw"
              />
            </div>
          </div>
          <div className="container hero-bottom">
            <p>
              Da pintura ao último acabamento.
              <br />O cuidado com seu carro começa aqui.
            </p>
            <WhatsAppLink>Vamos conversar</WhatsAppLink>
            <a href="#trabalhos" className="text-link">
              Veja a Box22 de perto
            </a>
          </div>
        </section>

        <section
          id="sobre"
          className="section about-section"
          aria-labelledby="about-title"
        >
          <div className="container about-layout">
            <Eyebrow>A nossa oficina</Eyebrow>
            <div className="about-body">
              <h2 id="about-title">
                OFICINA DE QUEM
                <br />
                <span>GOSTA DE CARRO.</span>
              </h2>
              <div className="about-details">
                <p>
                  A Box22 nasceu da paixão dos irmãos Fabio e Eduardo Fontolan
                  por carros. Em Cuiabá, a oficina reúne pintura e estética
                  automotiva no mesmo espaço.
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
              </div>
            </div>
          </div>
        </section>

        <Services />
        <Gallery />

        <section
          id="avaliacoes"
          className="reviews-section"
          aria-labelledby="reviews-title"
        >
          <div className="container reviews-layout">
            <div>
              <Eyebrow>Quem já passou por aqui</Eyebrow>
              <h2 id="reviews-title">
                AVALIAÇÕES
                <br />
                <span>DOS CLIENTES.</span>
              </h2>
            </div>
            <div className="reviews-detail">
              <a
                href={site.maps}
                target="_blank"
                rel="noopener noreferrer"
                className="google-rating"
                aria-label={`Nota ${rating} de 5 no Google Maps`}
              >
                <span aria-hidden="true">★★★★★</span>
                <strong>{rating}</strong>
                <span>no Google Maps</span>
              </a>
              <p>
                Veja o que os clientes contam sobre o atendimento e os serviços
                da Box22.
              </p>
              <a
                href={site.maps}
                className="text-link"
                target="_blank"
                rel="noopener noreferrer"
              >
                Ver avaliações no Google
              </a>
            </div>
          </div>
        </section>

        <section
          id="contato"
          className="section contact-section"
          aria-labelledby="contact-title"
        >
          <div className="container contact-grid">
            <div className="contact-copy">
              <Eyebrow>Fale com a Box22</Eyebrow>
              <h2 id="contact-title">
                VAMOS
                <br />
                CUIDAR DO
                <br />
                <span>SEU CARRO?</span>
              </h2>
              <p>
                Conte o que você precisa. Se tiver fotos do carro, envie na
                conversa pelo WhatsApp para ajudar na avaliação.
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
