"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useState,
  type ReactNode,
} from "react";
import { type Produto } from "@/data/produtos";
import { slugAtual } from "@/data/redirecionamentos";
import { LOJA } from "@/data/loja";

/**
 * Um item é identificado por produto + acabamento: o mesmo busto em dourado e
 * em cobre são duas linhas distintas no carrinho.
 */
export type ItemCarrinho = {
  slug: string;
  acabamento: string;
  quantidade: number;
};

type Estado = { itens: ItemCarrinho[]; carregado: boolean };

type Acao =
  | { tipo: "hidratar"; itens: ItemCarrinho[] }
  | { tipo: "adicionar"; slug: string; acabamento: string; quantidade?: number }
  | { tipo: "remover"; slug: string; acabamento: string }
  | { tipo: "quantidade"; slug: string; acabamento: string; quantidade: number }
  | { tipo: "limpar" };

const CHAVE = "atelie-carrinho-v1";
const mesmaLinha = (i: ItemCarrinho, slug: string, acabamento: string) =>
  i.slug === slug && i.acabamento === acabamento;

function reducer(estado: Estado, acao: Acao): Estado {
  switch (acao.tipo) {
    case "hidratar":
      return { itens: acao.itens, carregado: true };

    case "adicionar": {
      const qtd = acao.quantidade ?? 1;
      const existente = estado.itens.find((i) =>
        mesmaLinha(i, acao.slug, acao.acabamento),
      );
      if (existente) {
        return {
          ...estado,
          itens: estado.itens.map((i) =>
            mesmaLinha(i, acao.slug, acao.acabamento)
              ? { ...i, quantidade: Math.min(i.quantidade + qtd, 99) }
              : i,
          ),
        };
      }
      return {
        ...estado,
        itens: [
          ...estado.itens,
          { slug: acao.slug, acabamento: acao.acabamento, quantidade: qtd },
        ],
      };
    }

    case "remover":
      return {
        ...estado,
        itens: estado.itens.filter(
          (i) => !mesmaLinha(i, acao.slug, acao.acabamento),
        ),
      };

    case "quantidade": {
      if (acao.quantidade < 1) {
        return {
          ...estado,
          itens: estado.itens.filter(
            (i) => !mesmaLinha(i, acao.slug, acao.acabamento),
          ),
        };
      }
      return {
        ...estado,
        itens: estado.itens.map((i) =>
          mesmaLinha(i, acao.slug, acao.acabamento)
            ? { ...i, quantidade: Math.min(acao.quantidade, 99) }
            : i,
        ),
      };
    }

    case "limpar":
      // Devolver o MESMO estado quando já está vazio é o que encerra o ciclo
      // da página de confirmação: limpar() → novo estado → nova função
      // limpar → efeito roda de novo → limpar()... (Maximum update depth).
      if (estado.itens.length === 0) return estado;
      return { ...estado, itens: [] };
  }
}

/** Opção de frete escolhida pelo cliente, vinda da cotação. */
export type FreteEscolhido = {
  id: number;
  nome: string;
  empresa: string;
  /** Em centavos. */
  preco: number;
  prazoDias: number;
  /** true quando é o valor fixo de reserva, não uma cotação real. */
  estimado: boolean;
  cep: string;
};

/** Item do carrinho já cruzado com os dados do produto. */
export type LinhaDetalhada = ItemCarrinho & {
  produto: Produto;
  subtotal: number;
};

type Contexto = {
  itens: ItemCarrinho[];
  linhas: LinhaDetalhada[];
  quantidadeTotal: number;
  subtotal: number;
  frete: number;
  total: number;
  /** Frete cotado e escolhido. null enquanto o cliente não informou o CEP. */
  freteEscolhido: FreteEscolhido | null;
  definirFrete: (f: FreteEscolhido | null) => void;
  carregado: boolean;
  adicionar: (slug: string, acabamento: string, quantidade?: number) => void;
  remover: (slug: string, acabamento: string) => void;
  mudarQuantidade: (
    slug: string,
    acabamento: string,
    quantidade: number,
  ) => void;
  limpar: () => void;
};

const CarrinhoContext = createContext<Contexto | null>(null);

/**
 * O catálogo chega por prop, vindo do servidor (banco). Antes era importado
 * do arquivo direto — com o painel, isso faria o carrinho mostrar preço
 * antigo depois de uma edição.
 */
export function CarrinhoProvider({
  children,
  catalogo,
}: {
  children: ReactNode;
  catalogo: Produto[];
}) {
  const [estado, dispatch] = useReducer(reducer, {
    itens: [],
    carregado: false,
  });

  // O frete fica fora do reducer e não é persistido: uma cotação velha pode
  // estar desatualizada, e é melhor o cliente recotar do que ver um preço
  // que não vale mais.
  const [freteEscolhido, definirFrete] = useState<FreteEscolhido | null>(null);

  // Carrega do localStorage depois da montagem, para não quebrar a hidratação.
  useEffect(() => {
    let itens: ItemCarrinho[] = [];
    try {
      const bruto = localStorage.getItem(CHAVE);
      if (bruto) {
        const lido: unknown = JSON.parse(bruto);
        if (Array.isArray(lido)) {
          // Descarta itens de produtos que saíram do catálogo desde a
          // última visita, senão o carrinho quebra ao cruzar com PRODUTOS.
          const validos = lido.filter(
            (i): i is ItemCarrinho =>
              !!i &&
              typeof i.slug === "string" &&
              typeof i.acabamento === "string" &&
              Number.isFinite(i.quantidade) &&
              i.quantidade > 0 &&
              catalogo.some((p) => p.slug === slugAtual(i.slug)),
          );
          for (const item of validos) {
            const slug = slugAtual(item.slug);
            const opcoes = catalogo.find(p => p.slug === slug)!.acabamentos;
            const acabamento = slug !== item.slug && !opcoes.includes(item.acabamento)
              ? opcoes[0] ?? item.acabamento : item.acabamento;
            const anterior = itens.find(i => mesmaLinha(i, slug, acabamento));
            if (anterior) anterior.quantidade = Math.min(99, anterior.quantidade + item.quantidade);
            else itens.push({ ...item, slug, acabamento });
          }
        }
      }
    } catch {
      // localStorage bloqueado ou JSON corrompido: começa vazio.
    }
    dispatch({ tipo: "hidratar", itens });
  }, [catalogo]);

  useEffect(() => {
    if (!estado.carregado) return;
    try {
      localStorage.setItem(CHAVE, JSON.stringify(estado.itens));
    } catch {
      // Sem persistência (aba anônima, cota cheia): o carrinho segue na memória.
    }
  }, [estado.itens, estado.carregado]);

  const valor = useMemo<Contexto>(() => {
    const linhas = estado.itens.flatMap<LinhaDetalhada>((item) => {
      const produto = catalogo.find((p) => p.slug === item.slug);
      if (!produto) return [];
      return [{ ...item, produto, subtotal: produto.preco * item.quantidade }];
    });

    const subtotal = linhas.reduce((s, l) => s + l.subtotal, 0);

    // Frete grátis acima do limite continua valendo mesmo com cotação real:
    // é uma promoção da loja, não um preço da transportadora.
    const ganhouFreteGratis =
      subtotal > 0 && subtotal >= LOJA.freteGratisAcima;

    const frete = (() => {
      if (subtotal === 0) return 0;
      if (ganhouFreteGratis) return 0;
      if (freteEscolhido) return freteEscolhido.preco;
      // Antes de cotar o frete é desconhecido, não zero: o total só fica
      // completo depois que o cliente informa o CEP.
      return 0;
    })();

    return {
      itens: estado.itens,
      linhas,
      quantidadeTotal: linhas.reduce((s, l) => s + l.quantidade, 0),
      subtotal,
      frete,
      total: subtotal + frete,
      freteEscolhido,
      definirFrete,
      carregado: estado.carregado,
      adicionar: (slug, acabamento, quantidade) =>
        dispatch({ tipo: "adicionar", slug, acabamento, quantidade }),
      remover: (slug, acabamento) =>
        dispatch({ tipo: "remover", slug, acabamento }),
      mudarQuantidade: (slug, acabamento, quantidade) =>
        dispatch({ tipo: "quantidade", slug, acabamento, quantidade }),
      limpar: () => dispatch({ tipo: "limpar" }),
    };
  }, [estado, freteEscolhido, catalogo]);

  return (
    <CarrinhoContext.Provider value={valor}>{children}</CarrinhoContext.Provider>
  );
}

export function useCarrinho() {
  const ctx = useContext(CarrinhoContext);
  if (!ctx) {
    throw new Error("useCarrinho precisa estar dentro de <CarrinhoProvider>");
  }
  return ctx;
}
