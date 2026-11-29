"""
Fotos das pecas com FUNDO BRANCO, para os anuncios do Mercado Livre.

As paginas do catalogo trazem a peca sobre uma cena (madeira, vela, planta)
em tons bege, com titulo, regua de medida, selo do atelie e tarja de peso.
Para o anuncio o ML quer a peca sozinha: fundo branco, sem texto nem marca.

Como e feito, por etapa:

 1. APAGA A REGUA. O traco vertical e o balao "N cm" ficam numa coluna
    estreita a esquerda. Em algumas artes (Divino Espirito Santo, Sagrado
    Coracao Geometrico) o balao ENCOSTA na peca — e ai o recorte junta os
    dois num objeto so, impossivel de separar depois. Por isso o balao e
    localizado pela forma (bloco claro e cheio, largura 8-30% da pagina,
    altura 2.5-9%, na metade esquerda) e repintado com a cor do fundo ANTES
    do recorte, junto com a coluna a esquerda dele.

 2. CORTA TITULO E RODAPE. O modelo tenta recortar letras e o selo como se
    fossem objeto. Fora os 13% de cima e os 12% de baixo.

 3. ISOLA A PECA com o modelo isnet-general-use (rembg). Recorte por cor nao
    serve aqui: metade das pecas e branca e se confundiria com o claro do
    fundo.

 4. DESCARTA MANCHAS SOLTAS (restos de moldura) por area, mantendo pedacos
    grandes que fazem parte da peca (asas, raios, miniaturas de acabamento).

 5. CORTA NO CONTORNO e centraliza num quadrado branco de 1600px com um
    respiro de 6%. O ML exibe quadrado e so liga o zoom a partir de 1200px.

Uso: python gera-branco.py <pasta-das-paginas> <pasta-de-saida> [refs...]
"""
import sys
from pathlib import Path

import numpy as np
from PIL import Image
from rembg import remove, new_session
from scipy import ndimage

ENTRADA = Path(sys.argv[1])
SAIDA = Path(sys.argv[2])
LADO = 1600
MARGEM = 0.06

sess = new_session("isnet-general-use")

PECAS = [
    ("02", "01 - Anjo Decorativo"),
    ("03", "02 - Porta-terco Sagrado Coracao de Jesus"),
    ("06", "03 - Nossa Senhora das Gracas"),
    ("07", "04 - Porta-terco Nossa Senhora Aparecida"),
    ("08", "05 - Nossa Senhora da Piedade (Pieta)"),
    ("09", "06 - Busto de Jesus com Coroa de Espinhos"),
    ("10", "07 - Busto da Paixao de Cristo"),
    ("11", "08 - Busto de Jesus com Base Ornamentada"),
    ("12", "09 - Nossa Senhora Aparecida"),
    ("13", "10 - Nossa Senhora Aparecida Geometrica"),
    ("14", "11 - Nossa Senhora de Guadalupe"),
    ("15", "12 - Porta-terco Cruz"),
    ("16", "13 - Crucifixo de Mesa"),
    ("17", "14 - Luminaria de Anjo"),
    ("18", "15 - Presepio"),
    ("19", "16 - Nossa Senhora Aparecida Vazada"),
    ("20", "17 - Divino Espirito Santo"),
    ("21", "18 - Jesus Abencoa"),
    ("22", "19 - Luminaria de Jesus"),
    ("23", "20 - Luminaria de Nossa Senhora"),
    ("24", "21 - Sao Miguel Arcanjo"),
    ("25", "22 - Crucifixo de Parede"),
    ("26", "23 - Menino Jesus na Cruz"),
    ("27", "24 - Chaveiro Nossa Senhora Aparecida"),
    ("28", "25 - Escultura da Ressurreicao"),
    ("29", "26 - Suporte para Biblia"),
    ("30", "27 - Sagrado Coracao Geometrico"),
    ("31", "28 - Sagrada Familia"),
    ("32", "29 - Santo Antonio"),
    ("33", "30 - Virgem Maria"),
    ("34", "31 - Virgem Maria Gravida"),
    ("35", "32 - Virgem Maria Dourada"),
]


# Paginas em que o recorte automatico nao da conta, com a janela da peca
# principal medida a mao (fracoes de largura e altura da pagina inteira).
#
# Ref 16 (Crucifixo de Mesa) e a pagina mais poluida do catalogo: alem da
# peca, traz tres miniaturas de acabamento e a tarja "Dourado e marmore",
# todas proximas demais para separar por forma. A regua tambem fica colada
# na peca. Recortar a janela da peca resolve de uma vez.
JANELAS = {
    "16": (0.14, 0.17, 0.60, 0.86),
}


def apaga_regua(pagina):
    """Repinta a regua de medida com o fundo que esta ao lado dela.

    O balao "N cm" e um retangulo claro e CHEIO; o traco e uma linha fina e
    muito ALTA. Os dois ficam na metade esquerda.

    Duas licoes que custaram caro aqui:

    - Nao repintar um bloco largo ate a peca: muda tanto a imagem que o
      modelo passa a enxergar as miniaturas de acabamento (as tarjas
      "Marmore", "Lateral", "Dourado e marmore") como objeto, e elas entram
      na foto do anuncio.

    - Nao repintar com uma cor chapada: o fundo da arte tem degrade, entao
      uma faixa de cor unica vira um retangulo visivel que o modelo recorta
      junto com a peca. Cada linha e preenchida com o pedaco de fundo que
      esta logo ao lado, na mesma altura.
    """
    arr = np.array(pagina).astype(int)
    h, w, _ = arr.shape
    saida = np.array(pagina).copy()

    def pinta(ys, xs, folga=4):
        y0, y1 = max(0, ys.start - folga), min(h, ys.stop + folga)
        x0, x1 = max(0, xs.start - folga), min(w, xs.stop + folga)
        larg = x1 - x0
        # o retalho vem da margem ESQUERDA, na mesma altura: ali o fundo e
        # sempre limpo. Pegar da direita puxava pixels da propria peca
        # quando ela encostava no balao, e a regua reaparecia na foto.
        col = saida[y0:y1, 1:2]
        saida[y0:y1, x0:x1] = np.repeat(col, larg, axis=1)

    claro = (arr[..., 0] > 205) & (arr[..., 1] > 180) & (arr[..., 2] > 150)
    rot, n = ndimage.label(claro)
    for i, sl in enumerate(ndimage.find_objects(rot)):
        if sl is None:
            continue
        ys, xs = sl
        bh, bw = ys.stop - ys.start, xs.stop - xs.start
        cheio = (rot[sl] == i + 1).sum() / max(1, bh * bw)
        if (xs.start + xs.stop) / 2 > w * 0.45:
            continue
        if 0.07 * w < bw < 0.30 * w and 0.02 * h < bh < 0.10 * h and cheio > 0.5:
            pinta(ys, xs)
        elif bw < 0.03 * w and bh > 0.25 * h:
            pinta(ys, xs, folga=3)

    return Image.fromarray(saida)


def isola(pagina):
    rec = remove(pagina, session=sess, post_process_mask=True)
    arr = np.array(rec)
    solido = arr[..., 3] > 60
    rot, n = ndimage.label(solido)
    if n == 0:
        raise RuntimeError("nao achei a peca")
    areas = ndimage.sum(solido, rot, range(1, n + 1))
    maior = areas.max()
    manter = np.zeros_like(solido)
    for i in range(1, n + 1):
        if areas[i - 1] >= maior * 0.05:
            manter |= rot == i
    arr[..., 3] = np.where(manter, arr[..., 3], 0)
    return Image.fromarray(arr)


def processa(ref, destino, nome):
    src = Image.open(ENTRADA / f"{ref}.jpg").convert("RGB")
    w, h = src.size
    if ref in JANELAS:
        x0, y0, x1, y1 = JANELAS[ref]
        pag = src.crop((int(w * x0), int(h * y0), int(w * x1), int(h * y1)))
    else:
        pag = apaga_regua(src.crop((0, int(h * 0.13), w, int(h * 0.88))))

    rec = isola(pag)
    caixa = rec.getbbox()
    if caixa is None:
        raise RuntimeError(f"{ref}: recorte vazio")
    rec = rec.crop(caixa)

    util = int(LADO * (1 - 2 * MARGEM))
    escala = min(util / rec.width, util / rec.height)
    novo = (max(1, round(rec.width * escala)), max(1, round(rec.height * escala)))
    rec = rec.resize(novo, Image.LANCZOS)

    fundo = Image.new("RGBA", (LADO, LADO), (255, 255, 255, 255))
    fundo.alpha_composite(rec, ((LADO - novo[0]) // 2, (LADO - novo[1]) // 2))
    destino.mkdir(parents=True, exist_ok=True)
    fundo.convert("RGB").save(destino / f"01-{nome}.jpg", quality=93, subsampling=0)
    return novo


def main():
    SAIDA.mkdir(parents=True, exist_ok=True)
    so = sys.argv[3:]
    feitas = 0
    for ref, pasta in PECAS:
        if so and ref not in so:
            continue
        nome = pasta.split(" - ", 1)[1]
        nome = "".join(c if c.isalnum() else "-" for c in nome).strip("-").lower()
        while "--" in nome:
            nome = nome.replace("--", "-")
        tam = processa(ref, SAIDA / pasta, nome)
        print(f"{pasta}  {tam[0]}x{tam[1]}")
        feitas += 1
    print(f"\n{feitas} fotos")


main()
