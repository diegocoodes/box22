# Box22

Site institucional da Box22 Pintura e Estética Automotiva, em Cuiabá. Desenvolvido com Next.js App Router, React e TypeScript, com exportação estática e orçamento por WhatsApp.

## Identidade visual

A página usa a logo circular original da empresa e sua paleta de vermelho, preto e branco. A composição segue a nova referência fornecida pelo usuário: fundos claros com textura de concreto, tipografia ampla, escrita de marcador e tinta vermelha. As seções alternam composições e superfícies claras e escuras, com galeria assimétrica e formulário claro. Não há glows, contadores, números decorativos ou fotografias genéricas em uso na página.

A logo foi obtida do perfil público [@box22br](https://www.instagram.com/box22br/) e corresponde à imagem enviada pelo usuário. O arquivo original é `public/images/box22-logo.jpg`. Não foi redesenhado.

## Desenvolvimento

Requer Node.js 20.9 ou superior e npm.

```bash
npm ci
npm run dev
```

Abra `http://127.0.0.1:3000`.

```bash
npm run typecheck
npm run test:e2e
npm run build
```

Os testes Playwright cobrem navegação mobile, troca de serviços por teclado, contatos, orçamento, galeria, responsividade e acessibilidade automatizada. O build gera `out/`, que pode ser servido por uma hospedagem estática. `.openai/hosting.json` mantém a identidade e a configuração do site no Sites.

## Conteúdo

As informações editáveis estão em `src/content/site.ts`.

* `site.logo`: logotipo original.
* `site.contacts`: telefones, apresentação sem hífens e rótulos usados no formulário.
* `site.address`, `city` e `state`: endereço conferido no perfil público do Google Maps.
* `site.maps` e `site.google`: origem da nota pública, data da consulta e fotografia do Maps. A nota é estática e exige nova consulta para ser atualizada.
* `services`: os dois serviços apresentados na página e no formulário.
* `works`: fotografias reais da empresa, com crédito e fonte por imagem.
* `testimonials`: quatro depoimentos reais enviados pelo usuário a partir do perfil da Box22 no Google Maps, de Josemar Silva, Vilma Leite, Heber Botelho e Raquel KF. Os textos foram preservados e os nomes exibidos. Os links abrem o perfil da empresa, pois não foram fornecidos links individuais. Não foram atribuídas notas individuais nem datas que não vieram com os comentários.

A nota pública aparece apenas na seção de avaliações. Os números de telefone e do endereço são mantidos por sua utilidade. `openingHours` continua vazio, pois os horários semanais completos não foram confirmados.

O formulário prepara uma mensagem com os dados informados e abre o contato escolhido no WhatsApp. O visitante precisa enviar a mensagem. O site não armazena campos nem realiza envio automático.

## Fotografias e fontes

Imagens reais encontradas em fontes públicas, utilizadas a pedido do usuário:

* `box22-mclaren.webp`: McLaren amarelo no estúdio, publicado no [perfil da Box22 no Google Maps](https://www.google.com/maps?cid=10612548424117371164&hl=pt-BR). O Maps identifica a foto como setembro de 2021.
* `box22-cuidado.webp`: veículos dentro do estúdio. Foto de Rogério Florentino para o Olhar Direto, na [reportagem sobre a Box22](https://www.olhardireto.com.br/conceito/noticias/estetica-automotiva-inova-com-pelicula-auto-regenerativa-para-proteger-lataria).
* `box22-estudio.webp`: cuidado com o interior de um Mercedes. Foto de Rogério Florentino para o Olhar Direto, na [reportagem sobre a abertura da Box22](https://www.olhardireto.com.br/conceito/noticias/lava-jato-premium-oferece-estacionamento-para-barcos-vitrificacao-e-mais-em-cuiaba).

As marcas d'água das fotos de reportagem foram preservadas. A galeria apresenta créditos e links para as fontes. As reportagens são históricas; não foram usadas para anunciar preços, duração, garantias ou horários atuais. O relato sobre os irmãos fundadores é baseado na reportagem sobre a abertura da empresa.

As texturas e marcas de tinta são recursos vetoriais locais em `concrete.svg`, `paint-loop.svg` e `paint-stroke.svg`.

Fontes Archivo Black, Permanent Marker e Manrope distribuídas pelo Fontsource e hospedadas com o site. Ícones Lucide e ícone vetorial do WhatsApp.

## Acessibilidade e SEO

A página inclui foco visível, navegação por teclado, menu com Escape, abas de serviços com setas e Home/End, descrições de imagens, galeria ampliável com fechamento por Escape, redução de movimento e campos de formulário identificados.

Metadata, canonical, Open Graph, Twitter Card, sitemap, robots, idioma pt-BR e dados estruturados `AutomotiveBusiness` estão configurados. Logo, endereço, contatos e perfis públicos alimentam os dados estruturados. O compartilhamento usa a fotografia real do McLaren.
