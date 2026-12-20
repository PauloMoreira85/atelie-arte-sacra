import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CompraProduto } from "@/components/CompraProduto";
import { CardProduto } from "@/components/CardProduto";
import { listarCategorias, listarProdutos, produtoPorSlug } from "@/lib/catalogo";
import { LOJA } from "@/data/loja";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await listarProdutos()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const produto = await produtoPorSlug(slug);
  if (!produto) return {};

  return {
    title: produto.nome,
    description: produto.resumo,
    openGraph: {
      title: `${produto.nome} · ${LOJA.nome}`,
      description: produto.resumo,
      // Sem foto, omite a imagem em vez de gerar uma tag vazia.
      ...(produto.imagens[0] ? { images: [{ url: produto.imagens[0].split("#")[0] }] } : {}),
    },
  };
}

export default async function ProdutoPage({ params }: Props) {
  const { slug } = await params;
  const produto = await produtoPorSlug(slug);
  if (!produto) notFound();

  const [catalogo, categorias] = await Promise.all([
    listarProdutos(),
    listarCategorias(),
  ]);
  const nomeCategoria =
    categorias[produto.categoria]?.nome ?? produto.categoria;

  const relacionados = catalogo
    .filter((p) => p.categoria === produto.categoria && p.slug !== produto.slug)
    .slice(0, 3);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
      <nav className="mb-6 text-sm text-tinta-fraca sm:mb-8">
        <Link href="/loja" className="hover:text-liturgico-escuro">
          Loja
        </Link>
        <span className="mx-2">/</span>
        <Link
          href={`/loja/${produto.categoria}`}
          className="hover:text-liturgico-escuro"
        >
          {nomeCategoria}
        </Link>
        <span className="mx-2 hidden sm:inline">/</span>
        <span className="hidden text-tinta-suave sm:inline">{produto.nome}</span>
      </nav>

      <CompraProduto produto={produto} categoriaNome={nomeCategoria} />

      {relacionados.length > 0 && (
        <section className="mt-20 border-t border-pergaminho pt-14 sm:mt-24">
          <h2 className="font-display text-4xl text-tinta">
            Outras peças de {nomeCategoria}
          </h2>
          <div className="mt-10 grid gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {relacionados.map((p) => (
              <CardProduto
                key={p.slug}
                produto={p}
                categoriaNome={categorias[p.categoria]?.nome}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
