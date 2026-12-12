"use client";

import { useState } from "react";

export function Faq({
  itens,
}: {
  itens: { pergunta: string; resposta: string }[];
}) {
  const [aberto, setAberto] = useState<number | null>(0);

  return (
    <div className="divide-y divide-[#e0d0b8] border-y border-[#e0d0b8]">
      {itens.map((item, i) => {
        const visivel = aberto === i;
        return (
          <div key={item.pergunta}>
            <button
              type="button"
              aria-expanded={visivel}
              onClick={() => setAberto(visivel ? null : i)}
              className="flex w-full items-center justify-between gap-6 py-5 text-left"
            >
              <span className="font-display text-2xl text-tinta sm:text-[1.7rem]">
                {item.pergunta}
              </span>
              <span
                className="font-inscricao shrink-0 text-xl text-[#8c6523]"
                aria-hidden="true"
              >
                {visivel ? "–" : "+"}
              </span>
            </button>
            {visivel && (
              <p className="max-w-2xl pb-5 text-[15px] leading-relaxed text-tinta-suave">
                {item.resposta}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}
