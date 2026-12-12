export function Estrela({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="currentColor"
        d="M12 0.6 13.15 10.85 23.4 12 13.15 13.15 12 23.4 10.85 13.15 0.6 12 10.85 10.85 Z"
      />
    </svg>
  );
}

export function Divisor({ claro = false }: { claro?: boolean }) {
  const linha = claro ? "bg-marfim/35" : "bg-liturgico/45";
  const estrela = claro ? "text-marfim/80" : "text-liturgico";

  return (
    <div className="flex items-center gap-4" aria-hidden="true">
      <span className={`h-px flex-1 ${linha}`} />
      <Estrela className={`h-2.5 w-2.5 ${estrela}`} />
      <span className={`h-px flex-1 ${linha}`} />
    </div>
  );
}

export function TituloSecao({
  rotulo,
  titulo,
  texto,
  claro = false,
  centro = false,
}: {
  rotulo?: string;
  titulo: string;
  texto?: string;
  claro?: boolean;
  centro?: boolean;
}) {
  return (
    <header className={centro ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      {rotulo && (
        <p className={`rotulo ${claro ? "text-marfim/70" : "text-liturgico-escuro"}`}>
          {rotulo}
        </p>
      )}
      <h2
        className={`mt-3 font-display text-[2.6rem] leading-[1.02] font-normal sm:text-5xl ${
          claro ? "text-marfim" : "text-tinta"
        }`}
      >
        {titulo}
      </h2>
      {texto && (
        <p
          className={`mt-4 text-base leading-relaxed sm:text-lg ${
            claro ? "text-marfim/75" : "text-tinta-suave"
          }`}
        >
          {texto}
        </p>
      )}
    </header>
  );
}
