export function Estrela({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="currentColor"
        d="M12 0.8 13.05 10.95 23.2 12 13.05 13.05 12 23.2 10.95 13.05 0.8 12 10.95 10.95 Z"
      />
    </svg>
  );
}

export function Divisor({ claro = false }: { claro?: boolean }) {
  const linha = claro ? "from-transparent via-[#d5b16a] to-transparent" : "from-transparent via-[#b68938] to-transparent";
  const estrela = claro ? "text-[#d5b16a]" : "text-[#8c6523]";

  return (
    <div className="flex items-center gap-4" aria-hidden="true">
      <span className={`h-px flex-1 bg-gradient-to-r ${linha}`} />
      <Estrela className={`h-2.5 w-2.5 ${estrela}`} />
      <span className={`h-px flex-1 bg-gradient-to-r ${linha}`} />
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
        <div className={centro ? "" : ""}>
          <p className={`rotulo ${claro ? "text-[#d5b16a]" : "text-vinho"}`}>
            {rotulo}
          </p>
        </div>
      )}
      <h2
        className={`mt-3 font-display text-[2.7rem] leading-[1.02] sm:text-5xl ${
          claro ? "text-[#faf6ee]" : "text-tinta"
        }`}
      >
        {titulo}
      </h2>
      {texto && (
        <p
          className={`mt-4 text-base leading-relaxed sm:text-lg ${
            claro ? "text-[#faf6ee]/78" : "text-tinta-suave"
          }`}
        >
          {texto}
        </p>
      )}
      <div className={`mt-6 ${centro ? "mx-auto max-w-xs" : "max-w-xs"}`}>
        <Divisor claro={claro} />
      </div>
    </header>
  );
}

/** Passe-partout de galeria: filete duplo dourado, sem caixa preta. */
export function Moldura({
  children,
  arco = false,
  nicho = false,
  className = "",
}: {
  children: React.ReactNode;
  arco?: boolean;
  /** Interior escuro, para a foto de estúdio funcionar como nicho e não como tarja. */
  nicho?: boolean;
  className?: string;
}) {
  return (
    <div className={`moldura ${nicho ? "moldura-nicho" : ""} ${className}`}>
      {arco && !nicho && (
        <svg viewBox="0 0 200 34" className="mb-2 block w-full" aria-hidden="true">
          <path
            d="M4 33 V20 A96 18 0 0 1 196 20 V33"
            fill="none"
            stroke="#b68938"
            strokeWidth="1.3"
          />
          <path
            d="M12 33 V22 A88 14 0 0 1 188 22 V33"
            fill="none"
            stroke="#d5b16a"
            strokeWidth="0.7"
          />
        </svg>
      )}
      <div className="moldura-miolo">{children}</div>
    </div>
  );
}
