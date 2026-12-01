export type ServiceId = "pintura" | "estetica";
export type Service = {
  id: ServiceId;
  title: string;
  description: string;
  image: string;
  alt: string;
  imageIsIllustrative: boolean;
};
export type Work = {
  id: string;
  title: string;
  category: ServiceId;
  image: string;
  alt: string;
  /** Publish only company-approved photos of actual Box22 work. */
  approved: boolean;
};
export type Testimonial = {
  name: string;
  quote: string;
  source?: string;
  approved: boolean;
};

export const site = {
  name: "Box22",
  fullName: "Box22 Pintura e Estética Automotiva",
  url: "https://box22-estetica-automotiva.diegoosilv12.chatgpt.site",
  instagram: "https://www.instagram.com/box22br/",
  instagramHandle: "@box22br",
  /** Add the original logo to public/ and set its path here. No reconstructed logo is used. */
  logo: null as string | null,
  /** Confirm with the company before filling in local SEO and address fields. */
  address: null as string | null,
  city: null as string | null,
  state: null as string | null,
  regionServed: null as string | null,
  openingHours: null as string | null,
  hero: {
    image: "/images/hero.webp",
    mobileImage: "/images/hero-mobile.webp",
    alt: "Ferrari vermelha com reflexos na pintura, em frente a uma garagem. Imagem ilustrativa.",
    imageIsIllustrative: true,
  },
  contacts: [
    { phone: "5565999333110", display: "(65) 99933-3110" },
    { phone: "5565993565910", display: "(65) 99356-5910" },
  ],
  defaultMessage:
    "Olá! Gostaria de solicitar um orçamento para meu veículo. Posso enviar algumas fotos?",
};

export const services: Service[] = [
  {
    id: "pintura",
    title: "Pintura automotiva",
    description:
      "Cuidado com a cor, atenção ao acabamento. Converse com a Box22 sobre a pintura do seu veículo e receba um orçamento para o que você precisa.",
    image: "/images/pintura.webp",
    alt: "Porsche preto visto de trás, com reflexos na carroceria. Imagem ilustrativa de pintura automotiva.",
    imageIsIllustrative: true,
  },
  {
    id: "estetica",
    title: "Estética automotiva",
    description:
      "A atenção que o seu carro merece, em cada detalhe. Conte para a nossa equipe o que você deseja e conheça os cuidados disponíveis para o seu veículo.",
    image: "/images/estetica.webp",
    alt: "Profissional cuidando da parte frontal de um veículo preto. Imagem ilustrativa de estética automotiva.",
    imageIsIllustrative: true,
  },
];

// Add confirmed services above. Add authorized original photos and genuine reviews below.
// Empty collections are intentional: stock photos are never published as Box22 work.
export const works: Work[] = [];
export const testimonials: Testimonial[] = [];

export function whatsappUrl(
  phone = site.contacts[0].phone,
  message = site.defaultMessage,
) {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}
