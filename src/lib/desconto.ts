// Arredondamento por unidade para conciliar a cobrança e os itens da nota.
export function precoPrimeiraCompra(centavos: number) {
  return Math.round(centavos * 80 / 100);
}
