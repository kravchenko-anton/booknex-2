"""Inverted Apple Books marks. Curve matches the real icon, flipped 180."""
import math
from pathlib import Path

OUT = Path(__file__).resolve().parent

TILE = "#F4F3F2"
INK = "#18191B"
RX = 226


def sag_arc(x0, x1, y, sagitta, n=40):
    pts = []
    for i in range(n + 1):
        t = i / n
        x = x0 + (x1 - x0) * t
        yy = y + sagitta * math.sin(math.pi * t)
        pts.append((x, yy))
    return pts


def corner(cx, cy, radius, a0, a1, n=10):
    pts = []
    for i in range(n + 1):
        a = a0 + (a1 - a0) * i / n
        pts.append((cx + radius * math.cos(a), cy + radius * math.sin(a)))
    return pts


def page_points(x0, x1, yt, yb, dip, radius):
    """One page of an Apple Books icon, turned upside down.

    The concave page-curl sits on top. The bottom is flat, with the same
    generous corner the original icon has on its top edge.
    """
    r = min(radius, (x1 - x0) * 0.46, max(8, (yb - yt) * 0.45))
    pts = []
    pts += sag_arc(x0 + r, x1 - r, yt, dip)
    pts += corner(x1 - r, yt + r, r, -math.pi / 2, 0)[1:]
    pts.append((x1, yb - r))
    pts += corner(x1 - r, yb - r, r, 0, math.pi / 2)[1:]
    pts.append((x0 + r, yb))
    pts += corner(x0 + r, yb - r, r, math.pi / 2, math.pi)[1:]
    pts.append((x0, yt + r))
    pts += corner(x0 + r, yt + r, r, math.pi, math.pi * 1.5)[1:]
    return pts


def path_d(pts):
    cmds = [f"M {pts[0][0]:.1f} {pts[0][1]:.1f}"]
    cmds += [f"L {x:.1f} {y:.1f}" for x, y in pts[1:]]
    cmds.append("Z")
    return " ".join(cmds)


def book_paths(page_w, gutter, side, dip, radius, count):
    total_w = count * page_w + (count - 1) * gutter
    # Shoulders are the top of the mark. Flat bottoms are the bottom.
    # Nudge up slightly: the scoop removes weight from the top.
    yt = 512 - side / 2 - 16
    yb = yt + side
    x = 512 - total_w / 2
    paths = []
    for i in range(count):
        x0 = x + i * (page_w + gutter)
        x1 = x0 + page_w
        paths.append(path_d(page_points(x0, x1, yt, yb, dip, radius)))
    return paths


def svg(paths, fill=INK, tile=TILE):
    body = "\n".join(f'  <path d="{d}" fill="{fill}"/>' for d in paths)
    return f"""<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024" viewBox="0 0 1024 1024">
  <rect width="1024" height="1024" rx="{RX}" fill="{tile}"/>
{body}
</svg>
"""


# page_w, gutter, side, dip, radius, pages
VARIANTS = [
    ("01-classic", "Classic", (318, 40, 460, 72, 48, 2)),
    ("02-deep", "Deep", (318, 40, 450, 118, 46, 2)),
    ("03-soft", "Soft", (328, 36, 440, 36, 72, 2)),
    ("04-wide", "Wide", (390, 36, 320, 78, 44, 2)),
    ("05-tall", "Tall", (236, 32, 540, 58, 40, 2)),
    ("06-open", "Open", (286, 100, 460, 68, 46, 2)),
    ("07-shut", "Shut", (348, 14, 460, 74, 50, 2)),
    ("08-trio", "Trio", (204, 28, 460, 52, 36, 3)),
    ("09-round", "Round", (300, 40, 420, 56, 96, 2)),
    ("10-bold", "Bold", (360, 44, 500, 90, 42, 2)),
]


def main():
    for old in OUT.glob("0*.svg"):
        old.unlink()

    sections = []
    for name, label, spec in VARIANTS:
        paths = book_paths(*spec)
        (OUT / f"{name}.svg").write_text(svg(paths), encoding="utf-8")
        sections.append(
            f"""
  <section>
    <img src="{name}.svg?v=6" width="320" height="320" alt="{label}"/>
    <p class="label"><span class="name">{label}</span></p>
  </section>"""
        )
        print("wrote", name)

    (OUT / "preview.html").write_text(
        f"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8"/>
<title>Booknext — inverted books</title>
<style>
  * {{ box-sizing: border-box; margin: 0; padding: 0; }}
  body {{
    background: #0E0E10;
    color: #9F9F9F;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
    padding: 64px 24px 120px;
  }}
  h1 {{ text-align: center; font-size: 15px; font-weight: 500; margin-bottom: 72px; }}
  section {{ display: flex; flex-direction: column; align-items: center; margin-bottom: 88px; }}
  img {{ display: block; width: 320px; height: 320px; }}
  .name {{ margin-top: 22px; color: #F4F3F2; font-size: 14px; font-weight: 500; }}
</style>
</head>
<body>
  <h1>Booknext — inverted books</h1>
  {"".join(sections)}
</body>
</html>
""",
        encoding="utf-8",
    )
    print("wrote preview.html")


if __name__ == "__main__":
    main()
