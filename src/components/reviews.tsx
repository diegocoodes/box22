import { Eyebrow } from "./ui";
import { site, testimonials } from "@/content/site";

export function Reviews() {
  const reviews = testimonials.filter((review) => review.approved);
  const rating = site.google.rating.toLocaleString("pt-BR", {
    minimumFractionDigits: 1,
  });

  return (
    <section
      id="avaliacoes"
      className="section reviews-section"
      aria-labelledby="reviews-title"
    >
      <div className="container">
        <div className="reviews-heading">
          <div>
            <Eyebrow>Feedbacks de clientes</Eyebrow>
            <h2 id="reviews-title">
              QUEM VEM,
              <br />
              <span>CONTA.</span>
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
              className="google-rating"
              aria-label={`Nota ${rating} de 5 no Google Maps`}
            >
              <span aria-hidden="true">★★★★★</span>
              <strong>{rating}</strong>
              <span>no Google Maps</span>
            </a>
          </div>
        </div>
        <div className="reviews-grid">
          {reviews.map((review) => (
            <figure className="review" key={review.name}>
              <span className="review-quote-mark" aria-hidden="true">
                “
              </span>
              <blockquote>{review.quote}</blockquote>
              <figcaption>
                <strong>{review.name}</strong>
                <a
                  href={review.source}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Google
                </a>
              </figcaption>
            </figure>
          ))}
        </div>
        <div className="reviews-bottom">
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
      </div>
    </section>
  );
}
