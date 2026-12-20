export const redirecionamentos = [
  ["jesus-na-cruz", "crucifixo-parede"],
  ["busto-cristo-coroado", "jesus-coroa-espinhos"],
] as const;

export function slugAtual(slug: string) {
  return redirecionamentos.find(([antigo]) => antigo === slug)?.[1] ?? slug;
}
