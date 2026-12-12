import Link from "next/link";

export default function NaoEncontrado() {
  return (
    <div className="mx-auto max-w-xl px-4 py-28 text-center sm:px-6">
      <p className="font-display text-7xl text-liturgico/50">404</p>
      <h1 className="mt-4 font-display text-4xl text-tinta sm:text-5xl">
        Não encontramos esta página
      </h1>
      <p className="mt-4 text-tinta-suave">
        O link pode estar errado ou a peça pode ter saído do catálogo.
      </p>
      <Link href="/loja" className="btn btn-solene mt-8">
        Ver as peças
      </Link>
    </div>
  );
}
