import { slugAtual } from "./redirecionamentos";
import type { Produto } from "@/data/produtos";
import { FICHAS_CATALOGO, type FichaCatalogo } from "@/data/ficha-catalogo";

/**
 * Encaixa as fichas do catálogo oficial por cima do que já está no site.
 *
 * O preço e a caixa de envio continuam os da loja (arquivo ou Supabase):
 * o PDF não tem preço, e o peso da ficha é o da peça, não o da embalagem
 * que o frete usa. Foto, nome, medidas, peso da peça, referência e cores
 * vêm do catálogo.
 */
function textoDaFicha(ficha: FichaCatalogo): string[] {
  const linhas = [
    `${ficha.nome}. ${ficha.referencia} do catálogo do ateliê.`,
    `Medidas: ${ficha.dimensoes}.`,
    ficha.pesoTexto
      ? `Peso da peça: ${ficha.pesoTexto}.`
      : "O catálogo não informa o peso desta peça.",
  ];
  if (ficha.cores.length) {
    linhas.push(`Cores no catálogo: ${ficha.cores.join(", ")}.`);
  }
  if (ficha.observacoes.startsWith("LED incluso")) {
    linhas.push("Acompanha base de LED.");
  }
  if (ficha.observacoes.startsWith("Peça de parede, com encaixe")) {
    linhas.push("Peça de parede, com encaixe traseiro.");
  }
  if (ficha.observacoes.startsWith("Peça de parede ·")) {
    linhas.push("Peça de parede, em acabamento marmorizado.");
  }
  return linhas;
}

function aplicar(base: Produto | undefined, ficha: FichaCatalogo): Produto {
  const foto = ficha.recorte
    ? ficha.imagens[0] + "#peca"
    : ficha.fotoEstudio ?? (ficha.numero && ficha.numero <= 32 ? `/vitrine/${ficha.slug}.webp` : null);
  return {
    slug: ficha.slug,
    nome: ficha.nome,
    categoria: ficha.categoria,
    preco: base?.preco ?? 0,
    resumo: base?.resumo || ficha.resumo || "Peça do catálogo oficial do ateliê.",
    descricao: base?.descricao?.length ? base.descricao : ficha.descricao ?? textoDaFicha(ficha),
    medidas: {
      altura: ficha.alturaCm ?? base?.medidas.altura ?? 0,
      largura: base?.medidas.largura ?? 0,
      profundidade: base?.medidas.profundidade ?? 0,
    },
    // Sem a peça no cadastro, não há caixa medida. O preço zero impede o checkout.
    envio: base?.envio ?? {
      pesoG: ficha.pesoG ?? 0,
      caixa: { altura: 0, largura: 0, comprimento: 0 },
    },
    acabamentos: ficha.cores.length
      ? ficha.cores
      : base?.acabamentos?.length
        ? base.acabamentos
        : [],
    imagens: foto ? [foto, ...ficha.imagens] : ficha.imagens,
    ...(base?.destaque ? { destaque: true } : {}),
    ...(base?.fundoCard ? { fundoCard: base.fundoCard } : {}),
    prazoProducao: base?.prazoProducao ?? 7,
    referencia: ficha.referencia,
    dimensoesTexto: ficha.dimensoes || undefined,
    pesoPecaG: ficha.pesoG,
    pesoTexto: ficha.pesoTexto,
  };
}

export function mesclarFichas(base: Produto[]): Produto[] {
  const porSlug = new Map(base.map((p) => [p.slug, p]));
  const usados = new Set<string>();
  const saida: Produto[] = [];

  for (const ficha of FICHAS_CATALOGO) {
    saida.push(aplicar(porSlug.get(ficha.slug), ficha));
    usados.add(ficha.slug);
  }

  // Mantém os cadastros antigos no banco sem repetir as peças na vitrine.
  for (const produto of base) {
    if (!usados.has(slugAtual(produto.slug))) saida.push(produto);
  }

  return saida;
}
