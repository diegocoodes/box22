import Image from "next/image";
import { Camera, Check, Instagram, ShieldCheck } from "lucide-react";
import { Header } from "@/components/header";
import { Brand, Eyebrow, WhatsAppLink } from "@/components/ui";
import { Gallery } from "@/components/gallery";
import { QuoteForm } from "@/components/quote-form";
import { services, site, testimonials } from "@/content/site";

function Credentials({ compact = false }: { compact?: boolean }) {
  return (
    <div
      className={compact ? "credentials credentials-compact" : "credentials"}
      aria-label="Credenciais da Box22"
    >
      <div className="credential">
        <span className="gyeon-wordmark">
          GYEON<sup>®</sup>
        </span>
        <span>
          <ShieldCheck size={16} />
          Certificado GYEON®
        </span>
      </div>
      <div className="credential">
        <span className="three-m-wordmark">3M</span>
        <span>
          <Check size={16} />
          Aplicador autorizado
        </span>
      </div>
    </div>
  );
}

export default function Home() {
  const reviews = testimonials.filter((review) => review.approved);
  const structuredData = {
    "@context": "https://schema.org",
    "@type": site.address && site.city ? "AutomotiveBusiness" : "Organization",
    name: site.fullName,
    url: site.url,
    description: "Pintura e estética automotiva de alto padrão.",
    telephone: site.contacts.map((contact) => `+${contact.phone}`),
    sameAs: [site.instagram],
    ...(site.logo ? { logo: `${site.url}${site.logo}` } : {}),
    ...(site.regionServed ? { areaServed: site.regionServed } : {}),
    ...(site.address && site.city
      ? {
          address: {
            "@type": "PostalAddress",
            streetAddress: site.address,
            addressLocality: site.city,
            addressRegion: site.state,
            addressCountry: "BR",
          },
        }
      : {}),
  };

  return (
    <>
      <a className="skip-link" href="#conteudo">
        Pular para o conteúdo
      </a>
      <Header />
      <main id="conteudo">
        <section id="inicio" className="hero" aria-labelledby="hero-title">
          <div className="hero-media">
            <picture>
              <source
                media="(max-width: 700px)"
                srcSet={site.hero.mobileImage}
              />
              <Image
                src={site.hero.image}
                alt={site.hero.alt}
                fill
                loading="eager"
                fetchPriority="high"
                sizes="(max-width: 700px) 100vw, 80vw"
              />
            </picture>
          </div>
          <div className="hero-shade" aria-hidden="true" />
          <div className="container hero-content">
            <Eyebrow>PINTURA & ESTÉTICA AUTOMOTIVA</Eyebrow>
            <h1 id="hero-title">
              O PADRÃO ESTÁ
              <br />
              NOS <span>DETALHES.</span>
            </h1>
            <p className="hero-subtitle">
              Pintura e estética automotiva em alto padrão.
            </p>
            <p className="hero-description">
              Cuidado automotivo nos detalhes, com serviços especializados e
              produtos de marcas reconhecidas.
            </p>
            <div className="hero-actions">
              <WhatsAppLink>Solicitar orçamento</WhatsAppLink>
              <a className="button button-quiet" href="#trabalhos">
                Conheça nossos trabalhos
              </a>
            </div>
          </div>
          <div className="container hero-bottom">
            <a className="scroll-cue" href="#servicos">
              <span aria-hidden="true" />
              Explore o cuidado Box22
            </a>
            {site.hero.imageIsIllustrative && (
              <span className="image-disclaimer">Imagem ilustrativa</span>
            )}
          </div>
        </section>

        <div className="credential-band">
          <div className="container credential-band-inner">
            <p>
              CUIDADO ESPECIALIZADO.
              <br />
              <span>MARCAS RECONHECIDAS.</span>
            </p>
            <Credentials />
            <span className="credential-band-note">
              A atenção que o seu carro merece.
              <br />
              Do primeiro contato ao acabamento.
            </span>
          </div>
        </div>

        <section id="servicos" className="section services-section">
          <div className="container">
            <div className="section-heading">
              <div>
                <Eyebrow>NOSSOS SERVIÇOS</Eyebrow>
                <h2>Seu carro. Nosso cuidado.</h2>
              </div>
              <p>
                Para quem valoriza cada detalhe.
                <br />
                Conheça o cuidado da Box22.
              </p>
            </div>
            <div className="services-grid">
              {services.map((service) => (
                <article className="service-card" key={service.id}>
                  <div className={`service-image service-image-${service.id}`}>
                    <Image
                      src={service.image}
                      alt={service.alt}
                      fill
                      sizes="(max-width: 700px) 100vw, 50vw"
                    />
                    {service.imageIsIllustrative && (
                      <span className="image-disclaimer">
                        Imagem ilustrativa
                      </span>
                    )}
                    <span className="service-tag">
                      BOX22 ·{" "}
                      {service.id === "pintura" ? "PINTURA" : "ESTÉTICA"}
                    </span>
                  </div>
                  <div className="service-content">
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                    <WhatsAppLink
                      className="service-link"
                      message={`Olá! Gostaria de solicitar um orçamento de ${service.title.toLowerCase()} para meu veículo. Posso enviar algumas fotos?`}
                    >
                      Solicitar orçamento
                    </WhatsAppLink>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="sobre" className="section about-section">
          <div className="container about-grid">
            <div className="about-image">
              <Image
                src="/images/detalhe.webp"
                alt="Perfil de um esportivo vermelho, com destaque para a carroceria. Imagem ilustrativa."
                fill
                sizes="(max-width: 700px) 100vw, 45vw"
              />
              <span className="image-disclaimer">Imagem ilustrativa</span>
              <span className="about-image-caption">
                PAIXÃO POR CARROS.
                <br />
                RESPEITO AOS DETALHES.
              </span>
            </div>
            <div className="about-copy">
              <Eyebrow>ESSÊNCIA BOX22</Eyebrow>
              <h2>
                Mais que aparência.
                <br />
                <span>É sobre cuidado.</span>
              </h2>
              <p>
                Um carro carrega histórias. Cuidar dele é dar atenção ao que faz
                diferença: a pintura, o acabamento e cada detalhe.
              </p>
              <p>
                A Box22 é especializada em pintura e estética automotiva de alto
                padrão. Um cuidado que une atenção técnica e produtos de marcas
                reconhecidas.
              </p>
              <div className="about-certification">
                <ShieldCheck size={24} />
                <p>
                  Certificado GYEON® e aplicador autorizado 3M.
                  <span>Credenciais que fazem parte da nossa história.</span>
                </p>
              </div>
              <a href="#contato" className="button button-outline">
                Converse com a nossa equipe
              </a>
            </div>
          </div>
        </section>

        <Gallery />

        {reviews.length > 0 && (
          <section
            className="section reviews-section"
            aria-labelledby="reviews-title"
          >
            <div className="container">
              <Eyebrow>QUEM CONFIA NA BOX22</Eyebrow>
              <h2 id="reviews-title">Experiências de quem conhece.</h2>
              <div className="reviews-grid">
                {reviews.map((review) => (
                  <figure key={`${review.name}-${review.quote}`}>
                    <blockquote>{review.quote}</blockquote>
                    <figcaption>
                      {review.name}
                      {review.source && (
                        <a
                          href={review.source}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Ver avaliação original
                        </a>
                      )}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </section>
        )}

        <section id="contato" className="section contact-section">
          <div className="container contact-grid">
            <div className="contact-copy">
              <Eyebrow>VAMOS CUIDAR DO SEU CARRO</Eyebrow>
              <h2>
                O próximo detalhe
                <br />
                começa com uma
                <br />
                <span>boa conversa.</span>
              </h2>
              <p>
                Conte o que você deseja fazer no seu veículo. Nossa equipe te
                ajuda a dar o próximo passo.
              </p>
              <div className="photo-tip">
                <Camera size={22} />
                <p>
                  Tem fotos do seu carro?
                  <span>Envie pelo WhatsApp para ajudar na avaliação.</span>
                </p>
              </div>
              <div className="contact-direct">
                <span className="overline">PREFERE FALAR DIRETO?</span>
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
                  <Instagram size={19} /> {site.instagramHandle}
                  <span className="sr-only"> (nova aba)</span>
                </a>
              </div>
              {site.address && (
                <p className="address">
                  {site.address}
                  {site.city && ` — ${site.city}`}
                  {site.state && `, ${site.state}`}
                </p>
              )}
              {site.openingHours && <p>{site.openingHours}</p>}
            </div>
            <QuoteForm />
          </div>
        </section>
      </main>
      <footer className="footer">
        <div className="container">
          <div className="footer-top">
            <Brand footer />
            <p>O padrão está nos detalhes.</p>
            <a
              href={site.instagram}
              className="icon-button"
              aria-label="Instagram da Box22 (nova aba)"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Instagram size={21} />
            </a>
          </div>
          <div className="footer-bottom">
            <p>
              © {new Date().getFullYear()} Box22. Todos os direitos reservados.
            </p>
            <p>Pintura & estética automotiva.</p>
          </div>
        </div>
      </footer>
      <WhatsAppLink className="floating-whatsapp">
        <span className="floating-label">Vamos conversar?</span>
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
