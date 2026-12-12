import Link from "next/link";
import Image from "next/image";
import { Vitrine } from "@/components/Vitrine";
import { Faq } from "@/components/Faq";
import { Divisor, Moldura, TituloSecao } from "@/components/Ornamento";
import { listarProdutos, listarCategorias } from "@/lib/catalogo";
import { formatarPreco, temPreco } from "@/data/produtos";
import { LOJA, linkWhatsApp } from "@/data/loja";

const FOTO_CATEGORIA: Record<string, string> = {
  luminarias: "/produtos/catalogo/luminaria-de-anjo.webp",
  bustos: "/produtos/catalogo/busto-de-jesus-com-coroa-de-espinhos.webp",
  devocionais: "/produtos/catalogo/presepio.webp",
};

const PASSOS = [
  {
    n: "I",
    t: "Modelagem sacra",
    d: "A peça começa no modelo tridimensional. A dobra do manto, a pena da asa e a coroa de espinhos são ajustados até o relevo sair nítido.",
  },
  {
    n: "II",
    t: "Impressão de precisão",
    d: "A impressão só começa depois do pedido, camada por camada. Não há estoque parado: a encomenda é feita para você.",
  },
  {
    n: "III",
    t: "Acabamento manual, peça por peça",
    d: "Lixamento, montagem e conferência acontecem na mão. Pequenas variações de acabamento são naturais numa peça de ateliê.",
  },
  {
    n: "IV",
    t: "Embalagem segura e envio",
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

  const perguntas = [
    {
      pergunta: "Em quanto tempo a peça fica pronta?",
      resposta:
        "Cada peça é feita sob encomenda, depois do pedido. O prazo de produção fica entre 4 e 7 dias úteis, conforme a peça, e só então ela segue para o envio.",
    },
    {
      pergunta: "De que material é e como é o acabamento?",
      resposta:
        "A peça é modelada e impressa em 3D, camada por camada. O acabamento — lixamento, montagem e conferência — é feito à mão. Por isso pequenas variações são naturais: é o que distingue uma peça de ateliê.",
    },
    {
      pergunta: "Como funcionam as luminárias?",
      resposta:
        "As luminárias acompanham base de LED, com alimentação USB. Use apenas a base que vem com a peça: ela não esquenta e foi pensada para permanecer acesa.",
    },
    {
      pergunta: "A embalagem aguenta o envio?",
      resposta:
        "Sim. A peça segue protegida, em embalagem dimensionada ao tamanho dela, despachada de Maringá, no Paraná, para qualquer lugar do Brasil.",
    },
    {
      pergunta: "Quais são as formas de pagamento e o frete?",
      resposta: `Pix ou cartão em até ${LOJA.parcelasMax}x sem juros, na página segura de pagamento. ${LOJA.cidade} para todo o Brasil, com frete grátis em pedidos a partir de ${formatarPreco(LOJA.freteGratisAcima)}.`,
    },
  ];

  return (
    <>
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:py-20">
        <div className="order-2 lg:order-1">
          <p className="rotulo text-vinho">Maringá · Sob encomenda</p>
          <h1 className="mt-4 font-display text-[clamp(3.3rem,7vw,5.8rem)] leading-[0.92] text-tinta">
            Arte sacra
            <span className="mt-1 block italic text-vinho">acabada à mão.</span>
          </h1>
          <p className="mt-6 max-w-md text-base leading-relaxed text-tinta-suave sm:text-lg">
            Bustos, devocionais, porta-terços, crucifixos, presépio, suporte
            para Bíblia e luminárias com base de LED. Modeladas em 3D e
            finalizadas peça por peça, em 4 a 7 dias úteis.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#pecas" className="btn btn-solene">
              Explorar a coleção
            </a>
            <a
              href={linkWhatsApp(
                "Olá! Vim pelo site e gostaria de fazer uma encomenda.",
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-linha"
            >
              Encomendar pelo WhatsApp
            </a>
          </div>
        </div>

        <div className="order-1 lg:order-2">
          <Moldura arco nicho>
            <div className="relative aspect-[4/5]">
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "radial-gradient(ellipse at 50% 42%, rgba(213,177,106,0.45), transparent 58%)",
                }}
              />
              <Image
                src="/produtos/sagrado-coracao-jesus-hero.webp"
                alt="Busto do Sagrado Coração de Jesus, em mármore com detalhes dourados"
                fill
                sizes="(max-width: 1024px) 100vw, 46vw"
                className="object-contain p-3 sm:p-6"
                priority
              />
            </div>
          </Moldura>
          <p className="mt-4 text-center font-[family-name:var(--font-cinzel)] text-[0.62rem] tracking-[0.22em] text-[#8c6523] uppercase">
            {pecaDoHero ? pecaDoHero.nome : "Busto do Sagrado Coração de Jesus"}
          </p>
        </div>
      </section>

      <section className="border-y border-[#e0d0b8] bg-[#fffdf8]/55">
        <ul className="mx-auto grid max-w-6xl sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["Sob encomenda", "Produção de 4 a 7 dias úteis, conforme a peça."],
            ["Pagamento", `Pix ou cartão em até ${LOJA.parcelasMax}x sem juros.`],
            ["Envio", `${LOJA.cidade} para todo o Brasil.`],
            ["Ateliê", "Atendimento direto pelo WhatsApp."],
          ].map(([rotulo, texto]) => (
            <li
              key={rotulo}
              className="border-t border-[#e0d0b8] px-5 py-6 first:border-t-0 sm:border-t-0 lg:border-l lg:first:border-l-0"
            >
              <p className="rotulo text-[#8c6523]">{rotulo}</p>
              <p className="mt-2 text-sm leading-relaxed text-tinta">{texto}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
        <TituloSecao
          centro
          rotulo="As linhas do ateliê"
          titulo="Três portais para a coleção"
          texto="Luminárias, bustos e devocionais. Escolha a linha e veja as peças daquela devoção."
        />
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {lista.map((c) => {
            const foto =
              FOTO_CATEGORIA[c.slug] ??
              produtos.find((p) => p.categoria === c.slug)?.imagens[0] ??
              "/produtos/colecao-completa.webp";
            return (
              <Link key={c.slug} href={`/loja/${c.slug}`} className="group block">
                <Moldura arco>
                  <div className="relative aspect-[2/3]">
                    <Image
                      src={foto}
                      alt=""
                      fill
                      sizes="(max-width: 640px) 100vw, 33vw"
                      className="object-contain p-3"
                    />
                  </div>
                </Moldura>
                <h3 className="mt-5 text-center font-display text-3xl text-tinta group-hover:text-vinho">
                  {c.nome}
                </h3>
                <p className="mx-auto mt-2 max-w-xs text-center text-sm leading-relaxed text-tinta-suave">
                  {c.descricao}
                </p>
              </Link>
            );
          })}
        </div>
      </section>

      {evidencia && (
        <section id="evidencia" className="banda-vinho">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:py-20">
            <Moldura>
              <div className="relative aspect-[2/3] bg-[#f6f0e6]">
                {evidencia.imagens[0] && (
                  <Image
                    src={evidencia.imagens[0]}
                    alt={evidencia.nome}
                    fill
                    sizes="(max-width: 1024px) 100vw, 46vw"
                    className="object-contain p-4"
                  />
                )}
              </div>
            </Moldura>
            <div>
              <p className="rotulo text-[#d5b16a]">Obra em evidência</p>
              <h2 className="mt-3 font-display text-4xl text-[#faf6ee] sm:text-6xl">
                {evidencia.nome}
              </h2>
              <p className="mt-2 font-[family-name:var(--font-cinzel)] text-[0.68rem] tracking-[0.18em] text-[#d5b16a] uppercase">
                {nomeCategoria(evidencia.categoria)}
              </p>
              <p className="mt-5 max-w-md text-base leading-relaxed text-[#faf6ee]/78">
                {evidencia.resumo}
              </p>
              <p className="mt-6 text-3xl font-medium tabular-nums text-[#faf6ee]">
                {temPreco(evidencia.preco) ? (
                  formatarPreco(evidencia.preco)
                ) : (
                  <span className="rotulo text-[#d5b16a]">Sob consulta</span>
                )}
              </p>
              <Link href={`/produto/${evidencia.slug}`} className="btn btn-claro mt-8">
                Ver esta peça
              </Link>
            </div>
          </div>
        </section>
      )}

      <section id="pecas" className="scroll-mt-28">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
          <TituloSecao
            rotulo="Vitrine"
            titulo="A coleção inteira"
            texto="Todas feitas sob encomenda, uma a uma. Filtre pela linha, busque pelo nome ou ordene pelo preço."
          />
          <div className="mt-12">
            <Vitrine produtos={produtos} categorias={lista} />
          </div>
        </div>
      </section>

      <section className="border-t border-[#e0d0b8] bg-[#fffdf8]/50">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
          <TituloSecao
            rotulo="O ofício"
            titulo="Como nasce cada peça"
            texto="Do modelo à embalagem, o mesmo caminho, sem atalho e sem estoque."
          />
          <ol className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {PASSOS.map((passo) => (
              <li key={passo.n}>
                <span className="medalhao">{passo.n}</span>
                <h3 className="mt-5 font-display text-3xl text-tinta">{passo.t}</h3>
                <p className="mt-3 text-sm leading-relaxed text-tinta-suave">
                  {passo.d}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:py-24">
        <TituloSecao
          rotulo="Antes de encomendar"
          titulo="Dúvidas frequentes"
          texto="O que quem compra arte sacra sob encomenda costuma querer saber, com as respostas do ateliê."
        />
        <div className="mt-10">
          <Faq itens={perguntas} />
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 pb-20 text-center sm:px-6">
        <Divisor />
        <h2 className="mt-10 font-display text-4xl text-tinta sm:text-5xl">
          Quer uma peça personalizada?
        </h2>
        <p className="mx-auto mt-5 max-w-xl leading-relaxed text-tinta-suave">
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
