"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { usePathname } from "next/navigation";
import { useCarrinho } from "@/lib/carrinho";
import { LOJA, linkWhatsApp } from "@/data/loja";
import { formatarPreco } from "@/data/produtos";

export type ItemNav = { href: string; rotulo: string };

export function Cabecalho({ categorias }: { categorias: ItemNav[] }) {
  const [aberto, setAberto] = useState(false);
  const { quantidadeTotal, carregado } = useCarrinho();
  const rota = usePathname();

  const links: ItemNav[] = [
    { href: "/", rotulo: "Início" },
    { href: "/loja", rotulo: "Loja" },
    ...categorias,
    { href: "/sobre", rotulo: "O ateliê" },
  ];

  useEffect(() => {
    setAberto(false);
  }, [rota]);

  useEffect(() => {
    document.body.style.overflow = aberto ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [aberto]);

  const carrinhoRotulo =
    carregado && quantidadeTotal > 0
      ? `Carrinho, ${quantidadeTotal} ${quantidadeTotal === 1 ? "item" : "itens"}`
      : "Carrinho";

  return (
    <header className="sticky top-0 z-40">
      <div className="faixa-vinho px-4 py-2 text-center">
        <p className="text-[0.68rem] leading-relaxed tracking-[0.14em] text-[#faf6ee] uppercase sm:text-[0.72rem]">
          Envio de Maringá-PR para todo o Brasil
          <span className="mx-2 text-[#d5b16a]">·</span>
          Pix ou até {LOJA.parcelasMax}x sem juros
          <span className="mx-2 text-[#d5b16a]">·</span>
          Frete grátis acima de {formatarPreco(LOJA.freteGratisAcima)}
        </p>
      </div>
      <div className="border-b border-[#d5b16a]/80 bg-[#faf6ee]/95 shadow-[0_10px_30px_rgba(60,13,21,0.04)] backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-3 px-4 sm:h-[4.75rem] sm:px-6">
        <Link href="/" className="flex min-w-0 items-center gap-2.5">
          <Image
            src="/marca/simbolo.webp"
            alt=""
            width={40}
            height={40}
            className="h-9 w-9 shrink-0 object-contain sm:h-10 sm:w-10"
            priority
          />
          <span className="min-w-0 leading-none">
            <span className="rotulo block text-[0.58rem] text-liturgico-escuro">
              Ateliê
            </span>
            <span className="mt-1 block truncate font-display text-[1.15rem] tracking-wide text-tinta sm:text-[1.35rem]">
              Arte Sacra
            </span>
          </span>
        </Link>

        <nav className="ml-auto hidden items-center gap-7 lg:flex">
          {links.map((l) => {
            const ativo = rota === l.href;
            return (
              <Link
                key={l.href}
                href={l.href}
                aria-current={ativo ? "page" : undefined}
                className={`border-b pb-0.5 font-[family-name:var(--font-cinzel)] text-[0.68rem] tracking-[0.14em] uppercase transition-colors ${
                  ativo
                    ? "border-[#b68938] text-vinho"
                    : "border-transparent text-tinta-suave hover:text-tinta"
                }`}
              >
                {l.rotulo}
              </Link>
            );
          })}
        </nav>

        <Link
          href="/carrinho"
          aria-label={carrinhoRotulo}
          className="relative ml-auto flex h-11 items-center gap-2 border border-[#d5b16a] bg-vinho px-3 text-[#faf6ee] shadow-[inset_0_0_0_1px_rgba(213,177,106,0.35)] lg:ml-4"
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
            aria-hidden="true"
          >
            <path d="M6 7h15l-1.4 8.2a2 2 0 0 1-2 1.6H9.2a2 2 0 0 1-2-1.5L5.2 4H3" />
            <circle cx="9" cy="20" r="1.2" fill="currentColor" stroke="none" />
            <circle cx="18" cy="20" r="1.2" fill="currentColor" stroke="none" />
          </svg>
          <span className="hidden font-[family-name:var(--font-cinzel)] text-[0.62rem] tracking-[0.16em] uppercase sm:inline">
            Carrinho
          </span>
          {carregado && quantidadeTotal > 0 && (
            <span className="flex h-5 min-w-5 items-center justify-center bg-[#d5b16a] px-1 text-[10px] font-medium text-[#3c0d15]">
              {quantidadeTotal}
            </span>
          )}
        </Link>

        <button
          type="button"
          onClick={() => setAberto(true)}
          className="flex h-10 w-10 items-center justify-center text-tinta lg:hidden"
          aria-label="Abrir menu"
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
            aria-hidden="true"
          >
            <path d="M4 7h16M4 12h16M4 17h12" />
          </svg>
        </button>
      </div>
      </div>

      {aberto &&
        createPortal(
        <div className="fixed inset-0 z-[80] flex flex-col bg-marfim lg:hidden">
          <div className="flex h-16 items-center justify-between px-4">
            <span className="font-display text-xl text-tinta">Menu</span>
            <button
              type="button"
              onClick={() => setAberto(false)}
              className="flex h-10 w-10 items-center justify-center text-tinta"
              aria-label="Fechar menu"
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.4"
                aria-hidden="true"
              >
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>

          <nav className="flex flex-1 flex-col justify-center gap-1 px-6">
            {links.map((l) => {
              const ativo = rota === l.href;
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  className={`border-b border-pergaminho py-4 font-display text-[2.65rem] leading-normal ${
                    ativo ? "text-liturgico-escuro" : "text-tinta"
                  }`}
                >
                  {l.rotulo}
                </Link>
              );
            })}
          </nav>

          <div className="px-6 pb-10">
            <a
              href={linkWhatsApp(
                "Olá! Vim pelo site e gostaria de fazer uma encomenda.",
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-solene w-full"
            >
              Falar no WhatsApp
            </a>
          </div>
        </div>,
        document.body,
        )}
    </header>
  );
}
