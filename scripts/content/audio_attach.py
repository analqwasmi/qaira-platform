"""Put a batch of recordings in place, by the numbers of the grade's audio file (scripts/content/grade_audio.py).

    python3 scripts/content/audio_attach.py 4 /path/to/folder-or.zip [--dry]

A file named g4-00123.(mp3|m4a|wav|…) goes where clip g4-00123 plays (a film line, a «من حياتنا العملية» line or a
voice clip); true-ar, en-praise-1 … go to the shared clips, and SSSAAA (six digits) to the Quran reciter's ayah. Each
file is cut of its silence at both ends, levelled to the same loudness and saved as mono mp3. Then the lessons are
re-linked (life/apply.py, teach/apply.py, the grade's index.py bundles) and the audio file is regenerated, so its
status column shows what has arrived."""
import glob, json, os, re, shutil, subprocess, sys, tempfile, zipfile

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "../.."))
PUB = ROOT + "/public/lessons/"
GRADE = int(sys.argv[1]); SRC = sys.argv[2]; DRY = "--dry" in sys.argv
MAP = f"{ROOT}/scripts/content/audio/grade{GRADE}.json"
M = json.load(open(MAP))
AUDIO = (".mp3", ".m4a", ".wav", ".aac", ".ogg", ".opus", ".flac", ".webm", ".mp4", ".caf", ".aiff", ".aif")
FILTER = ("silenceremove=start_periods=1:start_threshold=-50dB:start_silence=0.12,areverse,"
          "silenceremove=start_periods=1:start_threshold=-50dB:start_silence=0.2,areverse,"
          "loudnorm=I=-16:TP=-1.5:LRA=11")

work = None
if SRC.lower().endswith(".zip"):
    work = tempfile.mkdtemp(prefix="rec-")
    with zipfile.ZipFile(SRC) as z:
        for n in z.namelist():
            if n.endswith("/") or ".." in n or n.startswith("/"): continue
            if os.path.splitext(n)[1].lower() in AUDIO:
                out = os.path.join(work, os.path.basename(n))
                with z.open(n) as a, open(out, "wb") as b: shutil.copyfileobj(a, b)
    SRC = work
files = [p for p in glob.glob(os.path.join(SRC, "**", "*"), recursive=True) if os.path.splitext(p)[1].lower() in AUDIO]

def target(stem):
    s = stem.strip().lower().replace(" ", "").replace("_", "-")
    if s in M["clips"]: return s, M["clips"][s]["to"]
    if s in M.get("shared", {}): return s, M["shared"][s]
    if re.fullmatch(r"\d{6}", s): return s, f"quran/{s}.mp3"
    m = re.fullmatch(rf"g{GRADE}-?(\d{{1,5}})", s)           # g4-123, g4123 …
    if m and f"g{GRADE}-{int(m[1]):05d}" in M["clips"]:
        k = f"g{GRADE}-{int(m[1]):05d}"; return k, M["clips"][k]["to"]
    return None, None

done, unknown, failed, twice = [], [], [], set()
for p in sorted(files):
    k, to = target(os.path.splitext(os.path.basename(p))[0])
    if not k: unknown.append(os.path.basename(p)); continue
    if k in twice: failed.append(f"{os.path.basename(p)} (الرقم مكرّر بالدفعة)"); continue
    twice.add(k)
    if DRY: done.append(k); continue
    out = PUB + to
    os.makedirs(os.path.dirname(out), exist_ok=True)
    r = subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", p, "-vn", "-ac", "1", "-ar", "44100", "-af", FILTER,
                        "-codec:a", "libmp3lame", "-b:a", "96k", out + ".tmp.mp3"], capture_output=True, text=True)
    if r.returncode or not os.path.getsize(out + ".tmp.mp3"):
        failed.append(f"{os.path.basename(p)}: {r.stderr.strip()[:120]}")
        if os.path.exists(out + ".tmp.mp3"): os.remove(out + ".tmp.mp3")
        continue
    os.replace(out + ".tmp.mp3", out)
    if k in M["clips"]: M["clips"][k]["rec"] = M["clips"][k]["text"]
    done.append(k)
if work: shutil.rmtree(work, ignore_errors=True)
if not DRY:
    json.dump(M, open(MAP, "w"), ensure_ascii=False, indent=0)
    if done:
        for s in ("life/apply.py", "teach/apply.py"):
            subprocess.run([sys.executable, f"{ROOT}/scripts/content/{s}"], check=True, cwd=f"{ROOT}/scripts/content", stdout=subprocess.DEVNULL)
        for ix in sorted(glob.glob(f"{ROOT}/scripts/content/g{GRADE}*-t*/index.py")):
            subprocess.run([sys.executable, ix], check=True, stdout=subprocess.DEVNULL)
        subprocess.run([sys.executable, f"{ROOT}/scripts/content/grade_audio.py", str(GRADE)], check=True, stdout=subprocess.DEVNULL)
print(f"attached {len(done)}  unknown {len(unknown)}  failed {len(failed)}")
for x in unknown[:40]: print("  unknown:", x)
for x in failed[:40]: print("  failed:", x)
