import Image from "next/image";
import { Camera, Check, Instagram, MapPin, ShieldCheck } from "lucide-react";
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
  const googleRating = site.google.rating.toLocaleString("pt-BR", {
    minimumFractionDigits: 1,
  });
  const ratingDate = site.google.checkedAt.split("-").reverse().join("/");
  const structuredData = {
    "@context": "https://schema.org",
    "@type": site.address && site.city ? "AutomotiveBusiness" : "Organization",
    name: site.fullName,
    url: site.url,
    description: "Pintura e estética automotiva de alto padrão.",
    telephone: site.contacts.map((contact) => `+${contact.phone}`),
    sameAs: [site.instagram, site.maps],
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
          <div className="hero-ghost" aria-hidden="true">
            22
          </div>
          <div className="container hero-layout">
            <div className="hero-content">
              <Eyebrow>PINTURA & ESTÉTICA AUTOMOTIVA · CUIABÁ</Eyebrow>
              <h1 id="hero-title">
                O PADRÃO ESTÁ
                <br />
                NOS <span>DETALHES.</span>
              </h1>
              <p className="hero-description">
                Seu carro tem personalidade.
                <br />
                Nosso cuidado faz ela brilhar.
              </p>
              <div className="hero-actions">
                <WhatsAppLink>Solicitar orçamento</WhatsAppLink>
                <a className="hero-work-link" href="#trabalhos">
                  Explore a Box22
                </a>
              </div>
              <a
                href={site.maps}
                target="_blank"
                rel="noopener noreferrer"
                className="hero-rating"
                aria-label={`Nota ${googleRating} de 5 no Google Maps (nova aba)}`}
              >
                <span className="google-g" aria-hidden="true">
                  G
                </span>
                <strong>{googleRating}</strong>
                <span className="stars" aria-hidden="true">
                  ★★★★★
                </span>
                <span>no Google</span>
              </a>
            </div>
            <div className="hero-visual">
              <div className="hero-photo">
                <Image
                  src={site.hero.image}
                  alt={site.hero.alt}
                  fill
                  loading="eager"
                  fetchPriority="high"
                  sizes="(max-width: 900px) 100vw, 60vw"
                />
              </div>
              <div className="hero-stamp" aria-hidden="true">
                <span>PAIXÃO PELO</span>
                <strong>DETALHE</strong>
                <span>ESSÊNCIA BOX22</span>
              </div>
              <span className="photo-label">
                DENTRO DO NOSSO ESTÚDIO · FOTO GOOGLE MAPS
              </span>
              <span className="hero-photo-note">
                COR. BRILHO. PERSONALIDADE.
              </span>
            </div>
          </div>
        </section>
        <div className="paint-tape" aria-hidden="true">
          <div>
            SEU CARRO, SUA IDENTIDADE. <span>✳</span> CUIDADO EM CADA DETALHE.{" "}
            <span>✳</span> ESSÊNCIA BOX22. <span>✳</span> SEU CARRO, SUA
            IDENTIDADE. <span>✳</span>
          </div>
        </div>
        <section
          className="manifesto container"
          aria-labelledby="manifesto-title"
        >
          <Eyebrow>ISSO É BOX22</Eyebrow>
          <h2 id="manifesto-title">
            A GENTE NÃO CUIDA
            <br />
            SÓ DE CARROS.
            <br />
            CUIDA DA SUA <span>PAIXÃO.</span>
          </h2>
          <div className="manifesto-side">
            <span className="drawn-spark" aria-hidden="true">
              ✳
            </span>
            <p>
              Da pintura ao acabamento, cada detalhe conta. Técnica, atenção e
              paixão por transformar o cuidado com o seu carro em algo especial.
            </p>
            <a className="text-link" href="#sobre">
              Conheça a nossa essência
            </a>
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
                <h2>
                  UM NOVO OLHAR.
                  <br />
                  <span>O MESMO CARRO.</span>
                </h2>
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
                src={site.hero.image}
                alt="McLaren amarelo dentro do estúdio Box22. Foto pública do Google Maps."
                fill
                sizes="(max-width: 700px) 100vw, 45vw"
              />
              <a
                className="image-disclaimer"
                href={site.maps}
                target="_blank"
                rel="noopener noreferrer"
              >
                Foto: Google Maps · set. 2021
              </a>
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

        <section
          id="avaliacoes"
          className="section reviews-section"
          aria-labelledby="reviews-title"
        >
          <div className="container reviews-layout">
            <div className="reviews-copy">
              <Eyebrow>QUEM CONHECE, AVALIA</Eyebrow>
              <h2 id="reviews-title">
                O CUIDADO APARECE.
                <br />
                <span>A CONFIANÇA TAMBÉM.</span>
              </h2>
              <p>
                Conheça as experiências de quem já passou pela Box22. As
                avaliações estão no nosso perfil do Google Maps.
              </p>
              <a
                className="button button-outline"
                href={site.maps}
                target="_blank"
                rel="noopener noreferrer"
              >
                Ver avaliações no Google
              </a>
            </div>
            <a
              className="google-rating-card"
              href={site.maps}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Box22: nota ${googleRating} de 5. Ver avaliações no Google Maps (nova aba)}`}
            >
              <span className="rating-card-top">
                <span className="google-g" aria-hidden="true">
                  G
                </span>{" "}
                GOOGLE MAPS
              </span>
              <strong>
                {googleRating}
                <span>/ 5</span>
              </strong>
              <span className="stars" aria-hidden="true">
                ★★★★★
              </span>
              <span className="rating-card-caption">
                Box22 Pintura e Estética Automotiva
              </span>
              <span className="rating-checked">
                Nota consultada em {ratingDate}
              </span>
            </a>
          </div>
          {reviews.length > 0 && (
            <div className="container reviews-grid">
              {reviews.map((review) => (
                <figure key={review.name}>
                  <blockquote>{review.quote}</blockquote>
                  <figcaption>
                    {review.name}
                    <a
                      href={review.source}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Ver avaliação original
                    </a>
                  </figcaption>
                </figure>
              ))}
            </div>
          )}
        </section>

        <section className="location-section" aria-labelledby="location-title">
          <div className="container location-layout">
            <MapPin size={34} aria-hidden="true" />
            <div>
              <Eyebrow>O SEU PRÓXIMO DESTINO</Eyebrow>
              <h2 id="location-title">NOS ENCONTRAMOS NA BOX.</h2>
              <p>
                {site.address} · {site.city} / {site.state}
              </p>
            </div>
            <a
              className="button button-outline"
              href={site.maps}
              target="_blank"
              rel="noopener noreferrer"
            >
              Como chegar
            </a>
          </div>
        </section>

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
