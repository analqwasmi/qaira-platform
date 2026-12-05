"""Writes quran-g4.json: the Uthmani text (quran-json package, from quranenc.com) of every surah this book studies or quotes.
    python3 mkquran.py /path/to/quran-json/dist/quran.json"""
import json, sys, os
NEED = [90, 70, 7, 42, 6, 75, 16, 15, 28, 66, 92, 73, 62, 93]
q = json.load(open(sys.argv[1]))
json.dump({s["id"]: [s["name"], [v["text"] for v in s["verses"]]] for s in q if s["id"] in NEED},
          open(os.path.join(os.path.dirname(__file__) or ".", "quran-g4.json"), "w"), ensure_ascii=False, indent=0)
