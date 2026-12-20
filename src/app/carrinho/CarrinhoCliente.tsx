"use client";

import { precoPrimeiraCompra } from "@/lib/desconto";
import { FotoProduto as Image } from "@/components/FotoProduto";
import Link from "next/link";
import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { useCarrinho } from "@/lib/carrinho";
import { formatarPreco, temPreco } from "@/data/produtos";
import { imagemCard } from "@/components/CardProduto";
import { LOJA, linkWhatsApp } from "@/data/loja";
import { CalculadoraFrete } from "@/components/CalculadoraFrete";
import {
  guardarPedidoAberto,
  iniciarCheckout,
  itemDoProduto,
  lerOrigem,
} from "@/lib/rastreamento";

type Cliente = {
  nome: string;
  email: string;
  telefone: string;
  cpfCnpj: string;
};

const VAZIO: Cliente = { nome: "", email: "", telefone: "", cpfCnpj: "" };

/** (11) 98765-4321 */
function mascaraTelefone(v: string) {
  const d = v.replace(/\D/g, "").slice(0, 11);
  if (d.length <= 2) return d;
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length <= 10)
    return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}

/** 123.456.789-09 ou 12.345.678/0001-95 */
function mascaraDocumento(v: string) {
  const d = v.replace(/\D/g, "").slice(0, 14);
  if (d.length <= 11) {
    return d
      .replace(/(\d{3})(\d)/, "$1.$2")
      .replace(/(\d{3})(\d)/, "$1.$2")
      .replace(/(\d{3})(\d{1,2})$/, "$1-$2");
  }
  return d
    .replace(/(\d{2})(\d)/, "$1.$2")
    .replace(/(\d{3})(\d)/, "$1.$2")
    .replace(/(\d{3})(\d)/, "$1/$2")
    .replace(/(\d{4})(\d{1,2})$/, "$1-$2");
}

export function CarrinhoCliente() {
  const {
    linhas,
    subtotal,
    frete,
    total,
    carregado,
    freteEscolhido,
    mudarQuantidade,
    remover,
  } = useCarrinho();

  const parametros = useSearchParams();
  const statusRetorno = parametros.get("status");

  const [cliente, setCliente] = useState<Cliente>(VAZIO);
  const [enviando, setEnviando] = useState(false);
  const [erro, setErro] = useState<string | null>(null);

  const [codigo, setCodigo] = useState("");
  const [cupom, setCupom] = useState("");
  const [validando, setValidando] = useState(false);
  const [erroCupom, setErroCupom] = useState("");
  const desconto = cupom ? linhas.reduce((soma, l) =>
    soma + (l.produto.preco - precoPrimeiraCompra(l.produto.preco)) * l.quantidade, 0) : 0;
  const aPagar = total - desconto;

  async function aplicarCupom(evento: React.FormEvent) {
    evento.preventDefault();
    if (validando || enviando) return;
    setErro(null);
    setErroCupom("");
    if (cupom) {
      setCupom("");
      setCodigo("");
      return;
    }
    setValidando(true);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ cupom: codigo, validarCupom: true }),
      });
      const dados = await res.json();
      if (res.ok && dados.cupom) setCupom(dados.cupom);
      else setErroCupom(dados.erro || "Confira o cupom.");
    } catch {
      setErroCupom("Não foi possível conferir o código. Tente novamente.");
    } finally {
      setValidando(false);
    }
  }

  const campo = (chave: keyof Cliente) => (valor: string) =>
    setCliente((c) => ({ ...c, [chave]: valor }));

  // Acima do limite o frete é grátis e o CEP não é necessário aqui — ele é
  // pedido na página de pagamento.
  const precisaCalcularFrete =
    subtotal < LOJA.freteGratisAcima && !freteEscolhido;

  async function finalizar(evento: React.FormEvent) {
    evento.preventDefault();

    if (linhas.some((l) => !temPreco(l.produto.preco))) {
      setErro(
        "Há uma peça sob consulta no carrinho. Combine o valor pelo WhatsApp antes de pagar.",
      );
      return;
    }

    if (validando || enviando) return;
    if (codigo.trim() && !cupom) {
      setErro("Aplique o cupom ou limpe o campo para continuar.");
      return;
    }
    if (precisaCalcularFrete) {
      setErro("Calcule o frete antes de finalizar o pedido.");
      return;
    }

    setErro(null);
    setEnviando(true);

    const itensRastreados = linhas.map((l) =>
      itemDoProduto(cupom ? { ...l.produto, preco: precoPrimeiraCompra(l.produto.preco) } : l.produto, l.quantidade, l.acabamento),
    );
    iniciarCheckout(itensRastreados, aPagar);

    try {
      const resposta = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          itens: linhas.map((l) => ({
            slug: l.slug,
            acabamento: l.acabamento,
            quantidade: l.quantidade,
          })),
          cupom,
          cliente,
          frete: freteEscolhido
            ? { cep: freteEscolhido.cep, servicoId: freteEscolhido.id }
            : undefined,
          // De qual anúncio/campanha o cliente veio, para ligar a venda à
          // origem. Não interfere no pedido.
          origem: lerOrigem() ?? undefined,
        }),
      });

      const dados = await resposta.json();

      if (!resposta.ok) {
        setErro(dados?.erro ?? "Não foi possível abrir o pagamento.");
        setEnviando(false);
        return;
      }

      // Retrato do pedido para a página de retorno disparar a compra com o
      // valor certo (ela só recebe a referência na URL). O valor vem do
      // servidor, que recotou o frete.
      if (dados.referencia) {
        guardarPedidoAberto(dados.referencia, {
          itens: itensRastreados,
          valor: Number(dados.valor) > 0 ? Math.round(dados.valor * 100) : aPagar,
          frete: Number(dados.frete) >= 0 ? Math.round(dados.frete * 100) : frete,
        });
      }

      // O carrinho só é limpo depois do pagamento confirmado (na página de
      // retorno), para o cliente não perder os itens se desistir no checkout.
      window.location.href = dados.link;
    } catch {
      setErro(
        "Falha de conexão. Verifique sua internet e tente de novo, ou finalize pelo WhatsApp.",
      );
      setEnviando(false);
    }
  }

  // Evita piscar "carrinho vazio" antes de ler o localStorage.
  if (!carregado) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
        <p className="text-tinta-fraca">Carregando…</p>
      </div>
    );
  }

  if (linhas.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-24 text-center sm:px-6">
        <h1 className="font-display text-5xl text-tinta">
          Seu carrinho está vazio
        </h1>
        {statusRetorno === "cancelado" && (
          <p className="mt-4 text-tinta-suave">
            O pagamento foi cancelado. Você pode montar o pedido de novo quando
            quiser.
          </p>
        )}
        <Link href="/loja" className="btn btn-solene mt-8">
          Ver as peças
        </Link>
      </div>
    );
  }

  const resumoWhatsApp = [
    "Olá! Quero fechar este pedido:",
    "",
    ...linhas.map(
      (l) =>
        `• ${l.quantidade}x ${l.produto.nome} (${l.acabamento}) — ${formatarPreco(l.subtotal)}`,
    ),
    "",
    `Total: ${formatarPreco(total)}`,
  ].join("\n");

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <p className="rotulo text-liturgico-escuro">Pedido</p>
      <h1 className="mt-3 mb-10 font-display text-5xl text-tinta">Seu carrinho</h1>

      {statusRetorno === "expirado" && (
        <p className="mb-8 border border-pergaminho bg-alabastro p-4 text-sm text-tinta-suave">
          O prazo do pagamento anterior expirou. Seus itens continuam aqui —
          é só finalizar de novo.
        </p>
      )}
      {statusRetorno === "cancelado" && (
        <p className="mb-8 border border-pergaminho bg-alabastro p-4 text-sm text-tinta-suave">
          Pagamento cancelado. Seus itens continuam no carrinho.
        </p>
      )}

      <div className="grid gap-12 lg:grid-cols-[1fr_380px]">
        {/* Itens */}
        <ul className="space-y-4">
          {linhas.map((linha) => (
            <li
              key={`${linha.slug}-${linha.acabamento}`}
              className="flex gap-4 border border-pergaminho bg-marfim-puro p-4"
            >
              <Link
                href={`/produto/${linha.slug}`}
                className="foto-carrinho relative h-24 w-24 shrink-0 overflow-hidden"
              >
                {linha.produto.imagens[0] && (
                  <Image
                    src={imagemCard(linha.produto.imagens[0])}
                    alt={linha.produto.nome}
                    fill
                    sizes="96px"
                    className="object-contain p-1"
                  />
                )}
              </Link>

              <div className="flex min-w-0 flex-1 flex-col">
                <Link
                  href={`/produto/${linha.slug}`}
                  className="font-display text-2xl leading-tight text-tinta hover:text-liturgico-escuro"
                >
                  {linha.produto.nome}
                </Link>
                <p className="text-sm text-tinta-fraca">{linha.acabamento}</p>

                <div className="mt-auto flex flex-wrap items-center gap-4 pt-3">
                  <div className="flex items-center border border-pergaminho">
                    <button
                      type="button"
                      onClick={() =>
                        mudarQuantidade(
                          linha.slug,
                          linha.acabamento,
                          linha.quantidade - 1,
                        )
                      }
                      className="px-3 py-1 text-tinta-suave hover:text-tinta"
                      aria-label={`Diminuir ${linha.produto.nome}`}
                    >
                      −
                    </button>
                    <span className="w-8 text-center text-sm text-tinta">
                      {linha.quantidade}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        mudarQuantidade(
                          linha.slug,
                          linha.acabamento,
                          linha.quantidade + 1,
                        )
                      }
                      className="px-3 py-1 text-tinta-suave hover:text-tinta"
                      aria-label={`Aumentar ${linha.produto.nome}`}
                    >
                      +
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => remover(linha.slug, linha.acabamento)}
                    className="text-xs text-tinta-fraca underline underline-offset-4 hover:text-liturgico-escuro"
                  >
                    Remover
                  </button>

                  <span className="ml-auto font-medium tabular-nums text-tinta">
                    {temPreco(linha.produto.preco)
                      ? formatarPreco(linha.subtotal)
                      : "Sob consulta"}
                  </span>
                </div>
              </div>
            </li>
          ))}
        </ul>

        {/* Resumo + dados */}
        <aside className="h-fit border border-pergaminho bg-marfim-puro p-6">
          <h2 className="font-display text-3xl text-tinta">Resumo</h2>

          <dl className="mt-5 space-y-2 text-sm">
            <div className="flex justify-between gap-4">
              <dt className="text-tinta-fraca">Subtotal</dt>
              <dd className="tabular-nums text-tinta">{formatarPreco(subtotal)}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-tinta-fraca">
                Frete
                {freteEscolhido && frete > 0 && (
                  <span className="block text-xs">
                    {freteEscolhido.empresa
                      ? `${freteEscolhido.empresa} ${freteEscolhido.nome}`
                      : freteEscolhido.nome}
                  </span>
                )}
              </dt>
              <dd className="text-tinta">
                {precisaCalcularFrete
                  ? "calcule abaixo"
                  : frete === 0
                    ? "Grátis"
                    : formatarPreco(frete)}
              </dd>
            </div>
          </dl>

          {frete > 0 && (
            <p className="mt-3 text-xs text-tinta-fraca">
              Faltam {formatarPreco(LOJA.freteGratisAcima - subtotal)} para o
              frete grátis.
            </p>
          )}

          <div className="my-5 filete-ouro" />

          <CalculadoraFrete />

          <form onSubmit={aplicarCupom} className="mt-5 space-y-2">
            <label htmlFor="cupom" className="text-sm text-tinta">Cupom de desconto</label>
            <div className="flex gap-2">
              <input id="cupom" maxLength={32} autoComplete="off" placeholder="Digite o código"
                className="min-w-0 flex-1 border border-pergaminho bg-marfim-puro px-3 py-2 text-base uppercase text-tinta placeholder:normal-case focus:outline-ouro"
                value={codigo} disabled={validando || enviando || !!cupom}
                onChange={e => { setCodigo(e.target.value.toUpperCase()); setErroCupom(""); setErro(null); }} />
              <button type="submit" disabled={validando || enviando || !codigo.trim()}
                className="bg-vinho px-4 text-sm text-marfim disabled:opacity-50">
                {validando ? "Validando…" : cupom ? "Remover" : "Aplicar"}
              </button>
            </div>
            {erroCupom && <p role="alert" className="text-sm text-red-800">{erroCupom}</p>}
            {cupom && <div role="status">
              <p className="flex justify-between text-sm text-vinho">
                <span>{cupom} · 20% nas peças</span><span>− {formatarPreco(desconto)}</span>
              </p>
              <p className="mt-1 text-xs text-tinta-suave">Somente na primeira compra. Vamos conferir o CPF ou CNPJ antes do pagamento.</p>
            </div>}
          </form>

          <div className="my-5 filete-ouro" />

          <div className="flex items-baseline justify-between">
            <span className="text-tinta">Total</span>
            <span className="text-2xl font-medium tabular-nums text-tinta">
              {precisaCalcularFrete ||
              linhas.some((l) => !temPreco(l.produto.preco))
                ? "—"
                : formatarPreco(aPagar)}
            </span>
          </div>

          <form onSubmit={finalizar} className="mt-7 space-y-3">
            <p className="rotulo text-liturgico-escuro">Seus dados</p>

            <Campo
              rotulo="Nome completo"
              valor={cliente.nome}
              aoMudar={campo("nome")}
              autoComplete="name"
            />
            <Campo
              rotulo="E-mail"
              tipo="email"
              valor={cliente.email}
              aoMudar={campo("email")}
              autoComplete="email"
            />
            <Campo
              rotulo="Telefone"
              tipo="tel"
              valor={cliente.telefone}
              aoMudar={(v) => campo("telefone")(mascaraTelefone(v))}
              autoComplete="tel"
              placeholder="(11) 98765-4321"
            />
            <Campo
              rotulo="CPF ou CNPJ"
              valor={cliente.cpfCnpj}
              aoMudar={(v) => campo("cpfCnpj")(mascaraDocumento(v))}
              placeholder="000.000.000-00"
            />

            <p className="pt-1 text-xs leading-relaxed text-tinta-fraca">
              O endereço de entrega é pedido na etapa seguinte, na página segura
              de pagamento.
            </p>

            {erro && (
              <p
                className="border border-red-800/25 bg-red-50 p-3 text-sm text-red-900"
                role="alert"
              >
                {erro}
              </p>
            )}

            <button
              type="submit"
              disabled={
                enviando || validando ||
                precisaCalcularFrete ||
                linhas.some((l) => !temPreco(l.produto.preco))
              }
              className="btn btn-solene w-full"
            >
              {enviando
                ? "Abrindo pagamento…"
                : linhas.some((l) => !temPreco(l.produto.preco))
                  ? "Peça sob consulta"
                  : precisaCalcularFrete
                    ? "Calcule o frete acima"
                    : "Ir para o pagamento"}
            </button>
          </form>

          <p className="mt-4 text-center text-xs text-tinta-fraca">
            Pix ou cartão em até {LOJA.parcelasMax}x sem juros.
          </p>

          <div className="my-5 filete-ouro" />

          <a
            href={linkWhatsApp(resumoWhatsApp)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-linha w-full"
          >
            Prefiro fechar pelo WhatsApp
          </a>
        </aside>
      </div>
    </div>
  );
}

function Campo({
  rotulo,
  valor,
  aoMudar,
  tipo = "text",
  autoComplete,
  placeholder,
}: {
  rotulo: string;
  valor: string;
  aoMudar: (v: string) => void;
  tipo?: string;
  autoComplete?: string;
  placeholder?: string;
}) {
  return (
    <label className="block">
      <span className="mb-1 block text-xs text-tinta-fraca">{rotulo}</span>
      <input
        type={tipo}
        value={valor}
        onChange={(e) => aoMudar(e.target.value)}
        required
        autoComplete={autoComplete}
        placeholder={placeholder}
        className="campo"
      />
    </label>
  );
}
