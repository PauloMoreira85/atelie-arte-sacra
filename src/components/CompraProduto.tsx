"use client";

import { FotoProduto as Image } from "@/components/FotoProduto";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useCarrinho } from "@/lib/carrinho";
import { formatarPreco, temPreco, type Produto } from "@/data/produtos";
import { LOJA, linkWhatsApp } from "@/data/loja";
import { imagemCard } from "@/components/CardProduto";
import {
  adicionarAoCarrinho,
  itemDoProduto,
  verItem,
} from "@/lib/rastreamento";
import { Moldura } from "@/components/Ornamento";

/**
 * Galeria + quantidade + adicionar ao carrinho.
 * Client component porque mexe no carrinho e troca a imagem em destaque.
 */
export function CompraProduto({
  produto,
  categoriaNome,
  compacta = false,
}: {
  produto: Produto;
  categoriaNome: string;
  compacta?: boolean;
}) {
  const Titulo = compacta ? "h2" : "h1";
  const { adicionar } = useCarrinho();
  const [imagemAtiva, setImagemAtiva] = useState(0);
  const [acabamento, setAcabamento] = useState(produto.acabamentos[0] ?? "");
  const [quantidade, setQuantidade] = useState(1);
  const [adicionado, setAdicionado] = useState(false);

  // Uma visualização por peça aberta (o ref evita a contagem dupla do
  // StrictMode em desenvolvimento).
  const vistoRastreado = useRef("");
  useEffect(() => {
    if (vistoRastreado.current === produto.slug) return;
    vistoRastreado.current = produto.slug;
    verItem(itemDoProduto(produto));
  }, [produto]);

  const estudio = produto.imagens[imagemAtiva]?.startsWith("/vitrine/") || produto.imagens[imagemAtiva]?.endsWith("#peca");
  const fundo = produto.fundoCard
    ? { backgroundColor: produto.fundoCard }
    : undefined;
  const aVenda = temPreco(produto.preco);

  function aoAdicionar() {
    if (!aVenda || !acabamento) return;
    adicionar(produto.slug, acabamento, quantidade);
    adicionarAoCarrinho(itemDoProduto(produto, quantidade, acabamento));
    setAdicionado(true);
    if (!compacta) window.setTimeout(() => setAdicionado(false), 2500);
  }

  const medidas = [
    produto.medidas.altura,
    produto.medidas.largura,
    produto.medidas.profundidade > 0 ? produto.medidas.profundidade : null,
  ]
    .filter((n) => n !== null)
    .join(" × ");

  return (
    <div className={compacta ? "compra-resumo" : "grid gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-14"}>
      <div>
        {compacta ? (
          <div className="foto-resumo">
            {produto.imagens[0] && <Image src={produto.imagens[0]} alt={produto.nome} fill sizes="420px" className="object-contain" />}
          </div>
        ) : <>
        {estudio ? (
          <div className="foto-principal">
            <Image src={produto.imagens[imagemAtiva]} alt={produto.nome} width={1000} height={1000}
              sizes="(max-width: 1024px) 100vw, 600px" className="h-auto w-full" priority />
          </div>
        ) : <Moldura>
        <div style={fundo}>
          {/*
            img nativo, não o componente do Next: as fotos misturam pôster
            vertical e estúdio quadrado. Uma caixa de proporção fixa cortava
            ou deixava tarjas. Aqui a imagem inteira define a altura.
          */}
          {produto.imagens[imagemAtiva] ? (
            <img
              src={produto.imagens[imagemAtiva]}
              alt={produto.nome}
              className="block h-auto w-full"
            />
          ) : (
            <div className="flex aspect-square items-center justify-center text-sm text-tinta-fraca">
              foto em breve
            </div>
          )}
        </div>
        </Moldura>}

        {produto.imagens.length > 1 && (
          <div className="mt-3 flex gap-3">
            {produto.imagens.map((img, i) => (
              <button
                key={img}
                type="button"
                onClick={() => setImagemAtiva(i)}
                aria-label={`Foto ${i + 1} de ${produto.nome}`}
                aria-current={i === imagemAtiva}
                style={img.startsWith("/vitrine/") ? undefined : fundo}
                className={`relative h-20 w-20 overflow-hidden border bg-marfim-puro transition-colors ${
                  i === imagemAtiva
                    ? "border-liturgico"
                    : "border-transparent hover:border-pergaminho"
                }`}
              >
                <Image
                  src={imagemCard(img)}
                  alt=""
                  fill
                  sizes="80px"
                  className="object-contain p-1 mix-blend-multiply"
                />
              </button>
            ))}
          </div>
        )}
        </>}
      </div>

      <div className="lg:pt-2">
        <p className="rotulo text-liturgico-escuro">{categoriaNome}</p>
        <Titulo className="mt-3 font-display text-[2.6rem] leading-[1.05] text-tinta sm:text-5xl">
          {produto.nome}
        </Titulo>
        {compacta && produto.dimensoesTexto && (
          <p className="mt-2 text-sm text-tinta-suave">{produto.dimensoesTexto}</p>
        )}

        <p className="mt-5 text-3xl font-medium tabular-nums text-tinta">
          {aVenda ? (
            formatarPreco(produto.preco)
          ) : (
            <span className="rotulo text-liturgico-escuro">Sob consulta</span>
          )}
        </p>
        {aVenda && (
          <p className="mt-2 text-sm text-tinta-fraca">
            Pix ou cartão em até {LOJA.parcelasMax}x sem juros
          </p>
        )}

        <div className="my-7 filete-ouro" />

        {/*
          Quase toda peça tem UM acabamento só: as cores são como ela foi
          feita, não opções de escolha. Nesse caso a gente informa, não
          pergunta. Os botões só aparecem na peça produzida em mais de uma
          versão.
        */}
        {produto.acabamentos.length === 1 ? (
          <p className="text-sm text-tinta-suave">
            <span className="rotulo text-liturgico-escuro">Acabamento</span>
            <span className="mt-2 block text-base text-tinta">
              {produto.acabamentos[0]}
            </span>
          </p>
        ) : produto.acabamentos.length > 1 ? (
          <fieldset>
            <legend className="rotulo mb-3 text-liturgico-escuro">
              Escolha o acabamento
            </legend>
            <div className="flex flex-wrap gap-2">
              {produto.acabamentos.map((a) => (
                <button
                  key={a}
                  type="button"
                  onClick={() => setAcabamento(a)}
                  aria-pressed={a === acabamento}
                  className={`border px-4 py-2 text-sm transition-colors ${
                    a === acabamento
                      ? "border-noite bg-noite text-marfim"
                      : "border-pergaminho text-tinta-suave hover:border-liturgico"
                  }`}
                >
                  {a}
                </button>
              ))}
            </div>
          </fieldset>
        ) : null}

        {aVenda ? (
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="flex items-center border border-pergaminho">
              <button
                type="button"
                onClick={() => setQuantidade((q) => Math.max(1, q - 1))}
                className="px-4 py-3 text-lg text-tinta-suave hover:text-tinta"
                aria-label="Diminuir quantidade"
              >
                −
              </button>
              <span className="w-10 text-center text-tinta" aria-live="polite">
                {quantidade}
              </span>
              <button
                type="button"
                onClick={() => setQuantidade((q) => Math.min(99, q + 1))}
                className="px-4 py-3 text-lg text-tinta-suave hover:text-tinta"
                aria-label="Aumentar quantidade"
              >
                +
              </button>
            </div>

            <button type="button" onClick={aoAdicionar} className="btn btn-solene sm:flex-1">
              Adicionar ao carrinho
            </button>
          </div>
        ) : (
          <a
            href={linkWhatsApp(
              `Olá! Gostaria de saber o valor e o prazo da peça ${produto.nome}.`,
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-solene mt-8"
          >
            Consultar no WhatsApp
          </a>
        )}

        <p className="mt-3 h-5 text-sm text-liturgico-escuro" aria-live="polite">
          {adicionado && (
            <>
              Adicionada ao carrinho.{" "}
              <Link href="/carrinho" className="underline underline-offset-4">
                Ver carrinho
              </Link>
            </>
          )}
        </p>

        {compacta ? (
          <Link href={`/produto/${produto.slug}`} className="link-ficha">
            Ver ficha completa <span aria-hidden="true">↗</span>
          </Link>
        ) : <>
        <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-tinta-suave">
          {produto.descricao.map((p) => (
            <p key={p.slice(0, 40)}>{p}</p>
          ))}
        </div>

        <dl className="mt-8 grid gap-4 border-t border-[#e0d0b8] pt-6 text-sm sm:grid-cols-2">
          {produto.referencia && (
            <div>
              <dt className="rotulo text-tinta-fraca">Referência</dt>
              <dd className="mt-1 text-tinta">{produto.referencia}</dd>
            </div>
          )}
          {(produto.dimensoesTexto || produto.medidas.altura > 0) && (
          <div>
            <dt className="rotulo text-tinta-fraca">Altura e medidas</dt>
            <dd className="mt-1 text-tinta">
              {produto.dimensoesTexto ?? `${medidas} cm`}
            </dd>
          </div>
          )}
          {(produto.pesoTexto || produto.pesoPecaG != null) && (
            <div>
              <dt className="rotulo text-tinta-fraca">Peso da peça</dt>
              <dd className="mt-1 text-tinta">
                {produto.pesoTexto ??
                  (produto.pesoPecaG != null
                    ? `${produto.pesoPecaG.toLocaleString("pt-BR")} g`
                    : "Não informado no catálogo")}
              </dd>
            </div>
          )}
          <div>
            <dt className="rotulo text-tinta-fraca">Produção</dt>
            <dd className="mt-1 text-tinta">
              {produto.prazoProducao} dias úteis, sob encomenda
            </dd>
          </div>
        </dl>

        <ul className="mt-8 grid gap-3 text-sm text-tinta-suave sm:grid-cols-3">
          {[
            ["Feita à mão", "Acabamento conferido peça por peça."],
            ["Embalagem segura", "Protegida para a viagem."],
            ["WhatsApp", "Atendimento direto do ateliê."],
          ].map(([titulo, texto]) => (
            <li key={titulo} className="border border-[#e0d0b8] bg-[#fffdf8]/80 px-3 py-3">
              <p className="rotulo text-[0.58rem] text-vinho">{titulo}</p>
              <p className="mt-1 leading-snug">{texto}</p>
            </li>
          ))}
        </ul>

        <p className="mt-6 text-sm text-tinta-fraca">
          {LOJA.cidade}. Dúvida sobre a peça?{" "}
          <a
            href={linkWhatsApp(
              `Olá! Tenho uma dúvida sobre a peça ${produto.nome}.`,
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="text-liturgico-escuro underline underline-offset-4"
          >
            Fale no WhatsApp
          </a>
          .
        </p>
        </>}
      </div>
    </div>
  );
}
