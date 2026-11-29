# Fotos com fundo branco — Mercado Livre

32 pastas, uma por anúncio, na ordem do catálogo. Dentro de cada uma, a peça
recortada sobre fundo branco: **1600 × 1600, JPEG**.

Fundo branco é o que o Mercado Livre pede na foto principal, e é o que faz o
anúncio aparecer bem na busca, onde a sua foto fica lado a lado com as dos
concorrentes.

## O que foi tirado

A peça está sozinha. Saíram da foto:

- o fundo do catálogo (madeira, vela, planta)
- o título e a referência
- a régua de medida e o balão "N cm"
- a tarja de peso
- o selo do Ateliê
- as miniaturas de acabamento ("Mármore", "Dourado e mármore", "Lateral")

Isso é de propósito: o ML **não permite logo, marca d'água, moldura nem texto
promocional na foto de capa**. Anúncio com isso vai para revisão ou é pausado.

## Como usar

Estas são fotos de **capa**. Para as fotos seguintes do mesmo anúncio, onde a
marca é permitida e o peso ajuda o comprador, use a página inteira do
catálogo: está em `fotos-mercado-livre/`, arquivo `02-*-ficha.jpg`.

Ordem sugerida em cada anúncio:

1. `01-*.jpg` desta pasta — a peça no branco
2. `02-*-ficha.jpg` da pasta `fotos-mercado-livre/` — a página com peso e medida

## Antes de anunciar

Três coisas que o catálogo não responde e que geram reclamação:

1. **O terço acompanha os porta-terços?** São três anúncios (02, 04 e 12) e em
   todos a peça aparece fotografada com um terço. Se não acompanha, o texto
   precisa dizer — receber menos do que a foto mostra dá ao comprador direito
   a devolução paga pelo vendedor.
2. **O LED.** O catálogo diz "LED incluso" na Luminária de Anjo (14).
   Confirmar se vale também para as Luminárias de Jesus (19) e de Nossa
   Senhora (20).
3. **Peso de três peças.** Jesus Abençoa (18), Chaveiro (24) e Sagrada Família
   (28) não têm peso no catálogo. O ML calcula frete pelo peso declarado — sem
   ele, o frete sai errado e o prejuízo é do vendedor.

## Como foram feitas

O recorte é automático (modelo isnet-general-use), com três cuidados que valem
registrar caso seja preciso refazer:

- **A régua é apagada antes do recorte.** Em algumas artes o balão "N cm"
  encosta na peça; se não for apagado antes, o recorte junta os dois num
  objeto só e não há como separar depois.
- **A régua é coberta com o fundo que está ao lado**, não com uma cor chapada.
  O fundo do catálogo tem degradê, e uma faixa de cor única virava um
  retângulo visível que entrava na foto.
- **O Crucifixo de Mesa (13) é recortado por uma janela fixa.** É a página
  mais poluída do catálogo — peça, três miniaturas e uma tarja, próximas
  demais para separar automaticamente.

O gerador é `gera-branco.py`, guardado junto com esta pasta.
