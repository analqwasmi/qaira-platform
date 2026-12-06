"""Print each lesson of a subject: file, title, and the lines of its video (to write its film from)."""
import glob, json, os, sys
D = os.path.abspath(os.path.join(os.path.dirname(__file__), "../../../content"))
full = "-v" in sys.argv
for sub in [a for a in sys.argv[1:] if not a.startswith("-")]:
    for f in sorted(glob.glob(f"{D}/{sub}/*.json")):
        L = json.load(open(f))
        if not isinstance(L, dict) or "steps" not in L: continue
        an = next((s for s in L["steps"] if s["type"] == "anim"), None)
        title = (an or {}).get("title") or next((s.get("title") for s in L["steps"] if s.get("title")), "")
        print(f"## {sub}/{os.path.basename(f)} | {title}")
        if an:
            lines = [x.get("say", "") for x in an["scenes"]]
            print("   " + (" / ".join(lines) if full else " / ".join(l[:70] for l in lines[:4])))
