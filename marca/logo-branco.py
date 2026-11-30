"""
Logo do Atelie em PNG com fundo branco puro.

O original (Logo.jpeg) tem fundo bege com textura de papel, e ainda varia de
luz entre os cantos (de ~235 a ~243). Trocar por branco nao e so "pintar o
que for claro": o desenho tem degrade dourado e partes claras proprias, que
nao podem sumir junto.

Como e feito: a saturacao e a escuridao do pixel decidem o quanto ele e
desenho. O que e fundo vira branco puro; o que e desenho e mantido; a faixa
entre os dois e misturada, para a borda nao ficar serrilhada.
"""
import sys
from pathlib import Path
import numpy as np
from PIL import Image

ORIG = Path(sys.argv[1])
SAIDA = Path(sys.argv[2])
LADOS = [int(x) for x in sys.argv[3:]] or [1254]

im = Image.open(ORIG).convert("RGB")
arr = np.array(im).astype(np.float32)

mx = arr.max(axis=2)
mn = arr.min(axis=2)
sat = (mx - mn)                      # quanto o pixel foge do cinza
escuro = 255.0 - mx                  # quanto ele e mais escuro que o branco

# forca de desenho: combina os dois sinais. O fundo bege tem sat ~18 e
# escuro ~13; o traco dourado passa de 60 em pelo menos um deles.
forca = np.maximum((sat - 26.0) / 30.0, (escuro - 26.0) / 30.0)
forca = np.clip(forca, 0.0, 1.0)

branco = np.full_like(arr, 255.0)
saida = branco * (1 - forca[..., None]) + arr * forca[..., None]
saida = np.clip(saida, 0, 255).astype(np.uint8)

base = Image.fromarray(saida)
SAIDA.parent.mkdir(parents=True, exist_ok=True)
for lado in LADOS:
    img = base if lado == base.width else base.resize((lado, lado), Image.LANCZOS)
    destino = SAIDA if len(LADOS) == 1 else SAIDA.with_name(f"{SAIDA.stem}-{lado}{SAIDA.suffix}")
    img.save(destino, "PNG", optimize=True)
    print(destino, img.size)
