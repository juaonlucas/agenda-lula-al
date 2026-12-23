# Guia de estilo: artes do PT Alagoas/Maceió

Aprendizados aprovados em dezembro de 2026. É ponto de partida, não regra fixa: outros estilos são bem-vindos e o pedido do momento vale mais.

**Exemplos aprovados:** `2026-12-presentes/slide-1.png` (capa), `slide-2` a `slide-7` (miolo) e `2026-12-video-ano-novo/card.png` (card único).

## Título
- Caixa alta, branco, inclinado (`rotate(-4) skewX(-9)`), com bloco 3D colorido atrás, uma cor por linha, e contorno grafite finíssimo.
- Uma linha em Big Shoulders Display Black, mais fina. A palavra de destaque em Anybody Black condensada, maior e mais gorda.
- Letras e linhas bem próximas. Nunca esticar a fonte. Texto corrido em Sora.

## Composição
- 1080x1350, cartaz centralizado, um elemento principal bem grande, margens iguais (cerca de 62 px).
- Não poluir. Na dúvida, tirar um elemento.
- Logo de tamanho moderado, geralmente centralizada embaixo.
- Carrossel: um objeto por slide, fita dourada ligando os slides e setinha fina no canto inferior direito.

## Imagens
- Miolo de carrossel: ilustração 2D granulada, formas simples, sem contorno, sombra pontilhada embaixo à direita.
- Capa e card único: elemento fotorrealista, em perspectiva, com volume, como se flutuasse. Pedir sempre 4K, nitidez máxima, riqueza de detalhes, sombra e luz.
- Fotos de pessoas reais: só compor e iluminar, sem alterar rosto, corpo ou ações.

## Fundo, luz e apoio
- Cor forte com granulado, clarão quente atrás do elemento, sombra atrás dos objetos, degradê liso (sem granulado) na base.
- Estrelas de glitter com rastro dourado, galho de pinheiro nítido no Natal, brilhos em cruz com poeira dourada em um canto.

## Utilitários (data, hora, local, traje)
- Blocos tipográficos sobrepostos, sem ícones: data grande em estilo adesivo com contorno grosso, tarjas inclinadas encaixadas, caixa branca arredondada com tarja saindo da borda.

## Já rejeitados
Mãos erguidas, câmera antiga, claquete chapada e envelhecida, bola de Natal, presentes no canto, bolinhas de luz, ícones em cartões iguais, capa com muitos objetos.

## Como gerar
`gerar.js` de cada pasta desenha em SVG e exporta PNG com Playwright (`node gerar.js`, de dentro da pasta). O card único reaproveita as funções de `2026-12-presentes/gerar.js`: `bloco3d` (título), `SB` (sombra e luz), `fita`, `BR` (clarão). As funções `tarja` e `adesivo` (utilitários) ficam em `2026-12-video-ano-novo/gerar.js`. As fontes estão em `2026-12-presentes/fontes`.
