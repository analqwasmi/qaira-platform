"""Attaches the recorded narration to the Grade 1 maths term-2 lessons (same mapping as g1ma-t1/audio_attach.py).

    python3 scripts/content/g1ma-t2/audio_attach.py [folder-with-new-mp3s ...]

Recordings are n0001.mp3 ... (content/grade1-math-t2/audio-script.json), stored in public/lessons/1-math/g1t2/.
index.py runs this too."""
import importlib.util, os, sys
HERE = os.path.dirname(__file__)
ROOT = os.path.abspath(os.path.join(HERE, "../../.."))
sys.path.insert(0, os.path.join(HERE, "../g1ma-t1"))
_s = importlib.util.spec_from_file_location("g1ma_t2_audio_script", os.path.join(HERE, "audio_script.py"))
S2 = importlib.util.module_from_spec(_s); _s.loader.exec_module(S2)
_a = importlib.util.spec_from_file_location("g1ma_t1_audio_attach", os.path.join(HERE, "../g1ma-t1/audio_attach.py"))
AT = importlib.util.module_from_spec(_a); _a.loader.exec_module(AT)
AT.say_math = S2.say_math
AT.D = os.path.join(ROOT, "content/grade1-math-t2/")
AT.PUB = os.path.join(ROOT, "public/lessons/1-math/g1t2/")
AT.URL = "/lessons/1-math/g1t2/"
AT.PREFIX = "n"

if __name__ == "__main__":
    if sys.argv[1:]: print("imported", AT.import_folders(sys.argv[1:]), "files")
    AT.attach()
