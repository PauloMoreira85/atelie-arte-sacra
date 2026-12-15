"use client";

import { useEffect, useRef } from "react";
import type { Produto } from "@/data/produtos";
import { CompraProduto } from "./CompraProduto";

export function CompraRapida({ produto, categoria, fechar }: {
  produto: Produto;
  categoria: string;
  fechar: () => void;
}) {
  const dialogo = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const painel = dialogo.current!;
    painel.showModal();
    return () => painel.close();
  }, []);

  return (
    <dialog
      ref={dialogo}
      className="compra-rapida"
      aria-label={produto.nome}
      onCancel={fechar}
      onClick={evento => {
        if (evento.target === evento.currentTarget) fechar();
      }}
    >
      <div>
        <button type="button" className="fechar-rapida" aria-label="Fechar" onClick={fechar}>
          <svg width="20" height="20" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
            <path d="m5 5 14 14M19 5 5 19" />
          </svg>
        </button>
        <CompraProduto produto={produto} categoriaNome={categoria} compacta />
      </div>
    </dialog>
  );
}
