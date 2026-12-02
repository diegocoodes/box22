export type ServiceId = "ppf" | "pelicula" | "vitrificacao" | "pintura";
export type Service = {
  id: ServiceId;
  title: string;
  description: string;
  image: string;
  video?: string;
  alt: string;
  imageIsIllustrative: boolean;
};
export type Work = {
  id: string;
  title: string;
  category: ServiceId | "estetica";
  image: string;
  alt: string;
  /** Publish only company-approved photos of actual Box22 work. */
  approved: boolean;
  source?: string;
  credit?: string;
};
export type Testimonial = {
  name: string;
  quote: string;
  source?: string;
  approved: boolean;
};

const vercelDomain = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || (vercelDomain
  ? `https://${vercelDomain}`
  : "https://box22-estetica-automotiva.diegoosilv12.chatgpt.site");

export const site = {
  name: "Box22",
  fullName: "Box22 Pintura e Estética Automotiva",
  url: siteUrl.replace(/\/+$/, ""),
  instagram: "https://www.instagram.com/box22br/",
  instagramHandle: "@box22br",
  logo: "/images/box22-logo.jpg",
  address: "Av. Rio Pirain, 335, Grande Terceiro",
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
    video: "/videos/box22-hero-0-5.mp4" as string | null,
    videoSource: "https://www.youtube.com/watch?v=Vjd4NJaoxIs",
    videoStart: 0,
    videoEnd: 5,
    image: "/images/box22-mclaren.webp",
    mobileImage: "/images/box22-mclaren.webp",
    alt: "McLaren amarelo com as portas abertas no estúdio da Box22. Foto pública do perfil da empresa no Google Maps.",
    imageIsIllustrative: false,
  },
  studio: {
    video: "/images/sobrebox.mp4",
    poster: "/images/box22-video-sobrebox.webp",
  },
  contacts: [
    {
      phone: "5565999333110",
      display: "(65) 99933 3110",
      label: "Contato principal",
    },
    {
      phone: "5565993565910",
      display: "(65) 99356 5910",
      label: "Outro contato",
    },
  ],
  defaultMessage:
    "Olá! Gostaria de solicitar um orçamento para meu veículo. Posso enviar algumas fotos?",
};

export const services: Service[] = [
  {
    id: "ppf",
    title: "PPF",
    description:
      "Película de proteção para preservar a pintura e os detalhes do seu carro. A equipe avalia as áreas de aplicação e orienta o cuidado ideal para o seu veículo.",
    image: "/images/box22-video-ppf.webp",
    video: "/images/ppf.mp4",
    alt: "Apresentação do serviço de PPF ao lado de um veículo na Box22.",
    imageIsIllustrative: false,
  },
  {
    id: "pelicula",
    title: "PELÍCULA",
    description:
      "Cuidado e conforto também passam pelos vidros. Conheça as opções de película com a equipe da Box22 e encontre a aplicação que combina com o seu veículo.",
    image: "/images/box22-video-pelicula1.webp",
    video: "/images/pelicula1.mp4",
    alt: "Apresentação das películas automotivas em um veículo no estúdio da Box22.",
    imageIsIllustrative: false,
  },
  {
    id: "vitrificacao",
    title: "VITRIFICAÇÃO",
    description:
      "Proteção e brilho para valorizar o acabamento do seu carro. Da preparação da superfície à aplicação, cada etapa começa com uma avaliação cuidadosa da pintura.",
    image: "/images/box22-video-vitrificacao.webp",
    video: "/images/vitrificação.mp4",
    alt: "Apresentação do cuidado com um veículo preto no estúdio da Box22.",
    imageIsIllustrative: false,
  },
  {
    id: "pintura",
    title: "PINTURA",
    description:
      "Riscos, marcas e reparos na pintura merecem uma avaliação de perto. Envie fotos do seu carro e converse com a nossa equipe sobre o acabamento que ele precisa.",
    image: "/images/box22-pintura-rodas.webp",
    alt: "Profissional da Box22 aplicando pintura em uma roda de liga leve na cabine.",
    imageIsIllustrative: false,
  },
];

// Photos supplied by the user; optimized copies preserve the original framing.
export const works: Work[] = [
  {
    id: "lavagem-detalhada",
    title: "Lavagem detalhada",
    category: "estetica",
    image: "/images/box22-lavagem-detalhada.webp",
    alt: "Mercedes-Benz Classe G coberto de espuma durante a lavagem na Box22.",
    approved: true,
  },
  {
    id: "bmw-box22",
    title: "Cada carro, um cuidado",
    category: "estetica",
    image: "/images/box22-bmw.webp",
    alt: "BMW preto na área de atendimento da Box22, com a oficina ao fundo.",
    approved: true,
  },
  {
    id: "equipe-box22",
    title: "Atenção em cada detalhe",
    category: "estetica",
    image: "/images/box22-equipe.webp",
    alt: "Dois profissionais da Box22 trabalhando juntos no teto de um veículo prata.",
    approved: true,
  },
  {
    id: "cadillac-box22",
    title: "Dentro do estúdio",
    category: "estetica",
    image: "/images/box22-cadillac.webp",
    alt: "Cadillac preto com o capô aberto no estúdio iluminado da Box22.",
    approved: true,
  },
  {
    id: "lavagem-picape",
    title: "Cuidado de ponta a ponta",
    category: "estetica",
    image: "/images/box22-lavagem-picape.webp",
    alt: "Picape preta na área de lavagem da Box22 durante a limpeza com água.",
    approved: true,
  },
  {
    id: "estacionamento-box22",
    title: "O dia a dia na Box22",
    category: "estetica",
    image: "/images/box22-estacionamento.webp",
    alt: "Veículos de diferentes cores estacionados no espaço da Box22, vistos entre as carrocerias.",
    approved: true,
  },
];
// Reviews supplied by the user from the Box22 Google Maps profile.
// Preserve the submitted wording. Individual star ratings were not supplied.
export const testimonials: Testimonial[] = [
  {
    name: "Josemar Silva",
    quote: "Excelente profissionais , com serviços de qualidade",
    source: site.maps,
    approved: true,
  },
  {
    name: "Vilma Leite",
    quote: "Atendimento e serviços de perfeição 👏",
    source: site.maps,
    approved: true,
  },
  {
    name: "Heber Botelho",
    quote:
      "Local com atendimento de primeira. Estrutura muito boa, limpa e organizada. Profissionais devidamente uniformizados e atenciosos. Definitivamente são profissionais.",
    source: site.maps,
    approved: true,
  },
  {
    name: "Raquel KF",
    quote: "Equipe super profissional, vale a pena! Dedicação em cada serviço!",
    source: site.maps,
    approved: true,
  },
];

export function whatsappUrl(
  phone = site.contacts[0].phone,
  message = site.defaultMessage,
) {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}
