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
  source?: string;
  credit?: string;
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
    image: "/images/box22-mclaren.webp",
    mobileImage: "/images/box22-mclaren.webp",
    alt: "McLaren amarelo com as portas abertas no estúdio da Box22. Foto pública do perfil da empresa no Google Maps.",
    imageIsIllustrative: false,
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
    id: "pintura",
    title: "Pintura automotiva",
    description:
      "Riscos, marcas e reparos na pintura merecem uma avaliação de perto. Envie fotos do seu carro e converse com a nossa equipe sobre o acabamento que ele precisa.",
    image: "/images/box22-mclaren.webp",
    alt: "McLaren amarelo fotografado dentro da Box22.",
    imageIsIllustrative: false,
  },
  {
    id: "estetica",
    title: "Estética automotiva",
    description:
      "O cuidado continua onde nem sempre se olha. No interior, na carroceria e nos acabamentos, a atenção é a mesma. Fale com a equipe para encontrar o cuidado certo para o seu carro.",
    image: "/images/box22-estudio.webp",
    alt: "Limpeza com pincel no painel de um Mercedes na Box22. Foto de Rogério Florentino para o Olhar Direto.",
    imageIsIllustrative: false,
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
    source: site.maps,
    credit: "Google Maps",
  },
  {
    id: "estudio-box22",
    title: "Dentro do estúdio",
    category: "pintura",
    image: "/images/box22-cuidado.webp",
    alt: "Veículos esportivos no estúdio da Box22. Foto de Rogério Florentino para o Olhar Direto.",
    approved: true,
    source:
      "https://www.olhardireto.com.br/conceito/noticias/estetica-automotiva-inova-com-pelicula-auto-regenerativa-para-proteger-lataria",
    credit: "Rogério Florentino, Olhar Direto",
  },
  {
    id: "interior-box22",
    title: "Cuidado por dentro",
    category: "estetica",
    image: "/images/box22-estudio.webp",
    alt: "Limpeza detalhada do painel de um Mercedes na Box22. Foto de Rogério Florentino para o Olhar Direto.",
    approved: true,
    source:
      "https://www.olhardireto.com.br/conceito/noticias/lava-jato-premium-oferece-estacionamento-para-barcos-vitrificacao-e-mais-em-cuiaba",
    credit: "Rogério Florentino, Olhar Direto",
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
