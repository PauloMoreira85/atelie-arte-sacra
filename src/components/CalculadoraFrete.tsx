"use client";

import { useState } from "react";
import { useCarrinho, type FreteEscolhido } from "@/lib/carrinho";
import { formatarPreco } from "@/data/produtos";
import { LOJA, linkWhatsApp } from "@/data/loja";

type Opcao = Omit<FreteEscolhido, "estimado" | "cep">;

const mascaraCep = (v: string) => {
  const d = v.replace(/\D/g, "").slice(0, 8);
  return d.length > 5 ? `${d.slice(0, 5)}-${d.slice(5)}` : d;
};

export function CalculadoraFrete() {
  const { linhas, subtotal, freteEscolhido, definirFrete } = useCarrinho();

  const [cep, setCep] = useState("");
  const [opcoes, setOpcoes] = useState<Opcao[] | null>(null);
  const [estimado, setEstimado] = useState(false);
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState<string | null>(null);
  const [pedirWhatsApp, setPedirWhatsApp] = useState(false);

  const temFreteGratis = subtotal >= LOJA.freteGratisAcima;

  async function calcular(evento: React.FormEvent) {
    evento.preventDefault();
    setErro(null);

    const digitos = cep.replace(/\D/g, "");
    if (digitos.length !== 8) {
      setErro("Digite um CEP com 8 dígitos.");
      return;
    }

    setCarregando(true);
    setOpcoes(null);

    try {
      const resposta = await fetch("/api/frete", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          cep: digitos,
          itens: linhas.map((l) => ({
            slug: l.slug,
            quantidade: l.quantidade,
          })),
        }),
      });

      const dados = await resposta.json();

      if (!resposta.ok) {
        setErro(dados?.erro ?? "Não foi possível calcular o frete.");
        setPedirWhatsApp(Boolean(dados?.combinarWhatsApp));
        return;
      }
      setPedirWhatsApp(false);

      setOpcoes(dados.opcoes);
      setEstimado(Boolean(dados.estimado));

      // Pré-seleciona a opção mais barata, que é a primeira da lista.
      const primeira: Opcao | undefined = dados.opcoes?.[0];
      if (primeira) {
        definirFrete({
          ...primeira,
          estimado: Boolean(dados.estimado),
          cep: digitos,
        });
      }
    } catch {
      setErro("Falha de conexão ao calcular o frete. Tente de novo.");
    } finally {
      setCarregando(false);
    }
  }

  return (
    <div>
      <p className="rotulo mb-3 text-liturgico-escuro">Entrega</p>

      {temFreteGratis ? (
        <p className="border border-pergaminho bg-alabastro p-3 text-sm text-tinta-suave">
          Seu pedido tem <strong className="text-tinta">frete grátis</strong>.
          O endereço de entrega é pedido na página de pagamento.
        </p>
      ) : (
        <>
          <form onSubmit={calcular} className="flex gap-2">
            <input
              value={cep}
              onChange={(e) => setCep(mascaraCep(e.target.value))}
              placeholder="Seu CEP"
              inputMode="numeric"
              autoComplete="postal-code"
              aria-label="CEP para calcular o frete"
              className="campo"
            />
            <button
              type="submit"
              disabled={carregando}
              className="btn btn-linha shrink-0 px-4"
            >
              {carregando ? "…" : "Calcular"}
            </button>
          </form>

          {erro && (
            <div className="mt-2" role="alert">
              <p className="text-sm text-red-900">{erro}</p>
              {pedirWhatsApp && (
                <a
                  href={linkWhatsApp(
                    `Olá! Queria comprar no site, mas o frete para o CEP ${cep} não calculou. Podem me ajudar?`,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-linha mt-3 px-4 text-xs"
                >
                  Combinar o frete no WhatsApp
                </a>
              )}
            </div>
          )}

          {opcoes && opcoes.length > 0 && (
            <ul className="mt-3 space-y-2">
              {opcoes.map((o) => {
                const ativa = freteEscolhido?.id === o.id;
                return (
                  <li key={o.id}>
                    <button
                      type="button"
                      onClick={() =>
                        definirFrete({
                          ...o,
                          estimado,
                          cep: cep.replace(/\D/g, ""),
                        })
                      }
                      aria-pressed={ativa}
                      className={`flex w-full items-center justify-between border px-3 py-2 text-left text-sm transition-colors ${
                        ativa
                          ? "border-noite bg-noite text-marfim"
                          : "border-pergaminho hover:border-liturgico"
                      }`}
                    >
                      <span>
                        {/*
                          A transportadora vem junto do serviço: ".Package
                          Centralizado" sozinho não diz nada ao cliente, e
                          agora cotamos Jadlog, Loggi e JeT além dos Correios.
                        */}
                        <span className={ativa ? "text-marfim" : "text-tinta"}>
                          {o.empresa ? `${o.empresa} ${o.nome}` : o.nome}
                        </span>
                        <span
                          className={`block text-xs ${ativa ? "text-marfim/70" : "text-tinta-fraca"}`}
                        >
                          {o.prazoDias} dias úteis após a produção
                        </span>
                      </span>
                      <span className="tabular-nums">
                        {formatarPreco(o.preco)}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}

          {!opcoes && !erro && (
            <p className="mt-2 text-xs text-tinta-fraca">
              Informe o CEP para ver o valor e o prazo da entrega.
            </p>
          )}
        </>
      )}
    </div>
  );
}
