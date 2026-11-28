from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / "public" / "images" / "products"
OUT.mkdir(parents=True, exist_ok=True)


def flower(cx: float, cy: float, r: float, sw: float = 2.2, petals: int = 8) -> str:
    paths = []
    step = 360 / petals
    for i in range(petals):
        a = i * step
        paths.append(
            f'<path d="M{cx} {cy}C{cx - r * 0.36} {cy - r * 0.5},'
            f'{cx - r * 0.26} {cy - r * 0.94},{cx} {cy - r}'
            f'C{cx + r * 0.26} {cy - r * 0.94},{cx + r * 0.36} {cy - r * 0.5},'
            f'{cx} {cy}Z" transform="rotate({a} {cx} {cy})" />'
        )
    paths.append(f'<circle cx="{cx}" cy="{cy}" r="{r * 0.12}" />')
    paths.append(f'<circle cx="{cx}" cy="{cy}" r="{r * 0.04}" fill="currentColor" stroke="none" />')
    return (
        f'<g fill="none" stroke="currentColor" stroke-width="{sw}" '
        f'stroke-linecap="round" stroke-linejoin="round">'
        + "".join(paths)
        + "</g>"
    )


def leaf(cx: float, cy: float, length: float, angle: float, sw: float = 2.0) -> str:
    w = length * 0.34
    return (
        f'<g transform="rotate({angle} {cx} {cy})" fill="none" '
        f'stroke="currentColor" stroke-width="{sw}" stroke-linecap="round">'
        f'<path d="M{cx} {cy}Q{cx + w} {cy - length * 0.45},'
        f'{cx} {cy - length}Q{cx - w} {cy - length * 0.45},{cx} {cy}Z" />'
        f'<path d="M{cx} {cy - length * 0.12}L{cx} {cy - length * 0.86}" opacity="0.6" />'
        "</g>"
    )


def dots(radius: int, count: int, cx: float, cy: float, r: float, opacity: float) -> str:
    items = []
    for i in range(count):
        a = (360 / count) * i
        import math

        x = cx + radius * math.cos(math.radians(a))
        y = cy + radius * math.sin(math.radians(a))
        items.append(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{r}" />')
    return (
        f'<g fill="currentColor" stroke="none" opacity="{opacity}">'
        + "".join(items)
        + "</g>"
    )


def floral_tile(sw: float = 1.4) -> str:
    return (
        f'<g fill="none" stroke="currentColor" stroke-width="{sw}" stroke-linecap="round">'
        '<path d="M0 100C40 70 60 70 100 100C140 130 160 130 200 100" opacity="0.8" />'
        '<path d="M100 0C70 40 70 60 100 100C130 140 130 160 100 200" opacity="0.8" />'
        '<path d="M44 44C54 34 66 34 76 44C66 54 54 54 44 44Z" />'
        '<path d="M124 124C134 114 146 114 156 124C146 134 134 134 124 124Z" />'
        '<circle cx="100" cy="100" r="4" fill="currentColor" stroke="none" />'
        '<circle cx="0" cy="0" r="2" fill="currentColor" stroke="none" />'
        '<circle cx="200" cy="200" r="2" fill="currentColor" stroke="none" />'
        "</g>"
    )


def parang_tile(sw: float = 1.5) -> str:
    return (
        f'<g fill="none" stroke="currentColor" stroke-width="{sw}" stroke-linecap="round">'
        '<path d="M-40 170C20 130 60 130 100 170C140 210 180 210 240 170" />'
        '<path d="M-40 120C20 80 60 80 100 120C140 160 180 160 240 120" opacity="0.65" />'
        '<path d="M20 150C36 136 52 136 68 150C52 164 36 164 20 150Z" opacity="0.9" />'
        '<path d="M132 142C148 128 164 128 180 142C164 156 148 156 132 142Z" opacity="0.9" />'
        '<circle cx="100" cy="170" r="3" fill="currentColor" stroke="none" />'
        '<circle cx="180" cy="142" r="2" fill="currentColor" stroke="none" />'
        "</g>"
    )


def kawung_tile(sw: float = 1.5) -> str:
    return (
        f'<g fill="none" stroke="currentColor" stroke-width="{sw}">'
        '<ellipse cx="100" cy="60" rx="58" ry="34" />'
        '<ellipse cx="100" cy="140" rx="58" ry="34" />'
        '<ellipse cx="60" cy="100" rx="34" ry="58" />'
        '<ellipse cx="140" cy="100" rx="34" ry="58" />'
        '<circle cx="100" cy="100" r="3.5" fill="currentColor" stroke="none" />'
        '<circle cx="100" cy="60" r="2" fill="currentColor" stroke="none" />'
        '<circle cx="100" cy="140" r="2" fill="currentColor" stroke="none" />'
        "</g>"
    )


def artwork(
    filename: str,
    bg: str,
    ink: str,
    accent: str,
    tile: str,
    *,
    rings: int = 2,
    big: int = 210,
) -> None:
    tile_body = {"floral": floral_tile, "parang": parang_tile, "kawung": kawung_tile}[tile]()
    inner_flowers = []
    for i, (x, y, scale) in enumerate(
        [(150, 190, 0.42), (650, 210, 0.34), (160, 820, 0.36), (640, 800, 0.46)]
    ):
        inner_flowers.append(
            f'<g transform="translate({x} {y}) scale({scale}) translate(-100 -100)" opacity="0.55">'
            + flower(100, 100, 64, 1.6, 10)
            + "</g>"
        )
    sw = 1.6
    rings_svg = "".join(
        f'<circle cx="400" cy="500" r="{big + 34 * i}" opacity="{0.3 - i * 0.06}" />'
        for i in range(rings)
    )
    petals = "".join(
        f'<path d="M400 500C310 430 300 320 400 250C500 320 490 430 400 500Z" '
        f'transform="rotate({a} 400 500)" opacity="0.9" />'
        for a in range(0, 360, 45)
    )
    leaves = "".join(
        leaf(400, 500, 250, a, 1.7)
        for a in (22, 68, 112, 158, 202, 248, 292, 338)
    )
    svg = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 1000" role="img">
  <defs>
    <pattern id="fabric-tile" width="200" height="200" patternUnits="userSpaceOnUse">
      {tile_body}
    </pattern>
    <linearGradient id="sheen" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="{accent}" stop-opacity="0.10" />
      <stop offset="0.45" stop-color="{accent}" stop-opacity="0" />
      <stop offset="0.7" stop-color="{accent}" stop-opacity="0.06" />
      <stop offset="1" stop-color="{accent}" stop-opacity="0.12" />
    </linearGradient>
    <radialGradient id="glow" cx="50%" cy="42%" r="62%">
      <stop offset="0" stop-color="{accent}" stop-opacity="0.22" />
      <stop offset="1" stop-color="{accent}" stop-opacity="0" />
    </radialGradient>
  </defs>
  <rect width="800" height="1000" fill="{bg}" />
  <rect width="800" height="1000" fill="url(#fabric-tile)" color="{ink}" opacity="0.32" />
  <rect width="800" height="1000" fill="url(#glow)" />
  <rect width="800" height="1000" fill="url(#sheen)" />
  <g color="{ink}" fill="none" stroke="currentColor" stroke-width="{sw}" stroke-linecap="round">
    <rect x="34" y="34" width="732" height="932" opacity="0.5" />
    <rect x="48" y="48" width="704" height="904" opacity="0.25" />
    {rings_svg}
    {petals}
    {leaves}
  </g>
  <g color="{ink}">
    {flower(400, 500, 110, 2.1, 8)}
  </g>
  <g color="{ink}">
    {''.join(inner_flowers)}
  </g>
  <g color="{ink}">
    {dots(330, 24, 400, 500, 1.6, 0.45)}
  </g>
  <g color="{accent}" opacity="0.9">
    <path d="M84 900C160 870 210 882 260 918C310 954 360 964 416 936"
      fill="none" stroke="currentColor" stroke-width="1.3" />
    <path d="M716 900C640 870 590 882 540 918"
      fill="none" stroke="currentColor" stroke-width="1.3" opacity="0.7" />
  </g>
</svg>
'''
    (OUT / filename).write_text(svg, encoding="utf-8")


artwork("kurung-indigo.svg", "#16233F", "#D8B878", "#F4EBD8", "floral")
artwork("kurung-cream.svg", "#F4EBD8", "#1B2B4D", "#B8893B", "kawung", big=190)
artwork("kebaya-gold.svg", "#EAD8B4", "#16233F", "#B8893B", "floral", big=200)
artwork("kebaya-indigo.svg", "#1B2B4D", "#F4EBD8", "#D8B878", "parang", rings=3)
artwork("kemeja-indigo.svg", "#101B33", "#D8B878", "#FBF7EC", "parang", big=190)
artwork("kemeja-cream.svg", "#FBF7EC", "#2F4670", "#B8893B", "kawung", big=200)
artwork("kanak-cream.svg", "#F8F2E4", "#B8893B", "#1B2B4D", "floral", big=160, rings=1)
artwork("selendang-gold.svg", "#D8B878", "#101B33", "#F4EBD8", "parang", big=170, rings=1)
artwork("kebaya-deep.svg", "#101B33", "#EAD8B4", "#D8B878", "floral", rings=3, big=220)

print(f"Wrote {len(list(OUT.glob('*.svg')))} artwork files to {OUT}")
