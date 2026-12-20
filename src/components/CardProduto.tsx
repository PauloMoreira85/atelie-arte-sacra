import Link from "next/link";
import { FotoProduto as Image } from "@/components/FotoProduto";
import { formatarPreco, linhaFicha, temPreco, type Produto } from "@/data/produtos";
import { linkWhatsApp } from "@/data/loja";


/**
 * A ficha do catálogo já é a arte inteira, em 2:3. Não existe versão -card
 * dela — usar o recorte cortaria título, medida e rodapé.
 */
export const imagemCard = (caminho: string) =>
  caminho.includes("/catalogo/") || caminho.startsWith("/vitrine/")
    ? caminho
    : caminho.replace(/\.webp$/, "-card.webp");

export function Coracao({ cheio }: { cheio: boolean }) {
  return (
    <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24"
      fill={cheio ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.65" strokeLinejoin="round">
      <path d="M12 21C9 18 2 13.5 2 8.3A5.4 5.4 0 0 1 12 5.4 5.4 5.4 0 0 1 22 8.3C22 13.5 15 18 12 21Z" />
    </svg>
  );
}

export function CardProduto({
  produto,
  prioridade = false,
  categoriaNome,
  salvo,
  salvar,
  abrir,
}: {
  produto: Produto;
  prioridade?: boolean;
  categoriaNome?: string;
  salvo?: boolean;
  salvar?: () => void;
  abrir?: () => void;
}) {
  const aVenda = temPreco(produto.preco);
  const ficha = linhaFicha(produto);
  const estudio = produto.imagens[0]?.startsWith("/vitrine/") || produto.imagens[0]?.endsWith("#peca");

  return (
    <article className="cartao-peca group relative flex h-full min-w-0 flex-col">
      {salvar && (
        <button type="button" className="favoritar" aria-pressed={salvo}
          aria-label={`${salvo ? "Remover dos favoritos" : "Salvar nos favoritos"}: ${produto.nome}`} onClick={salvar}>
          <Coracao cheio={!!salvo} />
        </button>
      )}
      <Link href={`/produto/${produto.slug}`} className="block after:absolute after:inset-0 after:z-10">
        <div className={`foto-peca ${estudio ? "estudio" : ""}`}>
            {produto.imagens[0] ? (
              <Image
                src={imagemCard(produto.imagens[0])}
                alt={produto.nome}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 275px"
                className="object-contain"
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
      </Link>

      <div className="flex flex-1 flex-col px-1 pt-4">
        {categoriaNome && (
          <p className="rotulo text-[0.58rem] text-vinho">{categoriaNome}</p>
        )}
        <Link href={`/produto/${produto.slug}`}>
          <h3 className="mt-1.5 font-display text-xl sm:text-2xl leading-tight text-tinta transition-colors group-hover:text-vinho">
            {produto.nome}
          </h3>
        </Link>

        {ficha && ficha !== produto.resumo && (
          <p className="mt-2 line-clamp-2 text-xs tracking-wide text-[#8c6523]">{ficha}</p>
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
              className="relative z-20 text-sm text-vinho underline decoration-[#d5b16a] underline-offset-4"
            >
              Sob consulta · WhatsApp
            </a>
          )}
        </div>
        {abrir && (
          <button type="button" className="abrir-rapida" onClick={abrir} aria-haspopup="dialog"
            aria-label={`Ver opções de ${produto.nome}`}>
            {aVenda ? "Compra rápida" : "Ver detalhes"} <span aria-hidden="true">+</span>
          </button>
        )}
      </div>
    </article>
  );
}
