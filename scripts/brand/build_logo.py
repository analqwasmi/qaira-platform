"""Build the QAIRA "Sprout" logo set (SVG) from the icon geometry and Baloo Bhaijaan 2 outlines.

Usage: python3 scripts/brand/build_logo.py <out_dir>
Needs: pip install fonttools; npm i (for @fontsource/baloo-bhaijaan-2).
"""
import sys, os
from fontTools.ttLib import TTFont
from fontTools.pens.recordingPen import RecordingPen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.transformPen import TransformPen

LEAF, FOREST, MINT, ORANGE, WHITE, INK = "#18A957", "#0B5E35", "#E7F7EE", "#FF8A1F", "#FFFFFF", "#10291C"
FONT = os.path.join(os.path.dirname(__file__), "../../node_modules/@fontsource/baloo-bhaijaan-2/files/baloo-bhaijaan-2-latin-800-normal.woff")

def icon(ring, leaf_big, leaf_small, sun):
    # 120x120 grid. Ring + stem = the "q"; two leaves sprout from the stem; the orange sun is the spark.
    return (f'<circle cx="51.5" cy="62" r="27" fill="none" stroke="{ring}" stroke-width="17"/>'
            f'<rect x="70.5" y="40" width="17" height="66" rx="8.5" fill="{ring}"/>'
            f'<path d="M79 44C78.5 30 87.5 18 105.5 14C107.5 30 97.5 42 79 44Z" fill="{leaf_big}"/>'
            f'<path d="M79 44C75.5 34 65.5 28 53.5 29C55.5 40 65.5 46 79 44Z" fill="{leaf_small}"/>'
            f'<circle cx="23.5" cy="24" r="9" fill="{sun}"/>')

ICONS = {
    "light": icon(LEAF, FOREST, "#5CCB8A", ORANGE),
    "dark": icon(WHITE, "#5CCB8A", "#B8EBCB", ORANGE),
    "mono-black": icon("#000", "#000", "#000", "#000"),
    "mono-white": icon("#fff", "#fff", "#fff", "#fff"),
}

def wordmark_paths():
    f = TTFont(FONT); gs = f.getGlyphSet(); cmap = f.getBestCmap()
    x, parts, dot = 0, [], None
    for ch in "qaira":
        g = gs[cmap[ord(ch)]]
        rec = RecordingPen(); g.draw(rec)
        contours, cur = [], []
        for op, args in rec.value:
            cur.append((op, args))
            if op in ("closePath", "endPath"): contours.append(cur); cur = []
        if ch == "i":  # swap the tittle for an orange sun
            def top(c):
                bp = BoundsPen(gs); [getattr(bp, op)(*a) for op, a in c]; return bp.bounds
            bounds = [top(c) for c in contours]
            k = max(range(len(contours)), key=lambda i: bounds[i][1])
            b = bounds.pop(k); contours.pop(k)
            r = (b[2] - b[0]) / 2 * 1.02
            dot = (x + (b[0] + b[2]) / 2, -(b[1] + b[3]) / 2, r)
        sp = SVGPathPen(gs); tp = TransformPen(sp, (1, 0, 0, -1, x, 0))
        for c in contours:
            for op, a in c: getattr(tp, op)(*a)
        parts.append(sp.getCommands())
        x += g.width - 12  # slight tightening
    return " ".join(parts), dot, x

def svg(vb, body, title="QAIRA"):
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb}" role="img" aria-label="{title}"><title>{title}</title>{body}</svg>\n'

def main(out):
    os.makedirs(out, exist_ok=True)
    d, (dx, dy, dr), adv = wordmark_paths()
    # glyph space: baseline y=0, x-height ~ -460, ascender of i/dot ~ -720, descender of q ~ +230
    wm_vb = f"-10 -760 {adv + 20:.0f} 1010"
    def word(fill, sun): return f'<path d="{d}" fill="{fill}"/><circle cx="{dx:.1f}" cy="{dy:.1f}" r="{dr:.1f}" fill="{sun}"/>'
    WORD = {"light": word(FOREST, ORANGE), "dark": word(WHITE, ORANGE), "mono-black": word("#000", "#000"), "mono-white": word("#fff", "#fff")}
    files = {}
    for k, body in ICONS.items():
        files[f"qaira-icon-{k}.svg"] = svg("0 0 120 120", body)
        files[f"qaira-wordmark-{k}.svg"] = svg(wm_vb, WORD[k])
        # horizontal: icon height 120 ~ wordmark cap span; wordmark scaled to 0.105 (1010 units -> ~106)
        s = 0.1
        files[f"qaira-logo-horizontal-{k}.svg"] = svg(f"0 0 {132 + adv * s + 8:.0f} 120",
            f'{body}<g transform="translate(134 84) scale({s})">{WORD[k]}</g>')
        s2 = 0.085; w = adv * s2
        W = max(120, w) + 16
        files[f"qaira-logo-stacked-{k}.svg"] = svg(f"0 0 {W:.0f} 214",
            f'<g transform="translate({(W - 120) / 2:.1f} 0)">{body}</g><g transform="translate({(W - w) / 2:.1f} 186) scale({s2})">{WORD[k]}</g>')
    files["qaira-app-icon-light.svg"] = svg("0 0 120 120", f'<rect width="120" height="120" rx="28" fill="{LEAF}"/><g transform="translate(12 13) scale(.8)">{icon(WHITE, MINT, "#B8EBCB", ORANGE)}</g>')
    files["qaira-app-icon-dark.svg"] = svg("0 0 120 120", f'<rect width="120" height="120" rx="28" fill="{FOREST}"/><g transform="translate(12 13) scale(.8)">{ICONS["dark"]}</g>')
    for n, c in files.items():
        open(os.path.join(out, n), "w").write(c)
    print(f"wrote {len(files)} files; wordmark advance {adv}, dot {dx:.0f},{dy:.0f} r{dr:.0f}")

if __name__ == "__main__":
    main(sys.argv[1] if len(sys.argv) > 1 else "public/brand")
