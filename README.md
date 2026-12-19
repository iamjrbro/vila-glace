# Vila Glacê

[**Jogar no navegador**](https://iamjrbro.github.io/vila-glace/)

Uma vila de doces com três minijogos originais para celular e computador. Escolha uma loja na praça, jogue no seu ritmo e tente colecionar as nove estrelas.

## Passeio pela vila

| Loja | Como jogar | Desafio |
| --- | --- | --- |
| 🧁 Doce Esteira | Escolha forma, massa, cobertura e enfeite. Use **Desfazer** antes de entregar. | Prepare oito bolos. Nos últimos três, siga apenas a imagem. |
| 🌻 Jardim dos Pares | Vire duas cartas por vez e memorize as posições. | Complete canteiros de 3, 6 e 8 pares com poucos erros. |
| 🎵 Coreto Musical | Repita as notas na ordem em que as teclas acendem. Use toque, mouse ou teclas de 1 a 4. | Vença oito rodadas com três vidas e duas repetições extras. |

**Vila** volta à praça e encerra a partida em andamento. **Reiniciar** começa a loja atual do zero. Os recordes de partidas concluídas ficam no navegador deste aparelho, sem conta ou sincronização. Limpar os dados do site apaga o placar.

A trilha começa após a primeira interação e pausa no coreto para você escutar as notas. O controle de efeitos também silencia as notas. As luzes permitem jogar sem áudio.

## Pontuação

- Na confeitaria, um pedido perfeito vale 100 pontos. Se houver erro, cada etapa correta vale 15. O máximo é 800.
- No jardim, você começa com 100 pontos e perde 2 por par incorreto, até o mínimo de 10.
- No coreto, cada rodada concluída vale um oitavo da pontuação total.

O placar mostra o melhor percentual arredondado de cada loja. Qualquer pontuação positiva rende uma estrela. A segunda chega com 65% e a terceira com 90%.

## Executar localmente

Baixe e extraia o repositório. Mantenha os três arquivos juntos e abra [index.html](index.html) em um navegador moderno. Não há dependências externas nem etapa de compilação.

- [index.html](index.html) contém a confeitaria, os desenhos SVG e o áudio gerado com Web Audio.
- [vila.js](vila.js) controla a praça, os recordes, o jardim e o coreto.
- [vila.css](vila.css) define a aparência da vila e os ajustes para telas pequenas.

Para testar via HTTP, execute `python -m http.server 8000` na pasta e abra [localhost](http://localhost:8000). O GitHub Pages publica a raiz da branch `main`.
