"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

type Destaque = {
  nome: string;
  slug: string;
  foto: string;
  altura: number;
  peso?: string | null;
};

const limitar = (n: number) => Math.max(0, Math.min(1, n));
const suave = (n: number) => n * n * (3 - 2 * n);

export function Destaques({ pecas }: { pecas: Destaque[] }) {
  const [indice, selecionar] = useState(0);
  const [detalhe, mostrarDetalhe] = useState(false);
  const toque = useRef<{ x: number; y: number } | null>(null);
  const cena = useRef<HTMLElement>(null);
  const peca = pecas[indice];

  useEffect(() => {
    const raiz = cena.current;
    const topo = document.querySelector<HTMLElement>(".topo");
    if (!raiz || !topo) return;
    let quadro = 0;
    let ultimo = -1;
    const atualizar = () => {
      quadro = 0;
      const caixa = raiz.getBoundingClientRect();
      const altura = topo.offsetHeight;
      const percurso = caixa.height - (window.innerHeight - altura);
      const p = percurso > 5 && getComputedStyle(raiz.children[0]).position === "sticky" ? limitar((altura - caixa.top) / percurso) : 0;
      if (p === ultimo) return;
      ultimo = p;
      const t = suave(limitar(p / .88));
      raiz.style.setProperty("--p", String(t));
      raiz.style.setProperty("--saida", String(suave(limitar(t / .41))));
      raiz.style.setProperty("--entrada", String(suave(limitar((t - .59) / .41))));
      mostrarDetalhe(t > .5);
    };
    const agendar = () => { if (!quadro) quadro = requestAnimationFrame(atualizar); };
    const medir = () => {
      raiz.style.setProperty("--barra", topo.offsetHeight + "px");
      ultimo = -1;
      agendar();
    };
    const tamanho = new ResizeObserver(medir);
    tamanho.observe(topo);
    tamanho.observe(raiz);
    medir();
    window.addEventListener("scroll", agendar, { passive: true });
    window.addEventListener("resize", medir);
    return () => {
      cancelAnimationFrame(quadro);
      tamanho.disconnect();
      window.removeEventListener("scroll", agendar);
      window.removeEventListener("resize", medir);
    };
  }, []);

  if (!peca) return <Link className="btn" href="/loja">Ver coleção</Link>;
  const mover = (passo: number) =>
    selecionar(i => (i + passo + pecas.length) % pecas.length);

  return (
    <section className="cena" ref={cena} aria-label="Peças em destaque">
      <div className="quadro">
        <div className="palco">
          <div className="convite" inert={detalhe}>
            <p className="assinatura">Ateliê Arte Sacra</p>
            <h1>Arte sacra <em>para o seu lar.</em></h1>
            <p className="descricao">Imagens de devoção e luminárias feitas sob encomenda, com acabamento à mão.</p>
            <div className="acoes">
              <a href="#pecas" className="btn">Ver coleção <span aria-hidden="true">↓</span></a>
              <Link href="/sobre">O ateliê</Link>
            </div>
          </div>

          <div className="mostruario">
            <div className="nicho"
              onTouchStart={e => {
                const t = e.touches[0];
                toque.current = e.touches.length === 1 ? { x: t.clientX, y: t.clientY } : null;
              }}
              onTouchCancel={() => { toque.current = null; }}
              onTouchEnd={e => {
                const inicio = toque.current;
                toque.current = null;
                if (!inicio) return;
                const dx = e.changedTouches[0].clientX - inicio.x;
                const dy = e.changedTouches[0].clientY - inicio.y;
                if (Math.abs(dx) > Math.max(45, Math.abs(dy) * 1.5)) {
                  e.preventDefault();
                  mover(dx < 0 ? 1 : -1);
                }
              }}>
              <svg aria-hidden="true" viewBox="0 0 500 500" className="aureola" fill="none" stroke="currentColor">
                <circle cx="250" cy="250" r="224" />

                {Array.from({ length: 120 }, (_, i) =>
                  <path key={i} transform={`rotate(${i * 3} 250 250)`} d={`M250 35V${i % 5 ? 46 : 65}`} />
                )}
              </svg>
              <Link href={`/produto/${peca.slug}`} className="escultura" aria-label={`Ver ${peca.nome}`}>
              <Image key={peca.slug} src={peca.foto} alt={peca.nome} fill priority={indice === 0}
                sizes="(max-width: 760px) 92vw, 640px" className="object-contain" />
              </Link>
            </div>
            <div className="seletor">
              {pecas.length > 1 && <button type="button" aria-label="Peça anterior" onClick={() => mover(-1)}>←</button>}
              <Link href={`/produto/${peca.slug}`} aria-live="polite">
                <small>0{indice + 1} / 0{pecas.length}</small>{peca.nome}
              </Link>
              {pecas.length > 1 && <button type="button" aria-label="Próxima peça" onClick={() => mover(1)}>→</button>}
            </div>
          </div>

          <div className="apresentacao" inert={!detalhe}>
            <p className="assinatura">Detalhes da peça</p>
            <h2>{peca.nome}</h2>
            <dl>
              <div><dt>Altura</dt><dd>{peca.altura} cm</dd></div>
              {peca.peso && <div><dt>Peso</dt><dd>{peca.peso}</dd></div>}
            </dl>
            <div className="acoes">
              <Link className="btn btn-solene" href={`/produto/${peca.slug}`}>Ver a peça <span aria-hidden="true">↗</span></Link>
              <a href="#pecas">Ver coleção</a>
            </div>
          </div>
        </div>
        <div className="andamento" aria-hidden="true" />
      </div>
    </section>
  );
}
