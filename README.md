# A Novidade Joalheria

Landing page em React e Vite. O site apresenta as coleções, a história da joalheria, um guia de presentes e os canais oficiais de atendimento e visita em Itabaiana, SE.

## Executar

```sh
npm ci
npm run dev
npm run build
npm run preview
```

O build de produção fica em `dist/`.

## Configuração da loja

- **Contato.** Edite `src/config/company.js`. Com `whatsapp` e `whatsappLink` vazios, os botões usam o telefone publicado. Para ativar o WhatsApp, adicione o número oficial com DDI e DDD ou o link oficial. A consulta por categoria e a ajuda para presentes incluem mensagens apropriadas.
- **Catálogo.** Ao preencher `catalogUrl`, o site passa a mostrar o link para o catálogo completo na seção de coleções e nos detalhes das categorias. O atendimento da loja fica disponível durante a consulta.
- **Fotografias.** Em `src/assets/images/`, adicione fotografias próprias com os nomes `marca`, `presentes`, `aneis`, `aliancas`, `brincos`, `colares`, `correntes`, `pulseiras`, `relogios`, `semijoias` ou `ig-1` a `ig-6`. São aceitos JPG, PNG, WebP e AVIF. Os arquivos `editorial-*.jpg` são imagens ilustrativas geradas com ImageGen. As fotos próprias têm prioridade. A galeria do Instagram só aparece quando existem arquivos `ig-*`.
- **Publicação.** Atualize o domínio em `public/robots.txt` e `public/sitemap.xml`. Preencha `og:url` e `og:image` com URLs absolutas em `index.html`.


## Direção das imagens

As imagens foram criadas com a ferramenta integrada ImageGen. Os arquivos finais estão em `src/assets/images/editorial-*.jpg`.

<details>
<summary>Prompts das imagens de origem</summary>

**Categorias.** Use case: product-mockup. Asset type: a wide, edge-to-edge 4 columns × 2 rows CONTACT SHEET of exactly eight square, separate luxury jewelry photographs of the same warm champagne/cream/espresso palette. Output aspect 2:1 preferably, exactly equal tiles, no margins, gutters, lines, frames, or anything crossing cells. Each subject fully inside center of its own tile, generously framed. Top row LEFT TO RIGHT: chunky round polished gold ring with a single clear gemstone on light cream limestone; a pair of smooth gold wedding bands partially overlapping on warm dark beige satin; matching sculptural gold hoop earrings on matte ivory plaster; thin gold pendant necklace with a single small gemstone on warm beige travertine. Bottom row LEFT TO RIGHT: close-up gold curb chain diagonally on pale rock; sleek gold bangle bracelet on satin; classic analog gold watch on sand-colored textured suede; gold-plated delicate stud earrings with creamy pearls on beige marble. Modern jewelry campaign, clean studio lighting with warm directional daylight and tasteful shadows. Exactly eight distinct square compositions aligned as a 4 × 2 photographic grid divisible in post-processing via slicing. NO text, no logos, no watermark.

**Presentes.** Use case: photorealistic-natural. Asset type: premium jewelry site heritage/present editorial wide photo about a keepsake. A pair of polished gold wedding bands, one thin with tiny inset clear stones and one plain slightly wider, on folded warm cream fabric beside an open dark brown velvet ring box, natural afternoon sunlight across pale travertine, framed diagonally with flowers only as a very soft abstract shadow at edge. Golden hour, refined minimal luxury photography, realistic macro optics, 4:3 landscape. The composition should center beauty of the rings, a little negative space. Warm beige and brown palette. No text, logos or watermark.

</details>
## Abertura da loja

A animação usa GSAP e ScrollTrigger para avançar e voltar nas três tomadas. O interior e a fachada aberta vêm do vídeo mais recente. A passagem pela entrada usa um trecho sem sobreposições do vídeo anterior. Foram recortadas as bordas, as faixas promocionais e as marcas acrescentadas à filmagem. O letreiro físico foi preservado.

O menu fica sobre a abertura e ganha fundo sólido com a rolagem. A instrução “Role para sair da loja” aparece no início. Quando a tomada da fachada termina, entram o título e os botões. A faixa de diferenciais vem logo abaixo do Hero. Os vídeos silenciosos em `public/abertura/` preservam a cadência original de 30 quadros por segundo e têm quadros-chave curtos para avançar e voltar pela rolagem. A abertura usa as versões de maior resolução em todas as telas, com carregamento progressivo das tomadas. A transição para a fachada alinha o letreiro nas duas filmagens e ajusta o enquadramento à proporção da tela. As tomadas usam super-resolução e o interior parte de um recorte de 704 × 402 do original. A resolução codificada não indica resolução nativa da gravação. As fontes são duas gravações montadas em três tomadas, com a travessia composta pela geometria do batente. A página oferece um atalho para o cabeçalho. Com movimento reduzido ou economia de dados, a abertura mantém o título, os botões e a imagem do interior. Os vídeos são carregados apenas no modo animado.
