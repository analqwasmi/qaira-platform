"""List lessons without a film (per subject dir given), and films whose lesson file is missing."""
import glob, json, os, sys
sys.path.insert(0, os.path.dirname(__file__))
from films import FILMS
D = os.path.abspath(os.path.join(os.path.dirname(__file__), "../../../content")) + "/"
for sub in sys.argv[1:]:
    n = m = 0
    for f in sorted(glob.glob(D + sub + "/*.json")):
        L = json.load(open(f))
        if isinstance(L, dict) and "steps" in L:
            n += 1; k = sub + "/" + os.path.basename(f)
            if k not in FILMS: print("missing", k); m += 1
    print(sub, n, "lessons,", n - m, "films")
for k in FILMS:
    if not os.path.exists(D + k): print("no file", k)
