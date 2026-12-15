"""Build the QAIRA "Sprout" logo set from the icon geometry and Baloo Bhaijaan 2 outlines.

The icon *is* the letter q, so the logo reads  [q-icon] + "aira".
Outputs SVGs into <out_dir> and the React glyph data into src/components/logo-data.ts.

Usage: python3 scripts/brand/build_logo.py <out_dir>
Needs: pip install fonttools; npm i (for @fontsource/baloo-bhaijaan-2).
"""
import sys, os, json
from fontTools.ttLib import TTFont
from fontTools.pens.recordingPen import RecordingPen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.transformPen import TransformPen

HERE = os.path.dirname(__file__)
LEAF, FOREST, MINT, ORANGE, WHITE = "#18A957", "#0B5E35", "#E7F7EE", "#FF8A1F", "#FFFFFF"
FONT = os.path.join(HERE, "../../node_modules/@fontsource/baloo-bhaijaan-2/files/baloo-bhaijaan-2-latin-800-normal.woff")

# ---- icon (120 x 120 grid): ring + descending stem = q; two leaves; orange sun ----
RING = dict(cx=51.5, cy=58, r=27, w=17)
STEM = dict(x=70.5, y=36, w=17, h=76)
LEAF_BIG = "M79 40C78.5 26 87.5 14 105.5 10C107.5 26 97.5 38 79 40Z"
LEAF_SMALL = "M79 40C75.5 30 65.5 24 53.5 25C55.5 36 65.5 42 79 40Z"
SUN = dict(cx=23.5, cy=20, r=9)

def icon(ring, big, small, sun):
    return (f'<circle cx="{RING["cx"]}" cy="{RING["cy"]}" r="{RING["r"]}" fill="none" stroke="{ring}" stroke-width="{RING["w"]}"/>'
            f'<rect x="{STEM["x"]}" y="{STEM["y"]}" width="{STEM["w"]}" height="{STEM["h"]}" rx="{STEM["w"]/2}" fill="{ring}"/>'
            f'<path d="{LEAF_BIG}" fill="{big}"/><path d="{LEAF_SMALL}" fill="{small}"/>'
            f'<circle cx="{SUN["cx"]}" cy="{SUN["cy"]}" r="{SUN["r"]}" fill="{sun}"/>')

TONES = {  # ring, big leaf, small leaf, sun, letters, i-dot
    "light": (LEAF, FOREST, "#5CCB8A", ORANGE, FOREST, LEAF),
    "dark": (WHITE, "#5CCB8A", "#B8EBCB", ORANGE, WHITE, "#5CCB8A"),
    "mono-black": ("#000",) * 6,
    "mono-white": ("#fff",) * 6,
}

# ---- place the icon as the q of "qaira" in font units (baseline 0, x-height -500) ----
S = 517 / ((RING["r"] + RING["w"] / 2) * 2)          # ring outer diameter == q bowl height
TY = 16 - (RING["cy"] + RING["r"] + RING["w"] / 2) * S  # ring bottom sits on the baseline overshoot
TX = 31 - (RING["cx"] - RING["r"] - RING["w"] / 2) * S
GAP = 115                                             # room for the leaves before the "a"
TRACK = -12

def letters():
    f = TTFont(FONT); gs = f.getGlyphSet(); cmap = f.getBestCmap()
    x = (STEM["x"] + STEM["w"]) * S + TX + GAP
    out = []
    for ch in "aira":
        g = gs[cmap[ord(ch)]]
        rec = RecordingPen(); g.draw(rec)
        contours, cur = [], []
        for op, args in rec.value:
            cur.append((op, args))
            if op in ("closePath", "endPath"): contours.append(cur); cur = []
        dot = None
        if ch == "i":
            def bb(c):
                bp = BoundsPen(gs); [getattr(bp, op)(*a) for op, a in c]; return bp.bounds
            bs = [bb(c) for c in contours]
            k = max(range(len(contours)), key=lambda i: bs[i][1])
            b = bs.pop(k); contours.pop(k)
            dot = dict(cx=round(x + (b[0] + b[2]) / 2, 1), cy=round(-(b[1] + b[3]) / 2, 1), r=round((b[2] - b[0]) / 2, 1))
        sp = SVGPathPen(gs, ntos=lambda v: ("%.1f" % v).rstrip("0").rstrip(".")); tp = TransformPen(sp, (1, 0, 0, -1, x, 0))
        for c in contours:
            for op, a in c: getattr(tp, op)(*a)
        bp = BoundsPen(gs); g.draw(bp)
        out.append(dict(ch=ch, d=sp.getCommands(), cx=round(x + (bp.bounds[0] + bp.bounds[2]) / 2, 1), dot=dot))
        x += g.width + TRACK
    return out, x

def svg(vb, body, extra=""):
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb}" role="img" aria-label="QAIRA"><title>QAIRA</title>{extra}{body}</svg>\n'

def main(out):
    os.makedirs(out, exist_ok=True)
    L, end = letters()
    x0 = TX + (SUN["cx"] - SUN["r"]) * S - 20
    y0, y1 = -760, 260
    vb = f"{x0:.0f} {y0} {end - x0 + 20:.0f} {y1 - y0}"
    icon_t = f'transform="translate({TX:.1f} {TY:.1f}) scale({S:.4f})"'
    files = {}

    def word(tone, cls=False):
        ring, big, small, sun, ink, dot = TONES[tone]
        parts = []
        for i, l in enumerate(L):
            inner = f'<path d="{l["d"]}" fill="{ink}"/>'
            if l["dot"]: inner += f'<circle cx="{l["dot"]["cx"]}" cy="{l["dot"]["cy"]}" r="{l["dot"]["r"]}" fill="{dot}"/>'
            parts.append(f'<g class="l l{i}">{inner}</g>' if cls else inner)
        return "".join(parts)

    for tone in TONES:
        ring, big, small, sun, *_ = TONES[tone]
        files[f"qaira-icon-{tone}.svg"] = svg("0 0 120 120", icon(ring, big, small, sun))
        files[f"qaira-logo-{tone}.svg"] = svg(vb, f'<g {icon_t}>{icon(ring, big, small, sun)}</g>{word(tone)}')

    # animated logo: icon alone -> letters pop out of it -> fold back in. 6s loop.
    for tone in ("light", "dark"):
        ring, big, small, sun, *_ = TONES[tone]
        qx = TX + RING["cx"] * S
        css = ["<style>.m{transform-box:fill-box;transform-origin:50% 60%;animation:m 6s infinite}",
               "@keyframes m{0%,12%,70%,100%{transform:scale(1)}16%{transform:scale(1.08)}20%{transform:scale(1)}78%{transform:scale(1.08)}82%{transform:scale(1)}}"]
        for i, l in enumerate(L):
            dx = qx - l["cx"]
            a, b = 13 + i * 2.5, 22 + i * 2.5          # emerge window (%)
            c, d = 72 - i * 2.5, 79 - i * 2.5          # fold window (%)
            css.append(f".l{i}{{transform-box:fill-box;transform-origin:50% 70%;animation:l{i} 6s infinite cubic-bezier(.34,1.4,.64,1)}}"
                       f"@keyframes l{i}{{0%,{a}%,{d}%,100%{{transform:translateX({dx:.0f}px) scale(.15);opacity:0}}"
                       f"{a+4}%{{opacity:1}}{b}%,{c}%{{transform:none;opacity:1}}}}")
        css.append("@media (prefers-reduced-motion:reduce){.m,.l{animation:none!important}.l{opacity:1!important;transform:none!important}}</style>")
        files[f"qaira-logo-animated-{tone}.svg"] = svg(vb, f'{word(tone, cls=True)}<g class="m"><g {icon_t}>{icon(ring, big, small, sun)}</g></g>', "".join(css))

    files["qaira-app-icon-light.svg"] = svg("0 0 120 120", f'<rect width="120" height="120" rx="28" fill="{LEAF}"/><g transform="translate(12 12) scale(.8)">{icon(WHITE, MINT, "#B8EBCB", ORANGE)}</g>')
    files["qaira-app-icon-dark.svg"] = svg("0 0 120 120", f'<rect width="120" height="120" rx="28" fill="{FOREST}"/><g transform="translate(12 12) scale(.8)">{icon(*TONES["dark"][:4])}</g>')
    for n, c in files.items():
        open(os.path.join(out, n), "w").write(c)

    data = dict(viewBox=vb, icon=dict(tx=round(TX, 1), ty=round(TY, 1), s=round(S, 4), qx=round(TX + RING["cx"] * S, 1)),
                letters=[dict(d=l["d"], cx=l["cx"], dot=l["dot"]) for l in L])
    ts = "// Generated by scripts/brand/build_logo.py. Do not edit by hand.\nexport const LOGO = " + json.dumps(data) + " as const;\n"
    open(os.path.join(HERE, "../../src/components/logo-data.ts"), "w").write(ts)
    print(f"wrote {len(files)} files; scale {S:.2f}; viewBox {vb}")

if __name__ == "__main__":
    main(sys.argv[1] if len(sys.argv) > 1 else "public/brand")
