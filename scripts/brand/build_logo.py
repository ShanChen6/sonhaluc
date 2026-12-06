"""Dựng logo Sơn Hà Lục (SVG) từ font OFL và dữ liệu Natural Earth (public domain).

Chạy:  python3 build_logo.py <thư-mục-font> <ne_50m_admin_0_countries.geojson> <thư-mục-ra>
Font cần: PlayfairDisplaySC.ttf (900), CormorantSC.ttf (700), NotoSerifTC.ttf (900).
Chữ được đổi thành path nên SVG ra không cần font khi hiển thị.
Cần: pip install fonttools. Font tải từ Google Fonts (OFL), không đưa vào repo.
Cách gắn kết quả vào game: docs/design/art-pipeline.md mục 4 "Logo và biểu tượng".
"""

import json
import math
import sys
from pathlib import Path

from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont

FONT_DIR, GEO, OUT = Path(sys.argv[1]), Path(sys.argv[2]), Path(sys.argv[3])
OUT.mkdir(parents=True, exist_ok=True)

# ---------------------------------------------------------------- bảng màu
TEAL_BG = "#12252a"
TEAL = "#24474b"
TEAL_DARK = "#173236"
GOLD = "#d9a441"
GOLD_LIGHT = "#f3d58a"
RED = "#a8301f"
RED_DARK = "#6e1a10"
INK = "#2a1a10"
PAPER = "#ecdcb6"
PAPER_EDGE = "#d2b47c"
MAP_INK = "#5b3d22"


def f(v: float) -> str:
    return f"{v:.1f}".rstrip("0").rstrip(".")


# ---------------------------------------------------------------- chữ → path
class Font:
    def __init__(self, path: Path):
        self.tt = TTFont(path)
        self.gs = self.tt.getGlyphSet()
        self.cmap = self.tt.getBestCmap()
        self.upm = self.tt["head"].unitsPerEm
        self.hmtx = self.tt["hmtx"]

    def advance(self, ch: str) -> float:
        return self.hmtx[self.cmap[ord(ch)]][0]

    def glyph(self, ch: str, x: float, y: float, size: float, sx: float = 1.0) -> str:
        name = self.cmap[ord(ch)]
        pen = SVGPathPen(self.gs, ntos=f)
        s = size / self.upm
        self.gs[name].draw(TransformPen(pen, (s * sx, 0, 0, -s, x, y)))
        return pen.getCommands()

    def width(self, text: str, size: float, tracking: float = 0.0, sizes=None) -> float:
        total = 0.0
        for i, ch in enumerate(text):
            sz = sizes[i] if sizes else size
            total += self.advance(ch) * sz / self.upm + tracking
        return total - tracking

    def line(self, text: str, cx: float, y: float, size: float, tracking: float = 0.0, sizes=None) -> str:
        x = cx - self.width(text, size, tracking, sizes) / 2
        out = []
        for i, ch in enumerate(text):
            sz = sizes[i] if sizes else size
            if ch != " ":
                out.append(self.glyph(ch, x, y, sz))
            x += self.advance(ch) * sz / self.upm + tracking
        return "".join(out)


TITLE = Font(FONT_DIR / "PlayfairDisplaySC.ttf")
SUB = Font(FONT_DIR / "CormorantSC.ttf")
HAN = Font(FONT_DIR / "NotoSerifTC.ttf")

# ---------------------------------------------------------------- bản đồ
geo = json.loads(GEO.read_text())


def polygons(a3: str):
    for feat in geo["features"]:
        if feat["properties"].get("ADM0_A3") == a3:
            g = feat["geometry"]
            return g["coordinates"] if g["type"] == "MultiPolygon" else [g["coordinates"]]
    return []


def simplify(pts, eps):
    """Douglas–Peucker."""
    if len(pts) < 3:
        return pts
    (x1, y1), (x2, y2) = pts[0], pts[-1]
    dx, dy = x2 - x1, y2 - y1
    norm = math.hypot(dx, dy) or 1e-9
    best, idx = -1.0, 0
    for i in range(1, len(pts) - 1):
        d = abs(dy * (pts[i][0] - x1) - dx * (pts[i][1] - y1)) / norm
        if d > best:
            best, idx = d, i
    if best <= eps:
        return [pts[0], pts[-1]]
    return simplify(pts[: idx + 1], eps)[:-1] + simplify(pts[idx:], eps)


class Projection:
    """Phép chiếu đẳng chữ nhật, kinh tuyến `lon0` nằm ở x = cx."""

    def __init__(self, lon0, lat0, cx, cy, k):
        self.lon0, self.lat0, self.cx, self.cy, self.k = lon0, lat0, cx, cy, k
        self.kx = k * math.cos(math.radians(16))

    def __call__(self, lon, lat):
        return self.cx + (lon - self.lon0) * self.kx, self.cy - (lat - self.lat0) * self.k


def geo_path(a3, proj, eps, min_pts=0):
    out = []
    for poly in polygons(a3):
        ring = [proj(lon, lat) for lon, lat in poly[0]]
        if len(ring) < min_pts:
            continue
        half = len(ring) // 2
        ring = simplify(ring[: half + 1], eps)[:-1] + simplify(ring[half:], eps)
        if len(ring) < 3:
            continue
        out.append("M" + "L".join(f"{f(x)},{f(y)}" for x, y in ring) + "Z")
    return "".join(out)


# Hoàng Sa và Trường Sa: một số đảo, đá tiêu biểu (toạ độ gần đúng).
HOANG_SA = [(111.2, 15.78), (111.6, 16.53), (111.75, 16.45), (112.33, 16.83), (112.27, 16.98),
            (112.73, 16.67), (112.6, 16.95), (111.5, 16.2), (112.0, 16.25)]
TRUONG_SA = [(114.33, 11.43), (114.28, 11.05), (114.4, 10.68), (114.37, 10.18), (114.36, 10.38),
             (114.48, 10.38), (114.33, 9.88), (111.92, 8.64), (112.92, 7.89), (113.3, 8.1),
             (113.68, 8.97), (114.1, 9.5), (115.0, 10.6), (112.5, 9.6), (113.0, 10.9)]

# Vài địa danh của các phần (đánh dấu nhỏ, không ghi chữ trên logo).
SITES = [(106.75, 20.9), (105.9, 20.25), (106.1, 21.2), (105.4, 19.97), (107.58, 16.46),
         (108.9, 13.95), (106.2, 10.35)]
CAPITAL = (105.85, 21.03)


# ---------------------------------------------------------------- hình trang trí
def spiral(cx, cy, r, turns=1.6, start=0.0, cw=True, steps=40):
    pts = []
    for i in range(steps + 1):
        t = i / steps
        a = start + (1 if cw else -1) * t * turns * 2 * math.pi
        rr = r * (1 - 0.82 * t)
        pts.append((cx + rr * math.cos(a), cy + rr * math.sin(a)))
    return "M" + "L".join(f"{f(x)},{f(y)}" for x, y in pts)


def cloud(cx, cy, s, flip=False, with_tail=True):
    """Mây tường vân: chùm cung tròn có xoáy."""
    m = -1 if flip else 1

    def X(v):
        return cx + m * v * s

    def Y(v):
        return cy + v * s

    body = (
        f"M{f(X(-60))},{f(Y(14))}"
        f"C{f(X(-74))},{f(Y(14))} {f(X(-76))},{f(Y(-6))} {f(X(-60))},{f(Y(-8))}"
        f"C{f(X(-62))},{f(Y(-28))} {f(X(-36))},{f(Y(-34))} {f(X(-28))},{f(Y(-18))}"
        f"C{f(X(-24))},{f(Y(-44))} {f(X(14))},{f(Y(-46))} {f(X(14))},{f(Y(-20))}"
        f"C{f(X(26))},{f(Y(-34))} {f(X(52))},{f(Y(-24))} {f(X(44))},{f(Y(-4))}"
        f"C{f(X(70))},{f(Y(-8))} {f(X(76))},{f(Y(14))} {f(X(56))},{f(Y(14))}Z"
    )
    curls = [
        spiral(X(-6), Y(-20), 14 * s, 1.5, 0.3, not flip),
        spiral(X(-48), Y(-6), 9 * s, 1.4, 3.6, flip),
        spiral(X(34), Y(-4), 9 * s, 1.4, 3.3, not flip),
    ]
    tail = f"M{f(X(56))},{f(Y(14))}C{f(X(80))},{f(Y(14))} {f(X(96))},{f(Y(8))} {f(X(112))},{f(Y(18))}"
    return (
        f'<path d="{body}" fill="url(#cloud)" stroke="{INK}" stroke-width="{f(3.2 * s)}" stroke-linejoin="round"/>'
        f'<path d="{"".join(curls)}" fill="none" stroke="#8a6326" stroke-width="{f(2.2 * s)}" stroke-linecap="round"/>'
        + (f'<path d="{tail}" fill="none" stroke="{GOLD}" stroke-width="{f(3 * s)}" stroke-linecap="round"/>' if with_tail else "")
    )


def peak(cx, top, w, base, m):
    h = base - top

    def P(x, y):
        return f"{f(500 + m * (x - 500))},{f(y)}"

    body = (
        f"M{P(cx - w, base)}C{P(cx - w * .55, base - h * .35)} {P(cx - w * .35, top + h * .25)} {P(cx - w * .12, top + 6)}"
        f"Q{P(cx, top - 6)} {P(cx + w * .14, top + 8)}"
        f"C{P(cx + w * .4, top + h * .3)} {P(cx + w * .6, base - h * .3)} {P(cx + w, base)}Z"
    )
    ridges = (
        f"M{P(cx - w * .05, top + 10)}C{P(cx + w * .1, top + h * .35)} {P(cx - w * .15, top + h * .6)} {P(cx - w * .05, base - 6)}"
        f"M{P(cx + w * .2, top + h * .25)}Q{P(cx + w * .45, top + h * .55)} {P(cx + w * .4, base - 10)}"
        f"M{P(cx - w * .35, top + h * .4)}Q{P(cx - w * .45, top + h * .7)} {P(cx - w * .6, base - 8)}"
    )
    return (
        f'<path d="{body}" fill="url(#mtn)" stroke="{GOLD}" stroke-width="2.6" stroke-linejoin="round"/>'
        f'<path d="{ridges}" fill="none" stroke="{GOLD}" stroke-width="1.5" stroke-linecap="round" opacity=".7"/>'
    )


def mountains(flip=False):
    m = -1 if flip else 1
    return peak(206, 272, 74, 440, m) + peak(300, 296, 80, 440, m) + peak(244, 336, 70, 450, m)


def flame(cx, base, h, flip=False):
    m = -1 if flip else 1
    w = h * 0.42

    def P(x, y):
        return f"{f(cx + m * x)},{f(base - y)}"

    outer = (
        f"M{P(0, 0)}C{P(-w, 0)} {P(-w * 1.1, h * .45)} {P(-w * .35, h * .7)}"
        f"C{P(-w * .3, h * .5)} {P(-w * .1, h * .45)} {P(-w * .05, h * .55)}"
        f"C{P(-w * .2, h * .8)} {P(w * .1, h * .9)} {P(w * .15, h)}"
        f"C{P(w * .2, h * .8)} {P(w * .6, h * .7)} {P(w * .45, h * .45)}"
        f"C{P(w * .7, h * .5)} {P(w * .8, h * .62)} {P(w * .78, h * .72)}"
        f"C{P(w * 1.2, h * .4)} {P(w * .9, 0)} {P(0, 0)}Z"
    )
    inner = (
        f"M{P(0, h * .06)}C{P(-w * .5, h * .06)} {P(-w * .4, h * .35)} {P(-w * .05, h * .48)}"
        f"C{P(w * .05, h * .38)} {P(w * .3, h * .35)} {P(w * .3, h * .22)}"
        f"C{P(w * .45, h * .2)} {P(w * .4, h * .06)} {P(0, h * .06)}Z"
    )
    return (
        f'<path d="{outer}" fill="url(#fire)" stroke="{INK}" stroke-width="2.4" stroke-linejoin="round"/>'
        f'<path d="{inner}" fill="{GOLD_LIGHT}" opacity=".85"/>'
    )


def wave_row(y, x0, x1, step, amp):
    """Một dải sóng: thân sóng teal, mép vàng, mỗi ngọn cuộn xoáy; thấp dần về hai bên."""
    crests = []
    x = x0
    d = f"M{f(x0)},{f(y + 80)}L{f(x0)},{f(y)}"
    mid = (x0 + x1) / 2
    half = (x1 - x0) / 2
    while x < x1 - step * .5:
        t = abs(x + step / 2 - mid) / half
        a = amp * (1 - .65 * t * t)
        yy = y + (amp - a) * .6
        cx = x + step * .55
        d += (
            f"L{f(x)},{f(yy)}"
            f"C{f(x + step * .2)},{f(yy)} {f(x + step * .35)},{f(yy - a)} {f(cx)},{f(yy - a)}"
            f"C{f(cx + step * .22)},{f(yy - a)} {f(cx + step * .3)},{f(yy - a * .45)} {f(cx + step * .12)},{f(yy - a * .4)}"
            f"C{f(cx + step * .3)},{f(yy - a * .2)} {f(x + step * .9)},{f(yy)} {f(x + step)},{f(yy)}"
        )
        crests.append((cx, yy - a * .62, a * .34))
        x += step
    d += f"L{f(x)},{f(y + 80)}Z"
    curls = "".join(spiral(cx, cy, r, 1.3, -0.4, True, 24) for cx, cy, r in crests)
    return d, curls


# ---------------------------------------------------------------- dựng logo
def defs(prefix=""):
    return f"""<defs>
<linearGradient id="gold" x1="0" y1="0" x2="0" y2="1">
  <stop offset="0" stop-color="#fff1bf"/><stop offset=".42" stop-color="#e2b257"/>
  <stop offset=".58" stop-color="#9c6a24"/><stop offset="1" stop-color="#f0cb72"/>
</linearGradient>
<linearGradient id="red" x1="0" y1="0" x2="0" y2="1">
  <stop offset="0" stop-color="#d24a2e"/><stop offset=".55" stop-color="{RED}"/><stop offset="1" stop-color="{RED_DARK}"/>
</linearGradient>
<linearGradient id="mtn" x1="0" y1="0" x2="0" y2="1">
  <stop offset="0" stop-color="#3f6d6c"/><stop offset="1" stop-color="{TEAL_DARK}"/>
</linearGradient>
<linearGradient id="sea" x1="0" y1="0" x2="0" y2="1">
  <stop offset="0" stop-color="#386366"/><stop offset="1" stop-color="#14292d"/>
</linearGradient>
<linearGradient id="fire" x1="0" y1="1" x2="0" y2="0">
  <stop offset="0" stop-color="#e2672a"/><stop offset=".6" stop-color="#c0391f"/><stop offset="1" stop-color="#8a1f12"/>
</linearGradient>
<linearGradient id="cloud" x1="0" y1="0" x2="0" y2="1">
  <stop offset="0" stop-color="#f4e2b4"/><stop offset="1" stop-color="#cfa865"/>
</linearGradient>
<linearGradient id="paper" x1="0" y1="0" x2="1" y2="0">
  <stop offset="0" stop-color="{PAPER_EDGE}"/><stop offset=".12" stop-color="{PAPER}"/>
  <stop offset=".44" stop-color="#f1e3c0"/><stop offset=".5" stop-color="#b99a62"/>
  <stop offset=".56" stop-color="#f1e3c0"/><stop offset=".88" stop-color="{PAPER}"/><stop offset="1" stop-color="{PAPER_EDGE}"/>
</linearGradient>
<filter id="shadow" x="-10%" y="-10%" width="120%" height="130%">
  <feDropShadow dx="0" dy="6" stdDeviation="6" flood-color="#000" flood-opacity=".55"/>
</filter>
</defs>"""


LEFT_PAGE = "M500,118C430,98 320,86 246,92L252,390C330,385 440,392 500,404Z"
RIGHT_PAGE = "M500,118C570,98 680,86 754,92L748,390C670,385 560,392 500,404Z"


def book():
    proj = Projection(lon0=110.6, lat0=15.5, cx=500, cy=248, k=17.2)
    pages = LEFT_PAGE + RIGHT_PAGE
    parts = []
    # bìa và gáy
    parts.append(
        '<path d="M500,128C420,108 310,96 230,100L238,404C320,398 440,408 500,420C560,408 680,398 762,404L770,100C690,96 580,108 500,128Z"'
        f' fill="url(#red)" stroke="{INK}" stroke-width="3" stroke-linejoin="round"/>'
    )
    # độ dày tập giấy
    for dy, col in ((12, "#b8955a"), (8, "#cdb07a"), (4, "#dcc394")):
        parts.append(f'<path d="{pages}" transform="translate(0 {dy})" fill="{col}" stroke="{MAP_INK}" stroke-width="1"/>')
    parts.append(f'<path d="{pages}" fill="url(#paper)" stroke="{MAP_INK}" stroke-width="1.6"/>')
    # bản đồ, cắt theo hai trang
    parts.append(f'<clipPath id="pg"><path d="{pages}"/></clipPath><g clip-path="url(#pg)">')
    grid = []
    for lon in range(96, 126, 2):
        x, _ = proj(lon, 0)
        grid.append(f"M{f(x)},80V420")
    for lat in range(6, 28, 2):
        _, y = proj(0, lat)
        grid.append(f"M230,{f(y)}H770")
    parts.append(f'<path d="{"".join(grid)}" stroke="{MAP_INK}" stroke-width=".6" opacity=".35" fill="none"/>')
    for a3 in ("CHN", "LAO", "KHM", "THA", "MMR"):
        p = geo_path(a3, proj, 0.6, min_pts=40 if a3 == "CHN" else 0)
        if p:
            parts.append(f'<path d="{p}" fill="#dccaa0" stroke="#9c845a" stroke-width=".7" stroke-linejoin="round"/>')
    vn = geo_path("VNM", proj, 0.35)
    parts.append(f'<path d="{vn}" fill="#e6c27a" stroke="{MAP_INK}" stroke-width="1.6" stroke-linejoin="round"/>')
    parts.append(f'<path d="{vn}" fill="none" stroke="{RED}" stroke-width=".9" stroke-dasharray="3 2" transform="translate(0 0)" opacity=".7"/>')
    # quần đảo
    for lon, lat in HOANG_SA + TRUONG_SA:
        x, y = proj(lon, lat)
        parts.append(f'<circle cx="{f(x)}" cy="{f(y)}" r="1.5" fill="{MAP_INK}"/>')
    for name, (lon, lat) in (("Hoàng Sa", (112.0, 17.6)), ("Trường Sa", (113.4, 12.2))):
        x, y = proj(lon, lat)
        parts.append(f'<path d="{SUB.line(name, x, y, 10, 0.6)}" fill="{MAP_INK}"/>')
    x, y = proj(113.2, 14.4)
    parts.append(f'<path d="{SUB.line("BIỂN ĐÔNG", x, y, 11, 2.2)}" fill="{MAP_INK}" opacity=".8"/>')
    # dấu địa danh
    for lon, lat in SITES:
        x, y = proj(lon, lat)
        parts.append(f'<rect x="{f(x - 2.4)}" y="{f(y - 2.4)}" width="4.8" height="4.8" fill="{RED}" stroke="{INK}" stroke-width=".6"/>')
    x, y = proj(*CAPITAL)
    parts.append(f'<path d="M{f(x)},{f(y - 4.5)}L{f(x + 4)},{f(y + 3)}L{f(x - 4)},{f(y + 3)}Z" fill="{RED}" stroke="{INK}" stroke-width=".6"/>')
    # la bàn hai góc
    parts.append(compass(300, 345, 22))
    parts.append(compass(700, 340, 26))
    # bóng gáy sách
    parts.append("</g>")
    # viền trang
    for p in (LEFT_PAGE, RIGHT_PAGE):
        parts.append(f'<path d="{p}" fill="none" stroke="{MAP_INK}" stroke-width="1" opacity=".55" transform="translate(500 254) scale(.94) translate(-500 -254)"/>')
    parts.append(f'<path d="M500,118L500,404" stroke="{MAP_INK}" stroke-width="1.4" opacity=".7"/>')
    return "".join(parts)


def compass(cx, cy, r):
    star = []
    for i in range(8):
        a = i * math.pi / 4 - math.pi / 2
        rr = r if i % 2 == 0 else r * 0.55
        a1, a2 = a - 0.32 if i % 2 == 0 else a - 0.4, a + 0.32 if i % 2 == 0 else a + 0.4
        w = r * 0.2
        p1 = (cx + rr * math.cos(a), cy + rr * math.sin(a))
        p2 = (cx + w * math.cos(a + math.pi / 2), cy + w * math.sin(a + math.pi / 2))
        p3 = (cx + w * math.cos(a - math.pi / 2), cy + w * math.sin(a - math.pi / 2))
        star.append(
            f'<path d="M{f(cx)},{f(cy)}L{f(p1[0])},{f(p1[1])}L{f(p2[0])},{f(p2[1])}Z" fill="{MAP_INK}"/>'
            f'<path d="M{f(cx)},{f(cy)}L{f(p1[0])},{f(p1[1])}L{f(p3[0])},{f(p3[1])}Z" fill="{"#e6c27a" if i % 2 == 0 else "#c9a46a"}" stroke="{MAP_INK}" stroke-width=".5"/>'
        )
    return (
        f'<circle cx="{f(cx)}" cy="{f(cy)}" r="{f(r * .72)}" fill="none" stroke="{MAP_INK}" stroke-width=".8"/>'
        f'<circle cx="{f(cx)}" cy="{f(cy)}" r="{f(r * .82)}" fill="none" stroke="{MAP_INK}" stroke-width=".5" stroke-dasharray="1.5 1.5"/>'
        + "".join(star)
        + f'<path d="{SUB.glyph("B", cx - 3.2, cy - r - 3, 9)}" fill="{RED}"/>'
    )


def waves():
    out = []
    for y, amp, step, x0, x1, fill in ((412, 40, 74, 150, 850, "#2c5558"), (440, 34, 66, 120, 880, "url(#sea)")):
        body, curls = wave_row(y, x0, x1, step, amp)
        out.append(f'<path d="{body}" fill="{fill}" stroke="{GOLD}" stroke-width="3" stroke-linejoin="round"/>')
        out.append(f'<path d="{curls}" fill="none" stroke="{GOLD_LIGHT}" stroke-width="2.4" stroke-linecap="round"/>')
    # ngấn sóng
    lines = "".join(
        f"M{f(x)},{f(462 + (i % 2) * 7)}q18,-8 36,0" for i, x in enumerate(range(190, 800, 50))
    )
    out.append(f'<path d="{lines}" fill="none" stroke="{GOLD}" stroke-width="1.6" opacity=".6"/>')
    return "".join(out)


def emblem():
    return (
        '<g filter="url(#shadow)">'
        + cloud(262, 190, 1.0, flip=False)
        + cloud(738, 190, 1.0, flip=True)
        + flame(206, 276, 50)
        + flame(794, 276, 50, flip=True)
        + mountains()
        + mountains(flip=True)
        + '<g transform="translate(500 250) scale(.84) translate(-500 -250)">' + book() + "</g>"
        + "</g>"
        + '<g mask="url(#wavm)">' + waves() + "</g>"
        + cloud(176, 420, 0.8, flip=True, with_tail=False)
        + cloud(824, 420, 0.8, flip=False, with_tail=False)
    )


def wave_mask_clip():
    # cắt phần dưới của dải sóng cho gọn
    return '<linearGradient id="fade" x1="0" y1="0" x2="0" y2="1"><stop offset=".62" stop-color="#fff"/><stop offset=".72" stop-color="#000"/></linearGradient><radialGradient id="fadeX" cx=".5" cy=".5" r=".5"><stop offset=".72" stop-color="#fff"/><stop offset="1" stop-color="#000"/></radialGradient><mask id="embm"><rect x="0" y="0" width="1000" height="680" fill="url(#fade)"/></mask><mask id="wavm"><ellipse cx="500" cy="420" rx="392" ry="78" fill="url(#fadeX)"/></mask>'


def title(cx=500, base=612, size=118):
    text = "SƠN HÀ LỤC"
    big = size * 1.16
    sizes = [big if i in (0, 4, 7) else size for i in range(len(text))]
    d = TITLE.line(text, cx, base, size, tracking=4, sizes=sizes)
    return (
        f'<g filter="url(#shadow)"><path d="{d}" fill="{INK}" stroke="{INK}" stroke-width="12" stroke-linejoin="round"/></g>'
        f'<path d="{d}" fill="none" stroke="url(#gold)" stroke-width="6.5" stroke-linejoin="round"/>'
        f'<path d="{d}" fill="url(#red)"/>'
        f'<path d="{d}" fill="none" stroke="#ffe3a0" stroke-width=".9" opacity=".55" transform="translate(0 -1.2)"/>'
    )


SUBTITLE = "TỪ BẠCH ĐẰNG ĐẾN ĐỐNG ĐA"


def subtitle(cx=500, base=680, size=28):
    d = SUB.line(SUBTITLE, cx - 24, base, size, tracking=3.2)
    w = SUB.width(SUBTITLE, size, 3.2)
    return f'<path d="{d}" fill="url(#gold)" stroke="{INK}" stroke-width=".6"/>' + seal(cx - 24 + w / 2 + 22, base - 30, 22)


def seal(x, y, w):
    """Ấn son dọc ba chữ 山河錄 (Sơn Hà Lục)."""
    h = w * 2.35
    rough = (
        f"M{f(x + 1)},{f(y)}L{f(x + w - 2)},{f(y + 1)}L{f(x + w)},{f(y + h * .5)}L{f(x + w - 1)},{f(y + h)}"
        f"L{f(x + 2)},{f(y + h - 1)}L{f(x)},{f(y + h * .45)}Z"
    )
    cs = w * 0.66
    chars = "".join(
        HAN.glyph(ch, x + (w - cs) / 2, y + w * 0.12 + cs * (i + 1) * 1.02 - cs * 0.12, cs)
        for i, ch in enumerate("山河錄")
    )
    return f'<path d="{rough}" fill="{RED}"/><path d="{chars}" fill="#f3e2c0"/>' + (
        f'<rect x="{f(x + 2.5)}" y="{f(y + 2.5)}" width="{f(w - 5)}" height="{f(h - 5)}" fill="none" stroke="#f3e2c0" stroke-width="1.2"/>'
    )


def svg(viewbox, body, bg=None, title_text="Sơn Hà Lục"):
    bgrect = ""
    if bg:
        bgrect = bg
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{viewbox}" role="img" aria-label="{title_text}">'
        f"<title>{title_text}</title>{defs()}{bgrect}{body}</svg>\n"
    )


def background(w, h):
    lines = "".join(f"M{x},0V{h}" for x in range(0, w + 1, 60)) + "".join(f"M0,{y}H{w}" for y in range(0, h + 1, 60))
    return (
        '<radialGradient id="vig" cx=".5" cy=".45" r=".75"><stop offset="0" stop-color="#1c3539"/>'
        f'<stop offset="1" stop-color="#0b171a"/></radialGradient>'
        f'<rect width="{w}" height="{h}" fill="url(#vig)"/>'
        f'<path d="{lines}" stroke="#3b5a5c" stroke-width="1" opacity=".35"/>'
    )


logo_body = f'{wave_mask_clip()}<g>{emblem()}</g>{title()}{subtitle()}'
(OUT / "logo.svg").write_text(svg("60 70 880 650", logo_body))

# Bản chỉ có chữ (dùng ở thanh trên cùng).
word = title(cx=500, base=150, size=118)
(OUT / "wordmark.svg").write_text(svg("80 20 840 170", word))

# Ảnh OG 1200×630.
og = (
    background(1200, 630)
    + f'<g transform="translate(600 318) scale(.86) translate(-500 -400)">{logo_body}</g>'
)
(OUT / "og.svg").write_text(svg("0 0 1200 630", og))


# Biểu tượng nhỏ (favicon).
def icon():
    proj = Projection(lon0=105.8, lat0=15.6, cx=43.5, cy=32, k=1.45)
    vn = geo_path("VNM", proj, 0.25, min_pts=200)
    lp = "M32,17C26,14.5 17,13.5 10,14L10.5,49C17,48.5 26,49 32,51.5Z"
    rp = "M32,17C38,14.5 47,13.5 54,14L53.5,49C47,48.5 38,49 32,51.5Z"
    grid = "".join(f"M{x},14V50" for x in (16, 22, 28)) + "".join(f"M10,{y}H32" for y in (22, 30, 38, 46))
    return (
        f'<rect width="64" height="64" rx="12" fill="{TEAL_BG}"/>'
        f'<path d="M32,19C25,16 14,15.5 7,16L7.5,52C15,51 25,52 32,54.5C39,52 49,51 56.5,52L57,16C50,15.5 39,16 32,19Z" fill="{RED}" stroke="{GOLD}" stroke-width="1.6" stroke-linejoin="round"/>'
        f'<path d="{lp}{rp}" fill="{PAPER}" stroke="{INK}" stroke-width="1"/>'
        f'<clipPath id="lp"><path d="{lp}"/></clipPath><path d="{grid}" stroke="{MAP_INK}" stroke-width=".7" opacity=".6" clip-path="url(#lp)"/>'
        f'<path d="{vn}" fill="{RED}" stroke="{RED_DARK}" stroke-width=".5" stroke-linejoin="round"/>'
        f'<path d="M32,17V51.5" stroke="{INK}" stroke-width="1"/>'
    )


(OUT / "icon.svg").write_text(svg("0 0 64 64", icon()))
print("ok", [p.name for p in OUT.iterdir()])
