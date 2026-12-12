import Link from "next/link";
import Image from "next/image";
import { formatarPreco, linhaFicha, temPreco, type Produto } from "@/data/produtos";
import { linkWhatsApp } from "@/data/loja";
import { Moldura } from "@/components/Ornamento";

/**
 * A ficha do catálogo já é a arte inteira, em 2:3. Não existe versão -card
 * dela — usar o recorte cortaria título, medida e rodapé.
 */
export const imagemCard = (caminho: string) =>
  caminho.includes("/catalogo/")
    ? caminho
    : caminho.replace(/\.webp$/, "-card.webp");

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
  const ficha = linhaFicha(produto);
  const fichaCatalogo = produto.imagens[0]?.includes("/catalogo/");

  return (
    <article className="group flex h-full flex-col">
      <Link href={`/produto/${produto.slug}`} className="block">
        <Moldura>
          <div
            className={`relative ${fichaCatalogo ? "aspect-[2/3]" : "aspect-[4/5]"}`}
            style={
              produto.fundoCard ? { backgroundColor: produto.fundoCard } : undefined
            }
          >
            {produto.imagens[0] ? (
              <Image
                src={imagemCard(produto.imagens[0])}
                alt={produto.nome}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className={fichaCatalogo ? "object-contain" : "object-contain p-2"}
                priority={prioridade}
              />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center text-xs text-tinta-fraca">
                foto em breve
              </div>
            )}
            {produto.destaque && (
              <span className="rotulo absolute left-2 top-2 bg-[#faf6ee]/95 px-2 py-1 text-[0.56rem] text-vinho">
                Destaque
              </span>
            )}
          </div>
        </Moldura>
      </Link>

      <div className="flex flex-1 flex-col px-1 pt-4">
        {categoriaNome && (
          <p className="rotulo text-[0.58rem] text-vinho">{categoriaNome}</p>
        )}
        <Link href={`/produto/${produto.slug}`}>
          <h3 className="mt-1.5 font-display text-[1.7rem] leading-tight text-tinta transition-colors group-hover:text-vinho">
            {produto.nome}
          </h3>
        </Link>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-tinta-suave">
          {produto.resumo}
        </p>
        {ficha && ficha !== produto.resumo && (
          <p className="mt-2 text-xs tracking-wide text-[#8c6523]">{ficha}</p>
        )}
        <div className="mt-auto pt-4">
          {aVenda ? (
            <p className="text-[1.05rem] font-medium tabular-nums text-tinta">
              {formatarPreco(produto.preco)}
            </p>
          ) : (
            <a
              href={linkWhatsApp(
                `Olá! Gostaria de saber o valor e o prazo da peça ${produto.nome}.`,
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="rotulo text-[0.62rem] text-vinho underline decoration-[#d5b16a] underline-offset-4"
            >
              Sob consulta · WhatsApp
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
