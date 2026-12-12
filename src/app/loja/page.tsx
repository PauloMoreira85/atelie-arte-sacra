import type { Metadata } from "next";
import { Vitrine } from "@/components/Vitrine";
import { TituloSecao } from "@/components/Ornamento";
import { listarCategorias, listarProdutos } from "@/lib/catalogo";

export const metadata: Metadata = {
  title: "Loja",
  description:
    "Todas as peças do ateliê: luminárias, bustos e devocionais, feitos sob encomenda.",
};

export default async function LojaPage() {
  const [produtos, categorias] = await Promise.all([
    listarProdutos(),
    listarCategorias(),
  ]);
  const lista = Object.entries(categorias).map(([slug, c]) => ({
    slug,
    nome: c.nome,
  }));

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-16">
      <TituloSecao
        rotulo="Loja"
        titulo="A coleção"
        texto="Peças modeladas em 3D e acabadas à mão, uma a uma, sob encomenda."
      />
      <div className="mt-12">
        <Vitrine produtos={produtos} categorias={lista} />
      </div>
    </div>
  );
}
