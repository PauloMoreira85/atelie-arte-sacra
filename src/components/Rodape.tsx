import Link from "next/link";
import Image from "next/image";
import { LOJA, linkWhatsApp } from "@/data/loja";
import type { ItemNav } from "@/components/Cabecalho";
import { Divisor } from "@/components/Ornamento";

export function Rodape({ categorias }: { categorias: ItemNav[] }) {
  const ano = new Date().getFullYear();

  return (
    <footer className="mt-8 border-t border-pergaminho bg-marfim-puro">
      <div className="mx-auto max-w-6xl px-4 pt-16 sm:px-6">
        <Divisor />

        <div className="grid gap-12 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Image
              src="/marca/logo.webp"
              alt={LOJA.nome}
              width={220}
              height={220}
              className="mb-6 w-40"
            />
            <p className="max-w-xs text-sm leading-relaxed text-tinta-suave">
              {LOJA.descricao}
            </p>
          </div>

          <div>
            <h2 className="rotulo text-liturgico-escuro">A coleção</h2>
            <ul className="mt-5 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/loja"
                  className="text-tinta-suave transition-colors hover:text-liturgico-escuro"
                >
                  Todas as peças
                </Link>
              </li>
              {categorias.map((c) => (
                <li key={c.href}>
                  <Link
                    href={c.href}
                    className="text-tinta-suave transition-colors hover:text-liturgico-escuro"
                  >
                    {c.rotulo}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/sobre"
                  className="text-tinta-suave transition-colors hover:text-liturgico-escuro"
                >
                  O ateliê
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="rotulo text-liturgico-escuro">Contato</h2>
            <ul className="mt-5 space-y-2.5 text-sm text-tinta-suave">
              <li>
                <a
                  href={linkWhatsApp(
                    "Olá! Vim pelo site e gostaria de saber mais.",
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-liturgico-escuro"
                >
                  WhatsApp
                </a>
              </li>
              <li>
                <a
                  href={`https://instagram.com/${LOJA.instagram}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-liturgico-escuro"
                >
                  @{LOJA.instagram}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${LOJA.email}`}
                  className="transition-colors hover:text-liturgico-escuro"
                >
                  {LOJA.email}
                </a>
              </li>
              <li className="pt-2 text-tinta-fraca">{LOJA.cidade}</li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-pergaminho py-6 text-center text-xs text-tinta-fraca sm:flex-row sm:text-left">
          <p>
            © {ano} {LOJA.nome}. Peças feitas sob encomenda, uma a uma.
          </p>
          {/*
            Entrada do painel. Fica discreta de propósito: anunciar "Admin" no
            menu principal só convida visitante curioso a tentar entrar.
          */}
          <Link
            href="/painel"
            className="text-tinta-fraca/80 transition-colors hover:text-liturgico-escuro"
          >
            Painel
          </Link>
        </div>
      </div>
    </footer>
  );
}
