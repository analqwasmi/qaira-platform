"""Builds quran-g5.json (the verified Uthmani text used by islam.py) from the qa-kit quran.json
(/mnt/project-files/tools/qa-kit/quran.json, the quran-json package). Add surahs/ayahs here when a lesson needs them."""
import json, sys
SRC = sys.argv[1] if len(sys.argv) > 1 else "/mnt/project-files/tools/qa-kit/quran.json"
WHOLE = [1, 56, 63, 68, 71, 76, 77, 78, 80, 83, 84, 85, 88, 90, 95, 96, 97, 103, 104, 105, 106, 107, 108]
PART = {2: [8, 28, 183, 185, 186, 255], 4: [36, 55, 113], 7: [31], 16: [18, 66, 69, 80], 31: [14], 93: [5], 19: [42, 47, 50], 26: [149], 36: [72], 81: [2, 19, 27], 14: [7], 17: [20, 23, 24, 70], 20: [114], 24: [18, 27, 28, 61], 27: list(range(20, 45)), 33: [25, 56], 46: [35],
        49: [11, 12], 51: [24, 25, 26, 27, 56], 72: [13], 21: [51, 60, 69, 71], 13: [28], 44: [3], 100: [11], 48: [3], 52: [2], 40: [2, 64], 50: [34], 86: [5], 67: [14], 70: [10], 75: [22]}
q = json.load(open(SRC))
out = {s: [q[s - 1]["name"], {v["id"]: v["text"] for v in q[s - 1]["verses"]}] for s in WHOLE}
out.update({s: [q[s - 1]["name"], {v["id"]: v["text"] for v in q[s - 1]["verses"] if v["id"] in a}] for s, a in PART.items()})
json.dump(out, open(__file__.replace("make_quran_g5.py", "quran-g5.json"), "w"), ensure_ascii=False)
print(len(out), "surahs")
