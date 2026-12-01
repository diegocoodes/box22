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
  address: "Av. Rio Pirain, 335 — Grande Terceiro",
  city: "Cuiabá",
  state: "MT",
  regionServed: "Cuiabá, Mato Grosso",
  openingHours: null as string | null,
  maps: "https://www.google.com/maps?cid=10612548424117371164&hl=pt-BR",
  google: {
    rating: 4.9,
    checkedAt: "2026-12-01",
    photoSource:
      "https://www.google.com/maps?cid=10612548424117371164&hl=pt-BR",
    photoDate: "setembro de 2021",
  },
  hero: {
    image: "/images/box22-mclaren.webp",
    mobileImage: "/images/box22-mclaren.webp",
    alt: "McLaren amarelo com as portas abertas no estúdio da Box22. Foto pública do perfil da empresa no Google Maps.",
    imageIsIllustrative: false,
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

// Public Maps photography requested by the user. Keep provenance in site.google.
// Illustrative service images are never presented as photographs of Box22 work.
export const works: Work[] = [
  {
    id: "mclaren-box22",
    title: "McLaren no estúdio Box22",
    category: "estetica",
    image: "/images/box22-mclaren.webp",
    alt: "McLaren amarelo no estúdio Box22, com as portas abertas e a marca da empresa na parede. Foto do Google Maps de setembro de 2021.",
    approved: true,
  },
];
export const testimonials: Testimonial[] = [];

export function whatsappUrl(
  phone = site.contacts[0].phone,
  message = site.defaultMessage,
) {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}
