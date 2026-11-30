# Logo do Ateliê — fundo branco

Três tamanhos do mesmo arquivo, em PNG com **fundo branco puro** (255,255,255):

| Arquivo | Tamanho | Para quê |
|---|---|---|
| `logo-fundo-branco-1254.png` | 1254 × 1254 | impressão, etiqueta, embalagem |
| `logo-fundo-branco-1000.png` | 1000 × 1000 | perfil de loja, redes sociais |
| `logo-fundo-branco-500.png` | 500 × 500 | assinatura de e-mail, uso em tela |

1254 px é o limite do original. Ampliar além disso não acrescenta detalhe,
só peso e borda borrada.

## De onde veio

Do `Logo.jpeg` na raiz do projeto, que é a maior versão que existe. As outras
são menores: `public/marca/logo.webp` (900), `public/apple-icon.png` (180) e
`logo.png` (166).

O original tem fundo bege com textura de papel, e ainda varia de luz entre os
cantos (de ~235 a ~243). Trocar por branco não foi só "clarear o que é
claro": o desenho tem degradê dourado e partes claras próprias, que sumiriam
junto. O que decide é a saturação e a escuridão de cada ponto — o fundo vira
branco, o traço fica, e a faixa entre os dois é misturada para a borda não
serrilhar.

O gerador é `logo-branco.py`, nesta pasta.

## Se precisar de fundo transparente

Estes arquivos têm fundo **branco**, como pedido. Se algum dia precisar da
logo sobre uma cor ou foto, o que serve é fundo transparente — avise, que o
mesmo script gera.
