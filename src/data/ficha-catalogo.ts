/**
 * Fichas do catálogo oficial (PDF de 22/11/2026) e as duas artes
 * padronizadas aprovadas depois, no mesmo formato 2:3.
 * Fotos, medidas, peso e cores. Não há preço no PDF.
 * slug é o slug já usado no site quando a peça existe; nos três modelos
 * novos, é o slug criado para esta loja.
 * Imaculado Coração de Maria e Busto Sagrado Coração de Jesus não têm
 * número de referência no PDF — a ficha só publica foto, altura e peso.
 */
export type FichaCatalogo = {
  referencia: string;
  numero: number | null;
  resumo?: string;
  descricao?: string[];
  nome: string;
  slug: string;
  novo: boolean;
  categoria: "luminarias" | "bustos" | "devocionais";
  alturaCm: number | null;
  dimensoes: string;
  pesoG: number | null;
  pesoTexto: string | null;
  cores: string[];
  observacoes: string;
  recorte?: boolean;
  fotoEstudio?: string;
  imagens: string[];
};

export const FICHAS_CATALOGO: FichaCatalogo[] = [
  {
    "referencia": "Referência 01",
    "numero": 1,
    "nome": "Anjo decorativo",
    "slug": "anjo-decorativo",
    "novo": false,
    "categoria": "bustos",
    "alturaCm": 30,
    "dimensoes": "30 cm (peça grande) e 12 cm (peça pequena)",
    "pesoG": 266,
    "pesoTexto": "266 g (peça de 30 cm) e 26 g (peça de 12 cm)",
    "cores": [],
    "observacoes": "Duas peças no catálogo: grande (30 cm, 266 g) e pequena (12 cm, 26 g).",
    "imagens": [
      "/produtos/catalogo/anjo-decorativo.webp"
    ]
  },
  {
    "referencia": "Referência 02",
    "numero": 2,
    "nome": "Porta-terço Sagrado Coração de Jesus",
    "slug": "porta-terco-sagrado-coracao",
    "novo": false,
    "categoria": "devocionais",
    "alturaCm": 15,
    "dimensoes": "15 cm",
    "pesoG": 76,
    "pesoTexto": "76 g",
    "cores": [
      "Branco",
      "Bege",
      "Mármore",
      "Dourado"
    ],
    "observacoes": "Página 4 é uma segunda ficha desta referência, 'Cores disponíveis'.",
    "imagens": [
      "/produtos/catalogo/porta-terco-sagrado-coracao-de-jesus.webp",
      "/produtos/catalogo/porta-terco-sagrado-coracao-de-jesus-cores.webp"
    ]
  },
  {
    "referencia": "Referência 03",
    "numero": 3,
    "nome": "Nossa Senhora das Graças",
    "slug": "nossa-senhora-gracas",
    "novo": false,
    "categoria": "devocionais",
    "alturaCm": 16,
    "dimensoes": "16 cm",
    "pesoG": 46,
    "pesoTexto": "46 g",
    "cores": [],
    "observacoes": "",
    "imagens": [
      "/produtos/catalogo/nossa-senhora-das-gracas.webp"
    ]
  },
  {
    "referencia": "Referência 04",
    "numero": 4,
    "nome": "Porta-terço Nossa Senhora Aparecida",
    "slug": "porta-terco-aparecida",
    "novo": false,
    "categoria": "devocionais",
    "alturaCm": 17,
    "dimensoes": "17 cm",
    "pesoG": 86,
    "pesoTexto": "86 g",
    "cores": [
      "Branco",
      "Branco seda"
    ],
    "observacoes": "",
    "imagens": [
      "/produtos/catalogo/porta-terco-nossa-senhora-aparecida.webp"
    ]
  },
  {
    "referencia": "Referência 05",
    "numero": 5,
    "nome": "Nossa Senhora da Piedade (Pietá)",
    "slug": "pieta",
    "novo": false,
    "categoria": "bustos",
    "alturaCm": 15,
    "dimensoes": "15 cm",
    "pesoG": 257,
    "pesoTexto": "257 g",
    "cores": [],
    "observacoes": "",
    "imagens": [
      "/produtos/catalogo/nossa-senhora-da-piedade-pieta.webp"
    ]
  },
  {
    "referencia": "Referência 06",
    "numero": 6,
    "nome": "Busto de Jesus com Coroa de Espinhos",
    "slug": "jesus-coroa-espinhos",
    "novo": false,
    "categoria": "bustos",
    "alturaCm": 20,
    "dimensoes": "20 cm",
    "pesoG": 319,
    "pesoTexto": "319 g",
    "cores": [
      "Dourado",
      "Mármore"
    ],
    "observacoes": "",
    "imagens": [
      "/produtos/catalogo/busto-de-jesus-com-coroa-de-espinhos.webp"
    ]
  },
  {
    "referencia": "Referência 07",
    "numero": 7,
    "nome": "Busto da Paixão de Cristo",
    "slug": "busto-paixao-cristo",
    "novo": false,
    "categoria": "bustos",
    "alturaCm": 20,
    "dimensoes": "20 cm",
    "pesoG": 256,
    "pesoTexto": "256 g",
    "cores": [
      "Prateado"
    ],
    "observacoes": "",
    "imagens": [
      "/produtos/catalogo/busto-da-paixao-de-cristo.webp"
    ]
  },
  {
    "referencia": "Referência 08",
    "numero": 8,
    "nome": "Busto de Jesus com Base Ornamentada",
    "slug": "busto-cristo-classico",
    "novo": false,
    "categoria": "bustos",
    "alturaCm": 19,
    "dimensoes": "19 cm",
    "pesoG": 138,
    "pesoTexto": "138 g",
    "cores": [],
    "observacoes": "",
    "imagens": [
      "/produtos/catalogo/busto-de-jesus-com-base-ornamentada.webp"
    ]
  },
  {
    "referencia": "Referência 09",
    "numero": 9,
    "nome": "Nossa Senhora Aparecida",
    "slug": "nossa-senhora-aparecida",
    "novo": false,
    "categoria": "devocionais",
    "alturaCm": 18,
    "dimensoes": "18 cm",
    "pesoG": 70,
    "pesoTexto": "70 g",
    "cores": [],
    "observacoes": "",
    "imagens": [
      "/produtos/catalogo/nossa-senhora-aparecida.webp"
    ]
  },
  {
    "referencia": "Referência 10",
    "numero": 10,
    "nome": "Nossa Senhora Aparecida Geométrica",
    "slug": "aparecida-geometrica",
    "novo": false,
    "categoria": "devocionais",
    "alturaCm": 25,
    "dimensoes": "25 cm",
    "pesoG": 255,
    "pesoTexto": "255 g",
    "cores": [],
    "observacoes": "",
    "imagens": [
      "/produtos/catalogo/nossa-senhora-aparecida-geometrica.webp"
    ]
  },
  {
    "referencia": "Referência 11",
    "numero": 11,
    "nome": "Nossa Senhora de Guadalupe",
    "slug": "nossa-senhora-guadalupe",
    "novo": false,
    "categoria": "devocionais",
    "alturaCm": 25,
    "dimensoes": "25 cm",
    "pesoG": 115,
    "pesoTexto": "115 g",
    "cores": [],
    "observacoes": "",
    "imagens": [
      "/produtos/catalogo/nossa-senhora-de-guadalupe.webp"
    ]
  },
  {
    "referencia": "Referência 12",
    "numero": 12,
    "nome": "Porta-terço Cruz",
    "slug": "porta-terco-cruz",
    "novo": false,
    "categoria": "devocionais",
    "alturaCm": 15,
    "dimensoes": "15 cm",
    "pesoG": 51,
    "pesoTexto": "51 g",
    "cores": [],
    "observacoes": "",
    "imagens": [
      "/produtos/catalogo/porta-terco-cruz.webp"
    ]
  },
  {
    "referencia": "Referência 13",
    "numero": 13,
    "nome": "Crucifixo",
    "slug": "crucifixo",
    "novo": false,
    "categoria": "devocionais",
    "alturaCm": 18,
    "dimensoes": "18 cm",
    "pesoG": 41,
    "pesoTexto": "41 g",
    "cores": [
      "Dourado",
      "Mármore"
    ],
    "observacoes": "Nome no catálogo: 'Crucifixo'. No site atual: 'Crucifixo de Mesa'.",
    "imagens": [
      "/produtos/catalogo/crucifixo-de-mesa.webp"
    ]
  },
  {
    "referencia": "Referência 14",
    "numero": 14,
    "nome": "Luminária de Anjo",
    "slug": "anjo-luminaria",
    "novo": false,
    "categoria": "luminarias",
    "alturaCm": 17,
    "dimensoes": "17 cm",
    "pesoG": 79,
    "pesoTexto": "79 g + LED",
    "cores": [],
    "observacoes": "LED incluso.",
    "imagens": [
      "/produtos/catalogo/luminaria-de-anjo.webp"
    ]
  },
  {
    "referencia": "Referência 15",
    "numero": 15,
    "nome": "Presépio",
    "slug": "presepio",
    "novo": false,
    "categoria": "devocionais",
    "alturaCm": 15,
    "dimensoes": "15 cm",
    "pesoG": 61,
    "pesoTexto": "61 g",
    "cores": [
      "Branco",
      "Dourado"
    ],
    "observacoes": "Texto na página: 'Branco e dourado'.",
    "imagens": [
      "/produtos/catalogo/presepio.webp"
    ]
  },
  {
    "referencia": "Referência 16",
    "numero": 16,
    "nome": "Nossa Senhora Aparecida Vazada",
    "slug": "aparecida-vazada",
    "novo": false,
    "categoria": "devocionais",
    "alturaCm": 18,
    "dimensoes": "18 cm",
    "pesoG": 95,
    "pesoTexto": "95 g",
    "cores": [],
    "observacoes": "",
    "imagens": [
      "/produtos/catalogo/nossa-senhora-aparecida-vazada.webp"
    ]
  },
  {
    "referencia": "Referência 17",
    "numero": 17,
    "nome": "Divino Espírito Santo",
    "slug": "divino-espirito-santo",
    "novo": false,
    "categoria": "devocionais",
    "alturaCm": 21,
    "dimensoes": "21 cm",
    "pesoG": 127,
    "pesoTexto": "127 g",
    "cores": [],
    "observacoes": "",
    "imagens": [
      "/produtos/catalogo/divino-espirito-santo.webp"
    ]
  },
  {
    "referencia": "Referência 18",
    "numero": 18,
    "nome": "Jesus Abençoa",
    "slug": "jesus-abencoa",
    "novo": true,
    "categoria": "devocionais",
    "alturaCm": 23.5,
    "dimensoes": "23,5 cm (altura) e 12,5 cm (largura da base)",
    "pesoG": null,
    "pesoTexto": null,
    "cores": [],
    "observacoes": "SEM peso informado no catálogo. Largura da base: 12,5 cm.",
    "imagens": [
      "/produtos/catalogo/jesus-abencoa.webp"
    ]
  },
  {
    "referencia": "Referência 19",
    "numero": 19,
    "nome": "Luminária de Jesus com Coroa de Espinhos",
    "slug": "luminaria-jesus",
    "novo": false,
    "categoria": "luminarias",
    "alturaCm": 14,
    "dimensoes": "14 cm",
    "pesoG": 74,
    "pesoTexto": "74 g",
    "cores": [],
    "observacoes": "",
    "imagens": [
      "/produtos/catalogo/luminaria-de-jesus-com-coroa-de-espinhos.webp"
    ]
  },
  {
    "referencia": "Referência 20",
    "numero": 20,
    "nome": "Luminária de Nossa Senhora",
    "slug": "luminaria-nossa-senhora",
    "novo": false,
    "categoria": "luminarias",
    "alturaCm": 14,
    "dimensoes": "14 cm",
    "pesoG": 72,
    "pesoTexto": "72 g",
    "cores": [],
    "observacoes": "",
    "imagens": [
      "/produtos/catalogo/luminaria-de-nossa-senhora.webp"
    ]
  },
  {
    "referencia": "Referência 21",
    "numero": 21,
    "nome": "São Miguel Arcanjo",
    "slug": "sao-miguel-arcanjo",
    "fotoEstudio": "/vitrine/sao-miguel-arcanjo-21.webp",
    "novo": false,
    "categoria": "devocionais",
    "alturaCm": 18,
    "dimensoes": "18 cm",
    "pesoG": 111,
    "pesoTexto": "111 g",
    "cores": [],
    "observacoes": "",
    "imagens": [
      "/produtos/catalogo/sao-miguel-arcanjo.webp"
    ]
  },
  {
    "referencia": "Referência 22",
    "numero": 22,
    "nome": "Crucifixo de Parede",
    "slug": "crucifixo-parede",
    "recorte": true,
    "novo": false,
    "categoria": "devocionais",
    "alturaCm": 25,
    "dimensoes": "25 cm",
    "pesoG": 64,
    "pesoTexto": "64 g",
    "cores": [],
    "observacoes": "Peça de parede, com encaixe traseiro. No site atual há outro item com a mesma altura e peso (jesus-na-cruz, 25 cm / 64 g), possível duplicata; o vínculo foi feito só com crucifixo-parede.",
    "imagens": [
      "/produtos/catalogo/crucifixo-de-parede.webp"
    ]
  },
  {
    "referencia": "Referência 23",
    "numero": 23,
    "nome": "Menino Jesus na Cruz",
    "slug": "menino-jesus-cruz",
    "recorte": true,
    "novo": false,
    "categoria": "devocionais",
    "alturaCm": 22,
    "dimensoes": "22 cm",
    "pesoG": 158,
    "pesoTexto": "158 g",
    "cores": [
      "Marmorizado"
    ],
    "observacoes": "Peça de parede · Marmorizado.",
    "imagens": [
      "/produtos/catalogo/menino-jesus-na-cruz.webp"
    ]
  },
  {
    "referencia": "Referência 24",
    "numero": 24,
    "nome": "Chaveiro Nossa Senhora Aparecida Vazado",
    "slug": "chaveiro-nossa-senhora-aparecida-vazado",
    "novo": true,
    "categoria": "devocionais",
    "alturaCm": 6,
    "dimensoes": "6 cm",
    "pesoG": null,
    "pesoTexto": null,
    "cores": [],
    "observacoes": "SEM peso informado no catálogo. Na foto aparece em branco e em dourado, mas o texto da página não cita as cores.",
    "imagens": [
      "/produtos/catalogo/chaveiro-nossa-senhora-aparecida-vazado.webp"
    ]
  },
  {
    "referencia": "Referência 25",
    "numero": 25,
    "nome": "Escultura da Ressurreição",
    "slug": "escultura-ressurreicao",
    "novo": false,
    "categoria": "bustos",
    "alturaCm": 18.5,
    "dimensoes": "18,5 cm",
    "pesoG": 385,
    "pesoTexto": "385 g",
    "cores": [],
    "observacoes": "",
    "imagens": [
      "/produtos/catalogo/escultura-da-ressurreicao.webp"
    ]
  },
  {
    "referencia": "Referência 26",
    "numero": 26,
    "nome": "Suporte para Bíblia",
    "slug": "suporte-biblia",
    "novo": false,
    "categoria": "devocionais",
    "alturaCm": 27,
    "dimensoes": "27 cm",
    "pesoG": 142,
    "pesoTexto": "142 g",
    "cores": [],
    "observacoes": "",
    "imagens": [
      "/produtos/catalogo/suporte-para-biblia.webp"
    ]
  },
  {
    "referencia": "Referência 27",
    "numero": 27,
    "nome": "Sagrado Coração Geométrico",
    "slug": "sagrado-coracao-geometrico",
    "novo": false,
    "categoria": "bustos",
    "alturaCm": 18,
    "dimensoes": "18 cm",
    "pesoG": 100,
    "pesoTexto": "100 g",
    "cores": [],
    "observacoes": "",
    "imagens": [
      "/produtos/catalogo/sagrado-coracao-geometrico.webp"
    ]
  },
  {
    "referencia": "Referência 28",
    "numero": 28,
    "nome": "Sagrada Família",
    "slug": "sagrada-familia",
    "novo": true,
    "categoria": "bustos",
    "alturaCm": 22,
    "dimensoes": "22 cm",
    "pesoG": 190,
    "pesoTexto": "190 g",
    "cores": [
      "Mármore",
      "Dourado"
    ],
    "observacoes": "Texto na página: 'Mármore e dourado'.",
    "imagens": [
      "/produtos/catalogo/sagrada-familia.webp"
    ]
  },
  {
    "referencia": "Referência 29",
    "numero": 29,
    "nome": "Santo Antônio",
    "slug": "santo-antonio",
    "novo": false,
    "categoria": "devocionais",
    "alturaCm": 18,
    "dimensoes": "18 cm",
    "pesoG": 55,
    "pesoTexto": "55 g (aprox.)",
    "cores": [],
    "observacoes": "Catálogo diz 'Peso aprox.: 55 g'.",
    "imagens": [
      "/produtos/catalogo/santo-antonio.webp"
    ]
  },
  {
    "referencia": "Referência 30",
    "numero": 30,
    "nome": "Virgem Maria",
    "slug": "virgem-maria",
    "novo": false,
    "categoria": "devocionais",
    "alturaCm": 20,
    "dimensoes": "20 cm",
    "pesoG": 90,
    "pesoTexto": "90 g",
    "cores": [],
    "observacoes": "",
    "imagens": [
      "/produtos/catalogo/virgem-maria.webp"
    ]
  },
  {
    "referencia": "Referência 31",
    "numero": 31,
    "nome": "Virgem Maria Grávida",
    "slug": "virgem-maria-gravida",
    "novo": false,
    "categoria": "devocionais",
    "alturaCm": 20,
    "dimensoes": "20 cm",
    "pesoG": 100,
    "pesoTexto": "100 g",
    "cores": [],
    "observacoes": "",
    "imagens": [
      "/produtos/catalogo/virgem-maria-gravida.webp"
    ]
  },
  {
    "referencia": "Referência 32",
    "numero": 32,
    "nome": "Virgem Maria Dourada",
    "slug": "virgem-maria-dourada",
    "novo": false,
    "categoria": "devocionais",
    "alturaCm": 22,
    "dimensoes": "22 cm",
    "pesoG": 250,
    "pesoTexto": "250 g",
    "cores": [
      "Dourado"
    ],
    "observacoes": "",
    "imagens": [
      "/produtos/catalogo/virgem-maria-dourada.webp"
    ]
  },
  {
    "referencia": "Referência 33",
    "numero": 33,
    "nome": "Marca-páginas para Bíblias e livros",
    "slug": "marca-paginas",
    "novo": true,
    "categoria": "devocionais",
    "alturaCm": null,
    "dimensoes": "",
    "pesoG": null,
    "pesoTexto": null,
    "cores": [],
    "observacoes": "",
    "resumo": "Cinco modelos de marcadores de página com símbolos de fé.",
    "descricao": [
      "A haste encaixa na página e deixa o símbolo à vista quando você fecha a Bíblia ou o livro.",
      "Escolha entre Nossa Senhora Aparecida, ECC, duas versões do Divino Espírito Santo e Sagrada Família. Ao pedir o orçamento, indique o modelo e a quantidade."
    ],
    "imagens": [
      "/produtos/catalogo/marca-paginas.webp"
    ]
  },
  {
    "referencia": "",
    "numero": null,
    "nome": "Imaculado Coração de Maria",
    "slug": "imaculado-coracao-maria",
    "recorte": true,
    "novo": false,
    "categoria": "devocionais",
    "alturaCm": 20,
    "dimensoes": "20 cm",
    "pesoG": 380,
    "pesoTexto": "380 g",
    "cores": [],
    "observacoes": "Arte padronizada aprovada depois do PDF. Sem número de referência. Altura 20 cm, peso da peça 380 g.",
    "imagens": [
      "/produtos/catalogo/imaculado-coracao-maria.webp"
    ]
  },
  {
    "referencia": "",
    "numero": null,
    "nome": "Busto Sagrado Coração de Jesus",
    "slug": "busto-sagrado-coracao-jesus",
    "recorte": true,
    "novo": false,
    "categoria": "bustos",
    "alturaCm": 18,
    "dimensoes": "18 cm",
    "pesoG": 300,
    "pesoTexto": "300 g",
    "cores": [],
    "observacoes": "Arte padronizada aprovada depois do PDF. Sem número de referência. Altura 18 cm, peso da peça 300 g.",
    "imagens": [
      "/produtos/catalogo/busto-sagrado-coracao-jesus.webp"
    ]
  }
];
