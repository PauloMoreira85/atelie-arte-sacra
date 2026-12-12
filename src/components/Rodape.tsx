import Link from "next/link";
import Image from "next/image";
import { LOJA, linkWhatsApp } from "@/data/loja";
import type { ItemNav } from "@/components/Cabecalho";
import { Divisor } from "@/components/Ornamento";

export function Rodape({ categorias }: { categorias: ItemNav[] }) {
  const ano = new Date().getFullYear();

  return (
    <footer className="banda-vinho mt-8">
      <div className="h-px bg-gradient-to-r from-transparent via-[#d5b16a] to-transparent" />
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <Divisor claro />
        <div className="grid gap-12 py-12 md:grid-cols-[1.3fr_1fr_1fr]">
          <div>
            <Image
              src="/marca/simbolo.webp"
              alt=""
              width={72}
              height={72}
              className="mb-5 h-16 w-16 object-contain"
            />
            <p className="font-display text-3xl text-[#faf6ee]">{LOJA.nome}</p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#faf6ee]/72">
              {LOJA.descricao}
            </p>
          </div>

          <div>
            <h2 className="rotulo text-[#d5b16a]">A coleção</h2>
            <ul className="mt-5 space-y-2.5 text-sm">
              <li>
                <Link href="/loja" className="text-[#faf6ee]/80 hover:text-[#d5b16a]">
                  Todas as peças
                </Link>
              </li>
              {categorias.map((c) => (
                <li key={c.href}>
                  <Link href={c.href} className="text-[#faf6ee]/80 hover:text-[#d5b16a]">
                    {c.rotulo}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/sobre" className="text-[#faf6ee]/80 hover:text-[#d5b16a]">
                  O ateliê
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="rotulo text-[#d5b16a]">Contato</h2>
            <ul className="mt-5 space-y-2.5 text-sm text-[#faf6ee]/80">
              <li>
                <a
                  href={linkWhatsApp("Olá! Vim pelo site e gostaria de saber mais.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#d5b16a]"
                >
                  WhatsApp
                </a>
              </li>
              <li>
                <a
                  href={`https://instagram.com/${LOJA.instagram}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#d5b16a]"
                >
                  @{LOJA.instagram}
                </a>
              </li>
              <li>
                <a href={`mailto:${LOJA.email}`} className="hover:text-[#d5b16a]">
                  {LOJA.email}
                </a>
              </li>
              <li className="pt-2 text-[#faf6ee]/55">{LOJA.cidade}</li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-[#d5b16a]/30 py-6 text-center text-xs text-[#faf6ee]/55 sm:flex-row sm:text-left">
          <p>
            © {ano} {LOJA.nome}. Peças feitas sob encomenda, uma a uma.
          </p>
          <Link href="/painel" className="hover:text-[#d5b16a]">
            Painel
          </Link>
        </div>
      </div>
    </footer>
  );
}
