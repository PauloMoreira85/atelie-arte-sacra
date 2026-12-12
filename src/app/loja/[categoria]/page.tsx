import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Vitrine } from "@/components/Vitrine";
import { TituloSecao } from "@/components/Ornamento";
import { CATEGORIAS, type Categoria } from "@/data/produtos";
import { listarProdutos, listarCategorias } from "@/lib/catalogo";

type Props = { params: Promise<{ categoria: string }> };

const ehCategoria = (v: string): v is Categoria => v in CATEGORIAS;

export function generateStaticParams() {
  return Object.keys(CATEGORIAS).map((categoria) => ({ categoria }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { categoria } = await params;
  if (!ehCategoria(categoria)) return {};
  return {
    title: CATEGORIAS[categoria].nome,
    description: CATEGORIAS[categoria].descricao,
  };
}

export default async function CategoriaPage({ params }: Props) {
  const { categoria } = await params;
  if (!ehCategoria(categoria)) notFound();

  const [todas, produtos] = await Promise.all([
    listarCategorias(),
    listarProdutos(),
  ]);
  const info = todas[categoria] ?? CATEGORIAS[categoria];
  const lista = Object.entries(todas).map(([slug, c]) => ({
    slug,
    nome: c.nome,
  }));
  const itens = produtos.filter((p) => p.categoria === categoria);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-16">
      <nav className="mb-8 text-sm text-tinta-fraca">
        <Link href="/loja" className="hover:text-liturgico-escuro">
          Loja
        </Link>
        <span className="mx-2">/</span>
        <span className="text-tinta-suave">{info.nome}</span>
      </nav>

      <TituloSecao rotulo="Coleção" titulo={info.nome} texto={info.descricao} />

      {itens.length > 0 ? (
        <div className="mt-12">
          <Vitrine
            produtos={itens}
            categorias={lista}
            categoriaAtiva={categoria}
            navegar
          />
        </div>
      ) : (
        <p className="mt-12 text-tinta-suave">
          Ainda não há peças nesta categoria.{" "}
          <Link
            href="/loja"
            className="text-liturgico-escuro underline underline-offset-4"
          >
            Ver todas
          </Link>
        </p>
      )}
    </div>
  );
}
