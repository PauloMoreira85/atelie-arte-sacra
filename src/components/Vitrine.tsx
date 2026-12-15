"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { CardProduto } from "@/components/CardProduto";
import { temPreco, type Produto } from "@/data/produtos";

type CategoriaNav = { slug: string; nome: string };
type Ordem = "atelie" | "menor" | "maior" | "nome";

const normalizar = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{M}/gu, "");

export function Vitrine({
  produtos,
  categorias,
  categoriaAtiva,
  navegar = false,
}: {
  produtos: Produto[];
  categorias: CategoriaNav[];
  /** Na página de uma categoria, a lista já vem filtrada. */
  categoriaAtiva?: string;
  /** Chips levam a /loja em vez de filtrar esta lista. */
  navegar?: boolean;
}) {
  const [categoria, setCategoria] = useState(categoriaAtiva ?? "todas");
  const [busca, setBusca] = useState("");
  const [ordem, setOrdem] = useState<Ordem>("atelie");

  const nomes = useMemo(
    () => Object.fromEntries(categorias.map((c) => [c.slug, c.nome])),
    [categorias],
  );

  const visiveis = useMemo(() => {
    const consulta = normalizar(busca.trim());
    const indexados = produtos.map((p, i) => ({ p, i }));

    const filtrados = indexados.filter(({ p }) => {
      if (!navegar && categoria !== "todas" && p.categoria !== categoria) {
        return false;
      }
      if (!consulta) return true;
      const alvo = normalizar(
        `${p.nome} ${p.resumo} ${nomes[p.categoria] ?? ""} ${p.acabamentos.join(" ")}`,
      );
      return alvo.includes(consulta);
    });

    if (ordem === "menor") {
      filtrados.sort((a, b) => {
        const ap = temPreco(a.p.preco) ? a.p.preco : Number.POSITIVE_INFINITY;
        const bp = temPreco(b.p.preco) ? b.p.preco : Number.POSITIVE_INFINITY;
        return ap - bp || a.i - b.i;
      });
    } else if (ordem === "maior") {
      filtrados.sort((a, b) => {
        const ap = temPreco(a.p.preco) ? a.p.preco : -1;
        const bp = temPreco(b.p.preco) ? b.p.preco : -1;
        return bp - ap || a.i - b.i;
      });
    } else if (ordem === "nome") {
      filtrados.sort(
        (a, b) => a.p.nome.localeCompare(b.p.nome, "pt-BR") || a.i - b.i,
      );
    }

    return filtrados.map(({ p }) => p);
  }, [produtos, categoria, busca, ordem, navegar, nomes]);

  const chip =
    "shrink-0 rounded-full border px-2.5 py-2 text-sm sm:px-5 sm:text-base transition-colors";
  const chipAtivo = "border-[#d5b16a] bg-vinho text-[#faf6ee]";
  const chipInativo =
    "border-[#e0d0b8] bg-[#fffdf8]/70 text-tinta-suave hover:border-[#b68938] hover:text-vinho";

  return (
    <div>
      <div className="filtros flex flex-col gap-4">
        <div
          className="flex flex-wrap gap-2"
          role="navigation"
          aria-label="Categorias"
        >
          {navegar ? (
            <Link
              href="/loja"
              aria-current={categoriaAtiva ? undefined : "page"}
              className={`${chip} ${categoriaAtiva ? chipInativo : chipAtivo}`}
            >
              Todas
            </Link>
          ) : (
            <button
              type="button"
              onClick={() => setCategoria("todas")}
              aria-pressed={categoria === "todas"}
              className={`${chip} ${categoria === "todas" ? chipAtivo : chipInativo}`}
            >
              Todas
            </button>
          )}

          {categorias.map((c) =>
            navegar ? (
              <Link
                key={c.slug}
                href={`/loja/${c.slug}`}
                aria-current={categoriaAtiva === c.slug ? "page" : undefined}
                className={`${chip} ${
                  categoriaAtiva === c.slug ? chipAtivo : chipInativo
                }`}
              >
                {c.nome}
              </Link>
            ) : (
              <button
                key={c.slug}
                type="button"
                onClick={() => setCategoria(c.slug)}
                aria-pressed={categoria === c.slug}
                className={`${chip} ${categoria === c.slug ? chipAtivo : chipInativo}`}
              >
                {c.nome}
              </button>
            ),
          )}
        </div>

        <div className="grid grid-cols-[minmax(0,1fr)_8.5rem] gap-2 sm:grid-cols-[minmax(0,1fr)_11rem]">
          <label className="sr-only" htmlFor="busca-pecas">
            Buscar peça
          </label>
          <input
            id="busca-pecas"
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            placeholder="Buscar peça"
            className="campo"
            type="search"
          />
          <label className="sr-only" htmlFor="ordem-pecas">
            Ordenar
          </label>
          <select
            id="ordem-pecas"
            value={ordem}
            onChange={(e) => setOrdem(e.target.value as Ordem)}
            className="campo"
          >
            <option value="atelie">Padrão</option>
            <option value="menor">Menor preço</option>
            <option value="maior">Maior preço</option>
            <option value="nome">Nome (A–Z)</option>
          </select>
        </div>
      </div>

      <p className="mt-6 text-sm text-tinta-fraca" aria-live="polite">
        {visiveis.length === 0
          ? "Nenhuma peça"
          : visiveis.length === 1
            ? "1 peça"
            : `${visiveis.length} peças`}
      </p>

      {visiveis.length > 0 ? (
        <div className="mt-4 grid grid-cols-2 gap-x-3 gap-y-9 sm:grid-cols-3 sm:gap-x-5 lg:grid-cols-4">
          {visiveis.map((p, i) => (
            <CardProduto
              key={p.slug}
              produto={p}
              prioridade={i < 3}
              categoriaNome={nomes[p.categoria]}
            />
          ))}
        </div>
      ) : (
        <div className="mt-10 border border-pergaminho px-6 py-12 text-center">
          <p className="font-display text-3xl text-tinta">
            Não encontramos essa peça
          </p>
          <p className="mt-3 text-sm text-tinta-suave">
            Tente outro nome, ou veja a coleção inteira.
          </p>
          {navegar ? (
            <Link href="/loja" className="btn btn-linha mt-6">
              Ver todas as peças
            </Link>
          ) : (
            <button
              type="button"
              onClick={() => {
                setBusca("");
                setCategoria("todas");
              }}
              className="btn btn-linha mt-6"
            >
              Limpar busca
            </button>
          )}
        </div>
      )}
    </div>
  );
}
