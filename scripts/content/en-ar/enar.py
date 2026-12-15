"""English lessons, explained in Arabic: the explanation is spoken (and shown) in Arabic, while every English word or
sentence the lesson teaches stays English and is read in English (the player switches voice inside a line).

    python3 enar.py dump grade1-english-t1      # numbered list of the lines to rewrite
    python3 enar.py apply [dir ...]             # apply <dir>.txt to the lessons' JSON and SQL (idempotent)

<dir>.txt, per lesson:
    ## u0-01-hello
    S0 = Arabic text            say-step 0 (counting say steps from 0): text and voice become this Arabic line
    S2 > Arabic voice line      say-step 2 keeps its English card text; only the voice becomes this line
    A1 > Arabic voice line      lesson-video shot 1: the narration (and its subtitle) becomes this line
Placeholders: {text} = the step's English card text (emoji, ♪ and line breaks cleaned), {say} = the shot's English line."""
import copy, json, os, re, sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, "../../../content"))
ORIG = os.path.join(HERE, "orig")
EMO = re.compile(r"[\U0001F000-\U0001FFFF☀-➿⬀-⯿️‍♪]")


def clean(t):
    t = EMO.sub("", t)
    t = re.sub(r"\s*\n\s*", ". ", t)
    t = re.sub(r"\s{2,}", ", ", t.strip())
    return re.sub(r"([.!?])\.", r"\1", t)


def lessons(d):
    for f in sorted(os.listdir(os.path.join(ROOT, d))):
        if f.endswith(".json") and os.path.exists(os.path.join(ROOT, d, f[:-5] + ".sql")):
            yield f[:-5]


def original(d, stem):
    """the lesson as built (English only), cached on first use so re-applying never stacks edits"""
    os.makedirs(os.path.join(ORIG, d), exist_ok=True)
    c = os.path.join(ORIG, d, stem + ".json")
    if not os.path.exists(c):
        les = json.load(open(os.path.join(ROOT, d, stem + ".json")))
        keep = {"say": [dict(text=s["text"], say=s.get("say")) for s in les["steps"] if s["type"] == "say"],
                "anim": [sc.get("say") for s in les["steps"] if s["type"] == "anim" for sc in s["scenes"]]}
        json.dump(keep, open(c, "w"), ensure_ascii=False, indent=1)
    return json.load(open(c))


def dump(d):
    for stem in lessons(d):
        o = original(d, stem)
        print("##", stem)
        for k, s in enumerate(o["say"]): print(f"S{k}", (s["text"]).replace("\n", " / "))
        for k, s in enumerate(o["anim"]): print(f"A{k}", s or "")


def apply(d):
    src = os.path.join(HERE, d + ".txt")
    if not os.path.exists(src): return
    plan, stem = {}, None
    for line in open(src, encoding="utf-8"):
        line = line.rstrip("\n")
        if not line.strip() or line.startswith("#!"): continue
        if line.startswith("## "): stem = line[3:].strip(); plan[stem] = []; continue
        m = re.match(r"([SA])(\d+)\s*([=>])\s*(.+)$", line)
        if not m: print("?? bad line", d, stem, line); continue
        plan[stem].append((m.group(1), int(m.group(2)), m.group(3), m.group(4).strip()))
    n = 0
    for stem, edits in plan.items():
        path = os.path.join(ROOT, d, stem + ".json")
        if not os.path.exists(path): print("?? no lesson", d, stem); continue
        o = original(d, stem)
        les = json.load(open(path))
        old_js = json.dumps(les, ensure_ascii=False).replace("'", "''")
        says = [s for s in les["steps"] if s["type"] == "say"]
        scenes = [sc for s in les["steps"] if s["type"] == "anim" for sc in s["scenes"]]
        for s, os_ in zip(says, o["say"]): s["text"] = os_["text"]; s.pop("say", None); s.update({"say": os_["say"]} if os_["say"] else {})
        for sc, os_ in zip(scenes, o["anim"]):
            if os_ is not None: sc["say"] = os_
        for kind, k, op, line in edits:
            if kind == "S":
                if k >= len(says): print("?? no say step", d, stem, k); continue
                s = says[k]; line = line.replace("{text}", clean(o["say"][k]["text"]))
                if op == "=": s["text"] = line; s.pop("say", None)
                else: s["say"] = line
                s.pop("audio", None)
            else:
                if k >= len(scenes): print("?? no shot", d, stem, k); continue
                sc = scenes[k]; sc["say"] = line.replace("{say}", o["anim"][k] or ""); sc.pop("audio", None)
            n += 1
        json.dump(les, open(path, "w"), ensure_ascii=False, indent=1)
        sql = path[:-5] + ".sql"
        s = open(sql).read()
        new_js = json.dumps(les, ensure_ascii=False).replace("'", "''")
        if old_js in s: open(sql, "w").write(s.replace(old_js, new_js))
        else: print("!! sql not matched", d, stem)
    print(d, len(plan), "lessons,", n, "lines")


if __name__ == "__main__":
    if sys.argv[1] == "dump": dump(sys.argv[2])
    else:
        for d in sys.argv[2:] or sorted(x for x in os.listdir(ROOT) if "-english-" in x): apply(d)
