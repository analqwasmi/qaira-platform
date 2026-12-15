"""Attaches the recorded narration to the Grade 1 Arabic term-2 lessons (same mapping as g1ar-t1/audio_attach.py).

    python3 scripts/content/g1ar-t2/audio_attach.py [folder-with-new-mp3s ...]

Recordings are b0001.mp3 ... (content/grade1-arabic-t2/audio-script.json). Folders given are re-encoded to 40 kbps mono
into public/lessons/1-arabic/g1t2/; then every lesson JSON and .sql gets the clip URLs. index.py runs this too.
"""
import importlib.util, os, re, subprocess, sys
HERE = os.path.dirname(__file__)
sys.path.insert(0, os.path.join(HERE, "../g1ar-t1"))
import audio_attach as AT   # term-1 attach (and term-1 audio_script as "audio_script")
_spec = importlib.util.spec_from_file_location("g1ar_t2_audio_script", os.path.join(HERE, "audio_script.py"))
T2 = importlib.util.module_from_spec(_spec); _spec.loader.exec_module(T2)   # patches the shared module with term-2 rules

ROOT = os.path.abspath(os.path.join(HERE, "../../.."))
AT.D = os.path.join(ROOT, "content/grade1-arabic-t2/")
AT.PUB = os.path.join(ROOT, "public/lessons/1-arabic/g1t2/")
AT.URL = "/lessons/1-arabic/g1t2/"
AT.spoken = T2.A.spoken

def import_folders(folders):
    os.makedirs(AT.PUB, exist_ok=True); n = 0
    for fo in folders:
        for dp, _, fs in os.walk(fo):
            for f in fs:
                if not re.fullmatch(r"b\d{4}\.mp3", f.lower()): continue
                subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", os.path.join(dp, f), "-ac", "1", "-ar", "24000", "-b:a", "40k", AT.PUB + f.lower()], check=True)
                n += 1
    return n

def attach(): AT.attach()

if __name__ == "__main__":
    if sys.argv[1:]: print("imported", import_folders(sys.argv[1:]), "files")
    attach()
