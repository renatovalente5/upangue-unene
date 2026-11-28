# Upangue Unene — site

Site da **Upangue Unene** (@upangue_unene_pladur_): remodelações e acabamentos em Lisboa e na Margem Sul — pladur,
tetos com luz, barramento e pintura, humidade, piso flutuante, molduras, casas de banho e telhados — com equipas em
Portugal e em Angola. Os orçamentos pedem-se pelo WhatsApp: o formulário escreve a mensagem e abre a conversa.

- Pré-visualização: https://renatovalente5.github.io/upangue-unene/ (noindex). Três sites para a marca escolher, cada
  um com o seu cabeçalho, rodapé, início, serviços, obras, empresa e contactos (o conteúdo e os textos legais são os
  mesmos):
  - A «Prumo» na raiz — clara e calma, Familjen Grotesk, cartões brancos de cantos generosos;
  - B «Betão» em `/propostas/b/` — escura e forte como as capas deles, Anek Latin estreita, três vídeos na capa;
  - C «Planta» em `/propostas/c/` — técnica, papel com quadrícula, IBM Plex, cotas laranja e o registo das obras.
    A 28 nov 2026 só a A e a B foram à marca: a C continua construída, mas saiu da barrinha das propostas
    (`scripts/construir.sh`, a variável P).
- Conteúdo: `content/marca.json` (textos, contactos e a firma, com as fontes), `content/servicos.json` e
  `content/obras.json` (as obras do Instagram, com a publicação de onde vêm). O que a marca ainda não disse aparece
  «[por confirmar]» (só o email).
- Imagens: `media/` (recortes das publicações e dos destaques, sem os textos por cima) → `scripts/imagens.py` →
  `assets/img/`; os vídeos curtos em `assets/video/`.
- Marca: `assets/marca/` — o logótipo deles (o último fotograma do reel dos telhados, onde aparece inteiro), com o
  fundo tirado e as duas tintas lisas, sem redesenhar; com e sem «Construção e Remodelação».

```sh
/usr/bin/python3 scripts/imagens.py   # versões web das fotografias e os cartões de partilha (só quando media/ muda)
sh scripts/construir.sh                # gera _site/ com as três propostas (local: node scripts/servir.mjs → http://127.0.0.1:8997)
node scripts/testar.mjs                # ligações, âncoras, imagens, partilhas, noindex, contactos, rodapé e frases que a lei proíbe
```
