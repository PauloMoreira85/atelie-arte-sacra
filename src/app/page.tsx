import { Destaques } from "@/components/Destaques";
import { Vitrine } from "@/components/Vitrine";
import { Faq } from "@/components/Faq";
import { Divisor, TituloSecao } from "@/components/Ornamento";
import { listarProdutos, listarCategorias } from "@/lib/catalogo";
import { formatarPreco } from "@/data/produtos";
import { LOJA, linkWhatsApp } from "@/data/loja";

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

  const destaques = ["sagrada-familia", "sao-miguel-arcanjo", "anjo-luminaria", "nossa-senhora-aparecida"]
    .flatMap(slug => {
      const p = produtos.find(produto => produto.slug === slug);
      return p?.imagens[0] ? [{ slug, nome: p.nome, foto: p.imagens[0], altura: p.medidas.altura, peso: p.pesoTexto }] : [];
    });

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
      <Destaques pecas={destaques} />

      <section id="pecas" className="scroll-mt-28">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-16">
          <h2 className="mb-7 font-display text-4xl text-tinta sm:text-5xl">Nossa coleção</h2>
          <Vitrine produtos={produtos} categorias={lista} />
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
