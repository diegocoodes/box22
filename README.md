# Box22

Site institucional da Box22 Pintura e Estética Automotiva, em Cuiabá. Desenvolvido com Next.js App Router, React e TypeScript, com exportação estática e orçamento por WhatsApp.

## Identidade visual

A página usa a logo circular original da empresa e sua paleta de vermelho, preto e branco. As seções claras usam a versão branca do fundo de metal líquido de “O que fazemos”, com reflexos em prata e grafite. Os títulos em Inter 900 preto preservam a textura de tinta dispersa da referência de pôster, com pequenas legendas vermelhas. A abertura, os serviços e o contato usam a versão escura do mesmo fundo. A seção de avaliações usa uma variante vermelha e preta, título branco e cartões claros com bordas animadas. A galeria usa fotografias verticais em um carrossel com lente de vidro e reflexos vermelhos, ocupando toda a largura da página, sem moldura ou numeração. Vídeos de serviços e formulário recebem bordas animadas. Não há fotografias genéricas em uso na página.

A logo foi obtida do perfil público [@box22br](https://www.instagram.com/box22br/) e corresponde à imagem enviada pelo usuário. O arquivo original é `public/images/box22-logo.jpg`. Não foi redesenhado.

A hero usa a paleta do logotipo: fundo preto, “BOX22” em Inter 900 com acabamento cromado e “Estética automotiva” em Mr Dafoe vermelho, com contorno escuro e um traço prolongado. A nova referência orienta as letras largas e a assinatura sobreposta. A inclinação sutil em perspectiva, as camadas de relevo e o reflexo animado criam o efeito de letras 3D brilhantes. A redução de movimento interrompe essas animações. As fontes são hospedadas localmente.

Um trecho de 0 a 5 segundos de [Ferrari F40 Midnight Run, de Remnant Media](https://www.youtube.com/watch?v=Vjd4NJaoxIs), indicado pelo usuário, fica como fundo ilustrativo atrás das letras. O MP4 H.264 local tem resolução Full HD de 1920 × 1080, obtida da fonte nessa resolução, sem áudio, e aproximadamente 2,88 MB. Não há controles nem sobreposições do YouTube. A foto real do McLaren fica como imagem de apoio durante o carregamento ou se a reprodução não estiver disponível.

A seção “A nossa oficina” reúne o vídeo vertical e o texto institucional, com o título “Paixão por carros. Cuidado em cada detalhe.”. O cartaz “Cuidar do seu carro é o nosso ofício.” e as palavras decorativas ao fundo foram removidos a pedido do usuário. O texto institucional usa Manrope com peso médio, destaques em negrito e uma linha vermelha lateral. GYEON e 3M ficam abaixo de “Conheça nossos serviços”, na mesma coluna. O vídeo mantém a proporção 9:16, com borda vermelha animada, sem barra de controles. Reproduz sem som e em loop quando aparece na tela e pausa ao sair; clique, Enter ou Espaço alternam a reprodução. Com redução de movimento, a borda fica estática e o vídeo aguarda uma ação do visitante.

O acabamento de impressão dos títulos usa `ink-type.tsx`, com filtros SVG estáticos de granulação e uma cópia decorativa fora da leitura assistiva. O texto principal permanece legível e selecionável. O efeito é aplicado aos títulos existentes da oficina e galeria em preto, e das avaliações em branco. O formulário mantém superfície branca para facilitar a leitura dos campos. Os textos e controles removidos anteriormente continuam ausentes.

## Desenvolvimento

Requer Node.js 24.x e npm, a mesma versão principal configurada para a Vercel.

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

## Publicar na Vercel

Importe o repositório [diegocoodes/box22](https://github.com/diegocoodes/box22) em [vercel.com/new](https://vercel.com/new), usando a branch `main` e a raiz do repositório como Root Directory. O arquivo `vercel.json` já define:

| Configuração | Valor |
| --- | --- |
| Framework Preset | Next.js |
| Node.js | 24.x, definido em `package.json` |
| Install Command | `npm ci` |
| Build Command | `npm run build` |
| Output Directory | Padrão do Next.js; não habilitar override |

O projeto usa `output: "export"` e imagens locais sem otimização no servidor. A integração Next.js da Vercel detecta a exportação e publica o conteúdo de `out/` automaticamente; não sobrescreva o Output Directory para evitar erros de manifest. Não precisa de banco de dados, funções, chaves de API ou variáveis obrigatórias para publicar. Imagens, fontes e vídeos estão no repositório. `node_modules/`, `.next/`, `out/`, `.vercel/` e arquivos `.env` locais ficam fora do Git.

O domínio usado em canonical, Open Graph, sitemap, robots e dados estruturados é escolhido durante o build: `NEXT_PUBLIC_SITE_URL`, quando informado; depois `VERCEL_PROJECT_PRODUCTION_URL`; depois `VERCEL_URL`; e, fora da Vercel, o endereço anterior do Sites. Mantenha a exposição das variáveis de sistema da Vercel habilitada para a detecção automática. Para um domínio próprio, configure opcionalmente `NEXT_PUBLIC_SITE_URL=https://seu-dominio.com.br` e faça um novo deploy. O exemplo está em `.env.example`.

Consulte a documentação oficial de [Next.js na Vercel](https://vercel.com/docs/frameworks/full-stack/nextjs), [configuração por `vercel.json`](https://vercel.com/docs/project-configuration/vercel-json) e [variáveis de sistema](https://vercel.com/docs/environment-variables/system-environment-variables).

## Efeitos visuais

Os componentes enviados pelo usuário foram integrados em `src/components/ui/`, mantendo o alias `@/components/ui` do projeto. Não é necessário executar um scaffold do shadcn: o projeto já usa Tailwind CSS e TypeScript, e os componentes não dependem de outros controles do shadcn.

* `liquid-metal-shader.tsx` e seu CSS Module implementam o fundo WebGL. `MetalBackground` usa `tone="dark"` na abertura, nos serviços e no contato; `tone="light"` na oficina, galeria e rodapé; e `tone="red"` nas avaliações, com reflexos vermelhos e movimento um pouco mais rápido. A variante clara inverte a camada decorativa, com uma paleta neutra e uma sobreposição que preserva o contraste dos textos. A faixa da galeria integra seu branco ao fundo com composição por multiplicação. `metal-background.tsx` carrega o módulo quando a seção se aproxima da tela. O fundo usa resolução limitada e até 30 quadros por segundo; pausa fora da tela e em abas ocultas. Com redução de movimento, desenha uma superfície estática; sem WebGL, mantém um gradiente CSS na cor da variante.
* `liquid-glass-carousel.tsx` preserva a lente e o arraste do componente fornecido, usando Three.js e GSAP. A galeria carrega o módulo perto da seção e percorre as seis fotos continuamente da esquerda para a direita, em toda a largura da página. O arraste horizontal e as setas do teclado permitem navegar manualmente; a rolagem vertical continua livre. O movimento pausa ao passar o mouse, ao focar o carrossel, ao ampliar uma imagem, fora da tela e em abas ocultas. Espaço permite pausar e retomar quando o carrossel está focado. As miniaturas e “Ampliar foto” abrem a imagem original no diálogo. Sem WebGL, após perda de contexto ou com redução de movimento, o carrossel usa uma imagem estática com navegação pelo teclado. Os botões de pausa e avanço, a instrução abaixo das fotos, a numeração e o rodapé com Instagram foram removidos a pedido do usuário.

As bordas usam um gradiente CSS animado, com a paleta vermelha e cromada. A preferência por redução de movimento interrompe essas animações. Os testes em `tests/liquid-effects.spec.ts` verificam navegação, arraste, ampliação, ausência de WebGL e redução de movimento.

`site-motion.tsx` coordena as entradas com GSAP e ScrollTrigger. A abertura monta “BOX22” letra por letra em perspectiva, com frente cromada e camadas de relevo; a assinatura vermelha surge em seguida. Os títulos entram por letras e os textos, credenciais e formulário aparecem ao chegar à tela. A marca e o vídeo da oficina recebem parallax leve, com deslocamentos menores no celular. Uma linha no topo acompanha o progresso da rolagem. Os botões têm glow pulsante, reflexos e destaque ao passar o mouse ou receber foco; a troca de serviços e o menu mobile também têm transições de entrada.

`motion-text.tsx` mantém uma leitura contínua para tecnologias assistivas e permite animar as letras decorativas sem cortar palavras. O foco por teclado revela os blocos imediatamente. A inicialização preserva links diretos para as seções, e os recálculos aguardam o fim da rolagem. Ao desmontar, o componente remove animações, observadores e listeners. A redução de movimento deixa todos os textos visíveis e interrompe as animações; sem JavaScript, o conteúdo e os links diretos de contato continuam disponíveis. `tests/site-motion.spec.ts` cobre esses comportamentos.

## Conteúdo

As informações editáveis estão em `src/content/site.ts`.

* `site.logo`: logotipo original.
* `site.studio`: vídeo da oficina em `public/images/` e sua capa, configurados separadamente do vídeo da hero.
* `site.hero.video`: caminho do vídeo local (`/videos/box22-hero-0-5.mp4`). Roda sem som, em loop e inline, mantém a imagem de apoio em caso de erro e não carrega com a preferência por redução de movimento. A reprodução é interrompida quando a hero sai da tela. A hero atual não carrega o player do YouTube. `site.hero.videoSource` preserva o link de origem do trecho. O componente também suporta URLs do YouTube se a fonte for alterada no futuro.
* `site.hero.videoStart` e `site.hero.videoEnd`: trecho repetido no fundo. Configurado de 0 a 5 segundos, com retorno ao início pela API durante a reprodução e controles do player desativados. A hero exibe apenas a marca, a assinatura e os links de contato e navegação; os textos de apoio foram removidos a pedido do usuário.
* `site.contacts`: telefones, apresentação sem hífens e rótulos usados no formulário.
* `site.address`, `city` e `state`: endereço conferido no perfil público do Google Maps.
* `site.maps` e `site.google`: origem da nota pública, data da consulta e fotografia do Maps. A nota é estática e exige nova consulta para ser atualizada.
* `services`: PPF, Película, Vitrificação e Pintura, apresentados na página e no formulário, com links de WhatsApp específicos por serviço. O campo opcional `video` troca a fotografia por um vídeo vertical. Apenas a aba ativa mantém seu player montado; a reprodução pausa fora da tela e respeita a redução de movimento.
* `works`: seis fotografias enviadas pelo usuário, com descrições e ampliação na galeria. Créditos e fontes são opcionais e só aparecem quando cadastrados.
* `testimonials`: quatro depoimentos reais enviados pelo usuário a partir do perfil da Box22 no Google Maps, de Josemar Silva, Vilma Leite, Heber Botelho e Raquel KF. Os textos foram preservados e os nomes exibidos. Os links abrem o perfil da empresa, pois não foram fornecidos links individuais. Não foram atribuídas notas individuais nem datas que não vieram com os comentários.

A nota pública aparece apenas na seção de avaliações. Os números de telefone e do endereço são mantidos por sua utilidade. `openingHours` continua vazio, pois os horários semanais completos não foram confirmados.

Os feedbacks passam em uma faixa contínua da direita para a esquerda, em toda a largura da página. A faixa não usa máscara nem fade nas laterais, e os relatos aparecem completos, sem truncamento de texto. Uma flutuação leve acompanha o movimento; passar o mouse ou focar os links interrompe o deslocamento para facilitar a leitura. O botão de pausa foi removido a pedido do usuário. A preferência por redução de movimento interrompe o deslocamento, a flutuação e as bordas, permitindo percorrer os relatos horizontalmente. As cópias usadas para fechar o ciclo ficam fora da leitura por tecnologias assistivas.

Os cards usam superfície clara, bordas animadas em vermelho e prata, sombra, aspas vermelhas e identificação do cliente com suas iniciais. A nota geral do Google também recebe uma borda animada. O botão de cada card abre o perfil da Box22 no Google Maps. Os textos originais dos relatos são preservados.

O formulário prepara uma mensagem com os dados informados e abre o contato escolhido no WhatsApp. O visitante precisa enviar a mensagem. O site não armazena campos nem realiza envio automático.

## Fotografias e fontes

As nove novas fotografias foram fornecidas pelo usuário em `public/images/SaveClip*.jpg`. As fotos dos serviços e da galeria têm largura de 1440 px e preservam o enquadramento vertical. A capa foi adaptada para a proporção 9:16 do vídeo. As cópias WebP somam aproximadamente 1,8 MB. A distribuição é:

* Serviços: os vídeos de PPF, Película e Vitrificação usam capas WebP extraídas dos próprios arquivos. Pintura usa `box22-pintura-rodas.webp`.
* Capa do vídeo institucional: `box22-video-sobrebox.webp`, extraída de uma cena do estúdio no vídeo `sobrebox.mp4`.
* Galeria: `box22-lavagem-detalhada.webp`, `box22-bmw.webp`, `box22-equipe.webp`, `box22-cadillac.webp`, `box22-lavagem-picape.webp` e `box22-estacionamento.webp`.

Os quatro vídeos em `public/images/` têm resolução 720 × 1280: `sobrebox.mp4` (35 segundos, seção “A nossa oficina”), `ppf.mp4` (37 segundos), `pelicula1.mp4` (33 segundos) e `vitrificação.mp4` (69 segundos). Eles usam o mesmo comportamento sem controles visíveis, com reprodução sem som em loop, pausa fora da tela e interação por clique ou teclado. As capas estão em `box22-video-*.webp`.

Imagens anteriores encontradas em fontes públicas, mantidas no projeto:

* `box22-mclaren.webp`: McLaren amarelo no estúdio, publicado no [perfil da Box22 no Google Maps](https://www.google.com/maps?cid=10612548424117371164&hl=pt-BR). O Maps identifica a foto como setembro de 2021.
* `box22-cuidado.webp`: veículos dentro do estúdio. Foto de Rogério Florentino para o Olhar Direto, na [reportagem sobre a Box22](https://www.olhardireto.com.br/conceito/noticias/estetica-automotiva-inova-com-pelicula-auto-regenerativa-para-proteger-lataria).
* `box22-estudio.webp`: cuidado com o interior de um Mercedes. Foto de Rogério Florentino para o Olhar Direto, na [reportagem sobre a abertura da Box22](https://www.olhardireto.com.br/conceito/noticias/lava-jato-premium-oferece-estacionamento-para-barcos-vitrificacao-e-mais-em-cuiaba).

As fotos de reportagem foram substituídas na página pelas novas imagens fornecidas pelo usuário; os arquivos anteriores permanecem preservados. As reportagens são históricas; não foram usadas para anunciar preços, duração, garantias ou horários atuais. O relato sobre os irmãos fundadores é baseado na reportagem sobre a abertura da empresa.

As texturas e marcas de tinta são recursos vetoriais locais em `concrete.svg`, `paint-loop.svg` e `paint-stroke.svg`.

Os logotipos das credenciais são vetores locais: `gyeon-logo.svg`, obtido do [site oficial da GYEON](https://gyeon.co/), e `3m-logo.svg`, com o símbolo isolado do [SVG oficial da 3M](https://news.3m.com/images/unicorn/Logo.svg). Os desenhos e suas proporções foram preservados.

Fontes Archivo Black, Inter, Bebas Neue, Mr Dafoe, Permanent Marker e Manrope distribuídas pelo Fontsource e hospedadas com o site. Ícones Lucide e ícone vetorial do WhatsApp.

## Acessibilidade e SEO

A página inclui foco visível, navegação por teclado, menu com Escape, abas de serviços com setas e Home/End, descrições de imagens, galeria ampliável com fechamento por Escape, redução de movimento e campos de formulário identificados.

Metadata, canonical, Open Graph, Twitter Card, sitemap, robots, idioma pt-BR e dados estruturados `AutomotiveBusiness` estão configurados. Logo, endereço, contatos e perfis públicos alimentam os dados estruturados. O compartilhamento usa a fotografia real do McLaren.
