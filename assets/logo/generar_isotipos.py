"""Genera los isotipos ADOVVE (versión 2) en SVG.
Concepto: la VV de ADOVVE invertida = M = techos de casa.
Uso:  python assets/logo/generar_isotipos.py
"""
from pathlib import Path

OUT = Path(__file__).parent / "v2"
OUT.mkdir(exist_ok=True)

ORANGE, ONYX, WHITE, PAPER = "#FF6A00", "#363837", "#FFFFFF", "#F7F6F4"


def mark_monograma(c, uid):
    """1 · Monograma A·M: triángulo sólido (la A) + segundo techo detrás."""
    tri = "40,140 80,70 120,140"
    return f"""<g transform="translate(-5,-6)">
    <mask id="{uid}"><rect x="-50" y="-50" width="300" height="300" fill="white"/>
      <polygon points="{tri}" fill="black" stroke="black" stroke-width="36" stroke-linejoin="round"/></mask>
    <path d="M98 138 L132 78 L166 138" fill="none" stroke="{c}" stroke-width="22" stroke-linecap="round" stroke-linejoin="round" mask="url(#{uid})"/>
    <polygon points="{tri}" fill="{c}" stroke="{c}" stroke-width="14" stroke-linejoin="round"/>
  </g>"""


def mark_casas(c, uid):
    """2 · Casas en fila: dos casas sólidas superpuestas forman la M."""
    front = "30,100 65,65 100,100 100,148 30,148"
    back = "80,100 115,65 150,100 150,148 80,148"
    return f"""<g transform="translate(10,-6)">
    <mask id="{uid}b"><rect x="-50" y="-50" width="300" height="300" fill="white"/>
      <polygon points="{front}" fill="black" stroke="black" stroke-width="30" stroke-linejoin="round"/></mask>
    <mask id="{uid}f"><rect x="-50" y="-50" width="300" height="300" fill="white"/>
      <path d="M57 160 V127 a8 8 0 0 1 16 0 V160 Z" fill="black"/></mask>
    <polygon points="{back}" fill="{c}" stroke="{c}" stroke-width="10" stroke-linejoin="round" mask="url(#{uid}b)"/>
    <polygon points="{front}" fill="{c}" stroke="{c}" stroke-width="10" stroke-linejoin="round" mask="url(#{uid}f)"/>
  </g>"""


def mark_linea(c, uid):
    """3 · Línea continua: un solo trazo dibuja los dos techos y la puerta."""
    return f"""<g transform="translate(-10,-5)">
    <path d="M92 120 V150 H40 V95 L75 60 L110 95 L145 60 L180 95 V150 H128 V120" fill="none" stroke="{c}" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/>
  </g>"""


def mark_sonrisa(c, uid):
    """4 · Techo que sonríe: la M de techos + la O de ADOVVE como sonrisa/bienvenida."""
    return f"""<g transform="translate(-10,-18)">
    <path d="M30 106 L70 66 L110 106 L150 66 L190 106" fill="none" stroke="{c}" stroke-width="22" stroke-linejoin="miter"/>
    <path d="M84 148 A26 26 0 0 0 136 148" fill="none" stroke="{c}" stroke-width="22"/>
  </g>"""


MARKS = {
    "1-monograma": mark_monograma,
    "2-casas-en-fila": mark_casas,
    "3-linea-continua": mark_linea,
    "4-techo-sonrisa": mark_sonrisa,
}

# nombre: (fondo, color del isotipo, ¿con fondo?)
VARIANTS = {
    "naranja": (ORANGE, WHITE, True),   # perfil de redes / app
    "onyx": (ONYX, ORANGE, True),
    "claro": (PAPER, ORANGE, True),
    "solo": (None, ORANGE, False),      # sin fondo, para web
    "solo-onyx": (None, ONYX, False),
    "solo-blanco": (None, WHITE, False),
}


def build(name, fn, variant):
    bg, color, tile = VARIANTS[variant]
    uid = f"m{abs(hash(name + variant)) % 10**6}"
    inner = fn(color, uid)
    if tile:
        body = f"""<rect width="200" height="200" rx="48" fill="{bg}"/>
  <g transform="translate(100,100) scale(.74) translate(-100,-100)">{inner}</g>"""
    else:
        body = inner
    return f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="200" height="200" role="img" aria-label="ADOVVE isotipo">
  {body}
</svg>
"""


for name, fn in MARKS.items():
    for v in VARIANTS:
        (OUT / f"{name}-{v}.svg").write_text(build(name, fn, v), encoding="utf-8")
print("Generados:", len(MARKS) * len(VARIANTS), "archivos en", OUT)
