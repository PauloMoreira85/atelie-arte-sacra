import Link from "next/link";
import Image from "next/image";
import { Vitrine } from "@/components/Vitrine";
import { Divisor, TituloSecao } from "@/components/Ornamento";
import { listarProdutos, listarCategorias } from "@/lib/catalogo";
import { formatarPreco, temPreco } from "@/data/produtos";
import { LOJA, linkWhatsApp } from "@/data/loja";

const FOTO_CATEGORIA: Record<string, string> = {
  luminarias: "/produtos/luminaria-anjo.webp",
  bustos: "/produtos/sagrado-coracao-jesus-hero.webp",
  devocionais: "/produtos/presepio.webp",
};

const PASSOS = [
  {
    n: "01",
    t: "Modelagem",
    d: "A peça começa no modelo tridimensional. A dobra do manto, a pena da asa e a coroa de espinhos são ajustados até o relevo sair nítido.",
  },
  {
    n: "02",
    t: "Impressão",
    d: "A impressão só começa depois do pedido, camada por camada. Não há estoque parado: a encomenda é feita para você.",
  },
  {
    n: "03",
    t: "Acabamento",
    d: "Lixamento, montagem e conferência acontecem na mão. Pequenas variações de acabamento são naturais numa peça de ateliê.",
  },
  {
    n: "04",
    t: "Embalagem",
    d: "A peça segue protegida e é despachada de Maringá, no Paraná, para qualquer lugar do Brasil.",
  },
];

export default async function Home() {
  const [produtos, categorias] = await Promise.all([
    listarProdutos(),
    listarCategorias(),
  ]);

  const lista = Object.entries(categorias).map(([slug, c]) => ({
    slug,
    nome: c.nome,
    descricao: c.descricao,
  }));

  const evidencia = produtos.find((p) => p.destaque) ?? produtos[0];
  const pecaDoHero = produtos.find((p) =>
    p.imagens.some((img) => img.includes("sagrado-coracao-jesus")),
  );
  const nomeCategoria = (slug: string) =>
    categorias[slug as keyof typeof categorias]?.nome;

  return (
    <>
      <section className="bg-noite text-marfim">
        <div className="mx-auto grid max-w-6xl lg:min-h-[calc(100vh-4.5rem)] lg:grid-cols-2">
          <div className="relative order-1 min-h-[72vw] sm:min-h-[460px] lg:order-2 lg:min-h-full">
            <Image
              src="/produtos/sagrado-coracao-jesus-hero.webp"
              alt="Busto do Sagrado Coração de Jesus, em mármore com detalhes dourados"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-contain p-6 pb-16 sm:p-12 sm:pb-20"
              priority
            />
            <p className="absolute inset-x-0 bottom-0 px-6 py-4 text-center text-[0.68rem] tracking-[0.18em] text-marfim/60 uppercase">
              {pecaDoHero ? pecaDoHero.nome : "Busto do Sagrado Coração de Jesus"}
            </p>
          </div>

          <div className="order-2 flex flex-col justify-center px-5 py-12 sm:px-8 lg:order-1 lg:px-2 lg:py-20 lg:pr-12">
            <p className="rotulo text-marfim/60">Maringá · Sob encomenda</p>
            <h1 className="mt-5 font-display text-[clamp(3.1rem,8vw,5.6rem)] leading-[0.92] font-normal text-marfim">
              Arte sacra
              <span className="mt-1 block font-normal italic text-[#e7d7b0]">
                acabada à mão.
              </span>
            </h1>
            <p className="mt-6 max-w-md text-base leading-relaxed text-marfim/78 sm:text-lg">
              Bustos, devocionais, porta-terços, crucifixos, presépio, suporte
              para Bíblia e luminárias com base de LED. Modeladas em 3D e
              finalizadas peça por peça, em 4 a 7 dias úteis.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a href="#pecas" className="btn btn-claro">
                Ver as peças
              </a>
              {pecaDoHero ? (
                <Link href={`/produto/${pecaDoHero.slug}`} className="btn btn-linha-claro">
                  Ver esta peça
                </Link>
              ) : (
                <a
                  href={linkWhatsApp(
                    "Olá! Vim pelo site e gostaria de fazer uma encomenda.",
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-linha-claro"
                >
                  Falar no WhatsApp
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-pergaminho">
        <ul className="mx-auto grid max-w-6xl sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              r: "Sob encomenda",
              t: "Produção de 4 a 7 dias úteis, conforme a peça.",
            },
            {
              r: "Pagamento",
              t: `Pix ou cartão em até ${LOJA.parcelasMax}x sem juros.`,
            },
            {
              r: "Envio",
              t: `${LOJA.cidade} para todo o Brasil.`,
            },
            {
              r: "Atendimento",
              t: "Direto pelo WhatsApp, do pedido à entrega.",
            },
          ].map((item) => (
            <li
              key={item.r}
              className="border-t border-pergaminho px-5 py-6 first:border-t-0 sm:border-t-0 sm:px-6 lg:border-l lg:first:border-l-0"
            >
              <p className="rotulo text-liturgico-escuro">{item.r}</p>
              <p className="mt-2 text-sm leading-relaxed text-tinta">{item.t}</p>
            </li>
          ))}
        </ul>
      </section>

      {evidencia && (
        <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:py-24">
          <Link href={`/produto/${evidencia.slug}`} className="block bg-noite">
            {evidencia.imagens[0] && (
              <img
                src={evidencia.imagens[0]}
                alt={evidencia.nome}
                className="block h-auto w-full"
              />
            )}
          </Link>
          <div>
            <p className="rotulo text-liturgico-escuro">Em evidência</p>
            <h2 className="mt-3 font-display text-4xl leading-tight text-tinta sm:text-5xl">
              {evidencia.nome}
            </h2>
            <p className="mt-2 text-sm text-tinta-fraca">
              {nomeCategoria(evidencia.categoria)}
            </p>
            <p className="mt-5 max-w-md text-base leading-relaxed text-tinta-suave">
              {evidencia.resumo}
            </p>
            <p className="mt-6 text-2xl font-medium tabular-nums text-tinta">
              {temPreco(evidencia.preco) ? (
                formatarPreco(evidencia.preco)
              ) : (
                <span className="rotulo text-liturgico-escuro">Sob consulta</span>
              )}
            </p>
            <Link
              href={`/produto/${evidencia.slug}`}
              className="btn btn-solene mt-8"
            >
              Ver a peça
            </Link>
          </div>
        </section>
      )}

      <section id="pecas" className="scroll-mt-20 border-t border-pergaminho bg-marfim-puro">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
          <TituloSecao
            rotulo="A coleção"
            titulo="Peças para o altar e para a casa"
            texto="Todas feitas sob encomenda, uma a uma. Escolha pela categoria, pelo nome ou pelo preço."
          />
          <div className="mt-12">
            <Vitrine produtos={produtos} categorias={lista} />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
        <TituloSecao
          rotulo="O ofício"
          titulo="Do modelo à embalagem"
          texto="Cada encomenda percorre o mesmo caminho no ateliê, sem atalho e sem estoque."
        />
        <ol className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {PASSOS.map((passo) => (
            <li key={passo.n} className="border-t border-liturgico/50 pt-6">
              <span className="font-display text-4xl text-liturgico">{passo.n}</span>
              <h3 className="mt-4 font-display text-3xl text-tinta">{passo.t}</h3>
              <p className="mt-3 text-sm leading-relaxed text-tinta-suave">
                {passo.d}
              </p>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-noite text-marfim">
        <div className="mx-auto grid max-w-6xl lg:grid-cols-2">
          <div className="relative min-h-[80vw] sm:min-h-[520px] lg:min-h-full">
            <Image
              src="/produtos/colecao-completa.webp"
              alt="Prateleira com bustos, imagens, crucifixos, presépio e luminárias do ateliê"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-contain p-4 sm:p-8"
            />
          </div>
          <div className="flex flex-col justify-center px-5 py-14 sm:px-10 lg:py-20">
            <TituloSecao
              claro
              rotulo="Para presentear e para rezar"
              titulo="Um cantinho de fé, ou um presente com sentido."
              texto="As mesmas peças servem ao oratório da casa e à mesa de quem se quer presentear. Luminárias com base de LED, bustos de altar e devocionais de mão."
            />
            <ul className="mt-10 space-y-4 text-sm leading-relaxed text-marfim/75">
              <li>
                Frete grátis em pedidos a partir de{" "}
                {formatarPreco(LOJA.freteGratisAcima)}.
              </li>
              <li>Pix ou cartão, na página segura de pagamento.</li>
              <li>{LOJA.cidade}, com entrega para todo o Brasil.</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
        <TituloSecao
          rotulo="Curadoria"
          titulo="Presente, oratório, luz"
          texto="Três caminhos pela coleção, conforme o lugar que a peça vai ocupar."
        />
        <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {lista.map((c) => {
            const foto =
              FOTO_CATEGORIA[c.slug] ??
              produtos.find((p) => p.categoria === c.slug)?.imagens[0] ??
              "/produtos/colecao-completa.webp";
            return (
              <Link key={c.slug} href={`/loja/${c.slug}`} className="group block">
                <div className="relative aspect-[4/5] bg-noite">
                  <Image
                    src={foto}
                    alt=""
                    fill
                    sizes="(max-width: 640px) 100vw, 33vw"
                    className="object-contain p-4"
                  />
                </div>
                <h3 className="mt-4 font-display text-3xl text-tinta transition-colors group-hover:text-liturgico-escuro">
                  {c.nome}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-tinta-suave">
                  {c.descricao}
                </p>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6 lg:py-28">
        <Divisor />
        <h2 className="mt-10 font-display text-4xl leading-tight text-tinta sm:text-5xl">
          Quer uma peça personalizada?
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-tinta-suave">
          Fazemos lembrancinhas em quantidade para batizado, casamento, primeira
          comunhão e crisma — e também o santo de devoção da sua família.
        </p>
        <a
          href={linkWhatsApp(
            "Olá! Gostaria de um orçamento para uma encomenda personalizada.",
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-solene mt-8"
        >
          Pedir orçamento no WhatsApp
        </a>
        <p className="mt-5 text-sm text-tinta-fraca">{LOJA.cidade}</p>
      </section>
    </>
  );
}
