import type { Metadata } from "next";
import Image from "next/image";
import { LOJA, linkWhatsApp } from "@/data/loja";
import { Divisor } from "@/components/Ornamento";

export const metadata: Metadata = {
  title: "O ateliê",
  description:
    "Como nascem as peças do Ateliê Arte Sacra: modelagem, impressão 3D e acabamento à mão.",
};

export default function SobrePage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:py-20">
      <Image
        src="/marca/logo.webp"
        alt={LOJA.nome}
        width={260}
        height={260}
        className="mx-auto mb-10 w-44"
      />

      <p className="rotulo text-center text-liturgico-escuro">O ateliê</p>
      <h1 className="mt-3 text-center font-display text-5xl text-tinta sm:text-6xl">
        Peças de fé, feitas uma a uma
      </h1>

      <div className="mt-10 space-y-5 text-[17px] leading-relaxed text-tinta-suave">
        <p>
          O Ateliê Arte Sacra nasceu do encontro entre a tecnologia da impressão
          3D e uma tradição muito mais antiga: a de representar em imagem aquilo
          que a gente carrega na fé.
        </p>
        <p>
          Cada peça começa como um modelo tridimensional, ajustado camada por
          camada até que os detalhes — a dobra de um manto, a pena de uma asa, a
          coroa de espinhos — saiam nítidos na impressão. Depois vem a parte que
          nenhuma máquina faz sozinha: o lixamento, a montagem e a conferência,
          peça por peça, na mão.
        </p>
        <p>
          Não trabalhamos com estoque parado. Sua peça começa a ser impressa
          depois que você faz o pedido, e é por isso que cada encomenda leva
          alguns dias até sair daqui. É também por isso que conseguimos fazer
          variações de acabamento e encomendas personalizadas sem complicação.
        </p>
      </div>

      <div className="my-14">
        <Divisor />
      </div>

      <section>
        <h2 className="font-display text-4xl text-tinta">
          Encomendas em quantidade
        </h2>
        <p className="mt-4 leading-relaxed text-tinta-suave">
          Fazemos lembrancinhas para batizado, primeira comunhão, crisma e
          casamento, com preço especial a partir de 20 unidades. Se a sua
          paróquia ou família tem uma devoção específica, fale com a gente: na
          maioria dos casos conseguimos modelar a peça.
        </p>
        <a
          href={linkWhatsApp("Olá! Gostaria de falar sobre uma encomenda.")}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-solene mt-8"
        >
          Falar no WhatsApp
        </a>
        <p className="mt-4 text-sm text-tinta-fraca">{LOJA.cidade}</p>
      </section>

      <div className="my-14">
        <Divisor />
      </div>

      <section>
        <h2 className="font-display text-4xl text-tinta">Cuidados com a peça</h2>
        <ul className="mt-6 space-y-4 leading-relaxed text-tinta-suave">
          <li className="border-t border-pergaminho pt-4">
            Limpe com pano seco ou levemente úmido. Não use álcool, acetona ou
            produtos abrasivos no acabamento metálico.
          </li>
          <li className="border-t border-pergaminho pt-4">
            Evite deixar a peça dentro do carro fechado ou sob sol direto e
            forte por muitas horas.
          </li>
          <li className="border-t border-pergaminho pt-4">
            Nas luminárias, use apenas a base LED que acompanha o produto. Ela
            não esquenta e é segura para deixar ligada à noite.
          </li>
        </ul>
      </section>
    </article>
  );
}
