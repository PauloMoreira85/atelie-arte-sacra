"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { useCarrinho } from "@/lib/carrinho";
import { LOJA, linkWhatsApp } from "@/data/loja";
import { registrarCompra } from "@/lib/rastreamento";
import { Estrela } from "@/components/Ornamento";

export function ConfirmacaoCliente() {
  const { limpar, carregado } = useCarrinho();
  const referencia = useSearchParams().get("ref");

  // O cliente voltou da Asaas pela successUrl: o pedido saiu, então o
  // carrinho pode ser esvaziado.
  useEffect(() => {
    if (carregado) limpar();
  }, [carregado, limpar]);

  // A Asaas só manda para cá depois do Pix pago ou do cartão aprovado.
  // registrarCompra ignora referência desconhecida ou já contada, então
  // recarregar a página não duplica a venda.
  useEffect(() => {
    if (referencia) registrarCompra(referencia);
  }, [referencia]);

  return (
    <div className="mx-auto max-w-2xl px-4 py-24 text-center sm:px-6">
      <Estrela className="mx-auto mb-8 h-6 w-6 text-liturgico" />

      <h1 className="font-display text-5xl text-tinta">Pedido recebido</h1>

      <p className="mt-5 leading-relaxed text-tinta-suave">
        Obrigado pela confiança. Assim que o pagamento for compensado, sua peça
        entra na fila de produção — e a gente te avisa por e-mail e WhatsApp em
        cada etapa.
      </p>

      {referencia && (
        <p className="mt-6 text-sm text-tinta-fraca">
          Número do pedido:{" "}
          <span className="text-tinta">{referencia}</span>
          <br />
          Guarde este número para falar com a gente.
        </p>
      )}

      <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <Link href="/loja" className="btn btn-solene">
          Continuar vendo as peças
        </Link>
        <a
          href={linkWhatsApp(
            referencia
              ? `Olá! Acabei de fazer o pedido ${referencia} pelo site.`
              : "Olá! Acabei de fazer um pedido pelo site.",
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-linha"
        >
          Falar no WhatsApp
        </a>
      </div>

      <p className="mt-8 text-xs text-tinta-fraca">Dúvidas? {LOJA.email}</p>
    </div>
  );
}
