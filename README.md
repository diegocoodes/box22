# Box22 — Pintura e Estética Automotiva

Site institucional em português do Brasil, com Next.js App Router, React, TypeScript e Tailwind CSS. Layout em preto e verde neon, tipografia condensada, recortes gráficos inspirados nas referências e contato por WhatsApp. Exportação estática, sem backend, banco de dados ou coleta de dados em servidor próprio.

## Desenvolvimento

Requer Node.js 20.9 ou superior e npm.

```bash
npm ci
npm run dev
```

Abra `http://127.0.0.1:3000`.

```bash
npm run build       # gera os arquivos estáticos em out/
npm run typecheck   # verifica os tipos
npx playwright install chromium
npm run test:e2e    # navegação, contatos, orçamento, responsividade e axe
```

O diretório `out/` pode ser publicado em uma hospedagem de arquivos estáticos. O comando `next start` não é utilizado neste modo. `.openai/hosting.json` configura a publicação privada no Sites. Para outro domínio, atualize `site.url` em `src/content/site.ts` antes de gerar o build.

## Conteúdo e manutenção

As informações editáveis ficam em **`src/content/site.ts`**:

- `site.contacts`: números com código do país e DDD, além do texto de exibição.
- `site.defaultMessage`: mensagem inicial dos links diretos.
- `site.instagram`: perfil oficial informado no briefing.
- `site.logo`: caminho do arquivo original, por exemplo `/images/box22-logo.svg`. A versão atual utiliza o nome da empresa em texto como identificação provisória; não contém uma reprodução do logotipo original.
- `site.hero`: foto do McLaren no estúdio, obtida do perfil público da Box22 no Google Maps a pedido do usuário. O arquivo WebP é local e a origem é informada no site.
- `services`: somente os serviços confirmados, com imagem, descrição e texto alternativo. Ao incluir fotos reais aprovadas, altere `imageIsIllustrative` para `false` e revise os textos alternativos.
- `works`: fotos reais autorizadas. Somente itens com `approved: true` aparecem. A galeria habilita filtros quando há trabalhos em mais de uma categoria e permite ampliar as fotos com teclado e fechamento por Escape.
- `testimonials`: avaliações reais autorizadas. A seção aparece somente quando há avaliações aprovadas; não são usados clientes, notas ou depoimentos fictícios.
- `site.address`, `city`, `state`, `regionServed`: localização conferida no perfil do Google Maps em 01/12/2026. `openingHours` continua vazio: não foi inferida a semana completa a partir do horário exibido para um único dia.
- `site.maps` e `site.google`: link da empresa, nota pública 4,9/5, data da consulta e origem/data da fotografia. A nota é estática e precisa de nova consulta para atualização; não existe integração automática com a API do Google.

Os arquivos de imagem ficam em `public/images/`. Prefira WebP ou AVIF, com dimensões adequadas. O banner social é `public/images/social.webp`; substitua-o junto com as imagens de apoio quando houver material oficial.

Exemplo de trabalho, **para preencher com um caso real e uma imagem autorizada**:

```ts
{
  id: "identificador-do-trabalho",
  title: "Título confirmado pela empresa",
  category: "pintura", // ou "estetica"
  image: "/images/foto-real.webp",
  alt: "Descrição fiel do veículo e do serviço fotografado",
  approved: true,
}
```

O formulário reúne nome opcional, veículo, serviço e detalhes opcionais em uma mensagem. O cliente escolhe um dos dois números e continua no WhatsApp, onde precisa enviar a mensagem. Fotos são enviadas pelo próprio WhatsApp. O site não realiza envio automático nem armazena os campos.

## Identidade e informações pendentes

O Instagram exigiu login durante a consulta inicial; o logotipo original permanece pendente. As duas fotografias dos serviços continuam identificadas como **ilustrativas**. O destaque principal e a galeria usam a foto real do estúdio acessível no Google Maps.

O Google Maps disponibilizou uma foto do estúdio, datada de setembro de 2021, e a nota 4,9. A visualização limitada não disponibilizou textos, autores ou quantidade de avaliações. A seção de confiança apresenta a nota consultada e o link para ler as avaliações no Maps. `testimonials` permanece vazio até que seja possível verificar os depoimentos reais. Nenhum depoimento foi criado.

As credenciais **Certificado GYEON®** e **Aplicador autorizado 3M** foram fornecidas no briefing. Nenhuma durabilidade, especificação de produto, garantia, preço ou serviço adicional foi incluído. Os nomes GYEON e 3M são apresentados em texto, sem arquivos de marcas reconstruídos.

## SEO e acessibilidade

Título, descrição, canonical, Open Graph, Twitter Card, sitemap, robots, idioma pt-BR e dados estruturados estão configurados. Com endereço e município conferidos no Maps, os dados estruturados usam `AutomotiveBusiness` e incluem o endereço. `regionServed` alimenta a área atendida. O título e a descrição podem ser ajustados em `src/app/layout.tsx` com a região confirmada.

O site inclui navegação por teclado, link para pular ao conteúdo, foco visível, labels no formulário, menus com estado acessível, textos alternativos, suporte à redução de movimento e contraste verificado com axe. Os testes automáticos não substituem uma auditoria manual completa.

## Fotografias e fontes

Foto real do McLaren: [perfil da Box22 no Google Maps](https://www.google.com/maps?cid=10612548424117371164&hl=pt-BR), consultado em 01/12/2026; foto exibida no perfil como setembro de 2021. Arquivo local: `public/images/box22-mclaren.webp`.

Fotografias de apoio do [Unsplash](https://unsplash.com/license):

- [Ferrari vermelha — imagem principal e compartilhamento](https://images.unsplash.com/photo-1614200187524-dc4b892acf16).
- [Porsche preto — pintura](https://images.unsplash.com/photo-1503376780353-7e6692767b70).
- [Cuidados com veículo — estética](https://images.unsplash.com/photo-1607860108855-64acf2078ed9).
- [Esportivo vermelho — sobre](https://images.unsplash.com/photo-1507136566006-cfc505b114fc).

`node scripts/download-assets.mjs` baixa novamente as versões WebP dessas imagens. Esse script é opcional; o site utiliza arquivos locais e não depende do Unsplash em tempo de execução.

Fontes Barlow Condensed e Manrope distribuídas pelo Fontsource, hospedadas junto ao site. Ícones Lucide e ícone vetorial de contato.
