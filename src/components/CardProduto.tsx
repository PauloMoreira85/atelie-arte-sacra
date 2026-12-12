import Link from "next/link";
import Image from "next/image";
import { formatarPreco, temPreco, type Produto } from "@/data/produtos";

/** Usa a versão -card (quadrada) da primeira imagem do produto. */
export const imagemCard = (caminho: string) =>
  caminho.replace(/\.webp$/, "-card.webp");

export function CardProduto({
  produto,
  prioridade = false,
  categoriaNome,
}: {
  produto: Produto;
  prioridade?: boolean;
  categoriaNome?: string;
}) {
  const aVenda = temPreco(produto.preco);

  return (
    <Link href={`/produto/${produto.slug}`} className="group flex h-full flex-col">
      <div
        className="relative aspect-[4/5] overflow-hidden bg-noite"
        style={
          produto.fundoCard ? { backgroundColor: produto.fundoCard } : undefined
        }
      >
        {/*
          Peça sem foto não pode derrubar a página: o componente de imagem do
          Next quebra com src indefinido, e isso levaria a loja inteira junto.
        */}
        {produto.imagens[0] ? (
          <Image
            src={imagemCard(produto.imagens[0])}
            alt={produto.nome}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-contain p-3 sm:p-5"
            priority={prioridade}
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-xs text-marfim/50">
            foto em breve
          </div>
        )}
        <span className="pointer-events-none absolute inset-3 ring-1 ring-inset ring-marfim/0 transition group-hover:ring-marfim/25 sm:inset-4" />
        {produto.destaque && (
          <span className="rotulo absolute left-3 top-3 bg-marfim/90 px-2 py-1 text-[0.58rem] text-liturgico-escuro">
            Destaque
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col pt-4">
        {categoriaNome && (
          <p className="rotulo text-[0.62rem] text-liturgico-escuro">
            {categoriaNome}
          </p>
        )}
        <h3 className="mt-1.5 font-display text-[1.7rem] leading-tight text-tinta transition-colors group-hover:text-liturgico-escuro">
          {produto.nome}
        </h3>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-tinta-suave">
          {produto.resumo}
        </p>
        <p className="mt-auto pt-4 text-[1.05rem] font-medium tabular-nums text-tinta">
          {aVenda ? (
            formatarPreco(produto.preco)
          ) : (
            <span className="rotulo text-liturgico-escuro">Sob consulta</span>
          )}
        </p>
      </div>
    </Link>
  );
}
