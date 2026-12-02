import { ArrowUpRight } from "lucide-react";
import { Eyebrow } from "./ui";
import { InkText } from "./ink-type";
import { MetalBackground } from "./metal-background";
import { MotionText } from "./motion-text";
import { site, testimonials } from "@/content/site";

export function Reviews() {
  const reviews = testimonials.filter((review) => review.approved);
  const rating = site.google.rating.toLocaleString("pt-BR", {
    minimumFractionDigits: 1,
  });

  return (
    <section
      id="avaliacoes"
      className="section reviews-section reviews-section--red dark-section"
      aria-labelledby="reviews-title"
    >
      <MetalBackground tone="red" />
      <div className="container">
        <div className="reviews-heading">
          <div>
            <Eyebrow>Feedbacks de clientes</Eyebrow>
            <h2 id="reviews-title">
              <MotionText>QUEM VEM,</MotionText>
              <br />
              <InkText>CONTA.</InkText>
            </h2>
          </div>
          <div className="reviews-intro">
            <p>
              Algumas experiências de quem já deixou o carro com a Box22,
              publicadas no Google.
            </p>
            <a
              href={site.maps}
              target="_blank"
              rel="noopener noreferrer"
              className="google-rating animated-border"
              aria-label={`Nota ${rating} de 5 no Google Maps`}
            >
              <span aria-hidden="true">★★★★★</span>
              <strong>{rating}</strong>
              <span>no Google Maps</span>
            </a>
          </div>
        </div>
        <div className="reviews-controls">
          <p>Relatos de quem conhece a Box22.</p>
        </div>
      </div>
      <div className="reviews-marquee" id="reviews-marquee" role="region" aria-label="Depoimentos de clientes">
        <div className="reviews-track">
          {[false, true].map((duplicate) => (
            <div
              className="reviews-grid"
              key={String(duplicate)}
              aria-hidden={duplicate || undefined}
            >
              {reviews.map((review) => (
                <figure className="review animated-border" key={review.name}>
                  <div className="review-top">
                    <span className="review-quote-mark" aria-hidden="true">
                      “
                    </span>
                    <span className="review-platform">Google Maps</span>
                  </div>
                  <blockquote>{review.quote}</blockquote>
                  <figcaption>
                    <div className="review-author">
                      <span className="review-avatar" aria-hidden="true">
                        {review.name
                          .trim()
                          .split(/\s+/)
                          .map((part) => part[0])
                          .slice(0, 2)
                          .join("")}
                      </span>
                      <div>
                        <strong>{review.name}</strong>
                        <span>Cliente Box22</span>
                      </div>
                    </div>
                    <a
                      href={review.source}
                      target="_blank"
                      rel="noopener noreferrer"
                      tabIndex={duplicate ? -1 : undefined}
                      aria-label="Ver perfil da Box22 no Google Maps"
                    >
                      <ArrowUpRight size={18} aria-hidden="true" />
                    </a>
                  </figcaption>
                </figure>
              ))}
            </div>
          ))}
        </div>
      </div>
      <div className="container reviews-bottom">
        <p>Conheça também os outros relatos no perfil da oficina.</p>
        <a
          href={site.maps}
          className="text-link"
          target="_blank"
          rel="noopener noreferrer"
        >
          Ver avaliações no Google
        </a>
      </div>
    </section>
  );
}
