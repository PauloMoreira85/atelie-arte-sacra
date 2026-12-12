import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Painel",
  robots: { index: false, follow: false },
};

// O painel lê sessão por cookie, então nunca pode ser pré-renderizado.
export const dynamic = "force-dynamic";

export default function PainelLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // O miolo do painel permanece no tema escuro original. O cabeçalho e o
  // rodapé públicos é que passaram ao marfim.
  return <div className="tema-painel flex flex-1 flex-col">{children}</div>;
}
