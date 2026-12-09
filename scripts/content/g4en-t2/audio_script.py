"""Recording script for Grade 4 English, term 2: every line the lessons say aloud, once, with voice, tone and emotion.

    python3 scripts/content/g3en-t2/audio_script.py

Clips are w0001... in lesson order; a line used in several places is recorded once (the sheet lists every place)."""
import json, os, re
from openpyxl import Workbook
from openpyxl.styles import Alignment, Font, PatternFill

HERE = os.path.dirname(__file__)
D = os.path.abspath(os.path.join(HERE, "../../../content/grade4-english-t2")) + "/"
OUT = "/mnt/project-files/content/grade4-english-t2/audio/"
os.makedirs(OUT, exist_ok=True)
m = json.load(open(D + "manifest.json"))
files = sorted(m, key=lambda f: (m[f]["unit_no"], m[f]["lesson_no"]))

TEACHER = "المعلّمة (إنجليزيّة واضحة، لكنة أمريكيّة أو بريطانيّة طبيعيّة)"
def tone(kind, text):
    """(voice, tone and emotion in Arabic, note)"""
    if kind == "story":
        return "الراوية", "حكواتيّة دافئة ومشوّقة، تمثّل الشخصيّات بخفّة، ببطء واضح لطفل عمره ٩ سنوات", "سطر بسطر من القصّة. وقفة قصيرة بين المشاهد."
    if kind == "song":
        return "المعلّمة", "غناء أو إنشاد إيقاعيّ مرح، كأنّها أغنية صفّ", "بإيقاع ثابت يقدر الطفل يردّده."
    if kind == "word":
        if text in ("ng", "ing", "cl", "fl", "sl", "ck", "ch", "sh", "fr", "gr", "cr"): return TEACHER, "نطق الصوت نفسه وليس أسماء الحروف، واضح وقصير", f"«{text}» = الصوت كما في كلمات الدرس، مش تهجئة الحروف."
        return TEACHER, "نطق نموذجيّ واضح وبطيء قليلاً، نبرة ثابتة", "كلمة يسمعها الطفل ليقلّدها: انطقها مرّة واحدة بوضوح."
    if kind == "q":
        return TEACHER, "سؤال لطيف وهادئ، ببطء قليلاً", ""
    if kind == "ok":
        return TEACHER, "تشجيع وفرح حقيقيّ", "تنقال بعد ما الطفل يحطّ البطاقة صحّ."
    if kind == "no":
        return TEACHER, "لطيفة ومشجّعة بدون أي لوم", "تنقال لمّا الطفل يغلط."
    if kind == "hello":
        return TEACHER, "ترحيب مرح وطاقة عالية", ""
    if kind == "praise":
        return TEACHER, "فخر وحماس", ""
    return TEACHER, "معلّمة لطيفة وواضحة تشرح لطفل، ببطء", ""

rows, seen = [], {}
def add(text, kind, where, label):
    text = (text or "").strip()
    if not text: return
    if text in seen: rows[seen[text]]["places"].append(f"{label} · {where}"); return
    v, t, n = tone(kind, text)
    seen[text] = len(rows)
    rows.append(dict(id=f"z{len(rows) + 1:04d}", text=text, voice=v, tone=t, note=n, places=[f"{label} · {where}"], unit=label))

for f in files:
    meta = m[f]; l = json.load(open(D + f + ".json"))
    label = f"Unit {meta['unit_no']} · L{meta['lesson_no']}: {meta['title']}" if meta["unit_no"] not in (0, 9) else meta["title"]
    def qs(q, where):
        add(q.get("say") or q["prompt"], "q", where, label)
        if q["type"] == "choice":
            for o in q["options"]: add(o.get("text"), "word", where + " · خيار", label)
        if q["type"] == "fill":
            for o in q["options"]: add(o, "word", where + " · خيار", label)
        if q["type"] == "order":
            for o in q["items"]: add(o, "word", where + " · بطاقة", label)
        if q["type"] == "match":
            for a, b in q["pairs"]:
                for x in (a, b):
                    if re.search(r"[A-Za-z]", x): add(x, "word", where + " · توصيل", label)
    for s in l["steps"]:
        if s["type"] == "say":
            t = s.get("say") or s["text"]; title = s.get("title", "")
            kind = "story" if re.sub(r" \(\d\)$", "", title) in ("Watch out, Polly!", "The map problem", "Fun at Tom's house", "A play at the zoo", "Listen and read") else "song" if t.startswith("♪") \
                else "hello" if t.startswith("Hello") else "praise" if title == "Well done!" else "say"
            if kind == "story":
                for line in t.split("\n"): add(line, "story", f"قصّة «{title}»", label)
            else: add(t, kind, f"بطاقة «{title}»", label)
        elif s["type"] == "anim":
            for n, sc in enumerate(s["scenes"], 1):
                add(sc.get("say"), "say", f"فيديو مشهد {n}", label)
                if "stop" in sc: qs(sc["stop"], f"فيديو مشهد {n} · وقفة")
        elif s["type"] == "question": qs(s["q"], "سؤال")
        elif s["type"] == "quiz":
            for q in s["questions"]: qs(q, "اختبار")
        elif s["type"] == "lab":
            add(s["say"], "say", f"نشاط «{s['title']}»", label)
            for k, t in s["msgs"].items(): add(t, "no" if k == "no" else "ok", f"نشاط «{s['title']}» · {k}", label)

wb = Workbook(); ws = wb.active; ws.title = "اقرأني"; ws.sheet_view.rightToLeft = True
intro = [("سكربت تسجيل الصوت — اللغة الإنجليزيّة، الصفّ الرابع، الفصل الثاني (٢٠ درساً)", True), ("", False),
  (f"• عدد المقاطع: {len(rows)}، كلّها بالإنجليزيّة. كل سطر بتسجّله مرّة وحدة، حتّى لو تكرّر بأكثر من درس (عمود «يُستعمل في»).", False),
  ("• اسم الملف = رقم المقطع (مثلاً z0001.mp3)، صيغة MP3 أو WAV، بغرفة هادئة بدون صدى.", False),
  ("• الصوت: معلّمة إنجليزي بلكنة واضحة وطبيعيّة، بتحكي مع طفل عمره ٩ سنوات: بطء خفيف، ابتسامة بالصوت، بدون مبالغة.", False),
  ("• الكلمات المفردة (windsurfing, jewellery, rollercoaster…) تنقرأ مرّة وحدة بوضوح، لأنّ الطفل رح يقلّدها.", False),
  ("• مقاطع الأصوات بدروس Phonics (/əʊ/, /ɔɪ/, /aʊ/ ونهايات -ed: /d/, /t/, /ɪd/): انطق الصوت نفسه مش أسماء الحروف. مثال: oa متل boat، oi متل coin، ow متل cow، و-ed متل visited.", False),
  ("• القصص: الراوية بتحكي سطر سطر، بتشويق ودفء. الأغاني (السطور اللي بتبلّش بـ ♪): بإيقاع مرح تقدر تتغنّى.", False),
  ("• جمل الأنشطة: بعد الجواب الصحيح بفرح وتشجيع، وبعد الغلط بلطف (Oops! Try again).", False)]
for i, (t, b) in enumerate(intro, 1):
    c = ws.cell(i, 1, t); c.font = Font(bold=b, size=14 if b else 12); c.alignment = Alignment(wrap_text=True, horizontal="right")
ws.column_dimensions["A"].width = 120

sh = wb.create_sheet("المقاطع"); sh.sheet_view.rightToLeft = True
head = ["رقم المقطع", "الدرس", "النصّ (بالإنجليزيّة)", "الصوت", "النبرة والمشاعر", "ملاحظات", "يُستعمل في"]
sh.append(head)
for c in sh[1]: c.font = Font(bold=True, color="FFFFFF"); c.fill = PatternFill("solid", fgColor="1D6FA5"); c.alignment = Alignment(horizontal="center", wrap_text=True)
story = PatternFill("solid", fgColor="E3F4FB"); song = PatternFill("solid", fgColor="EDE7FF"); word = PatternFill("solid", fgColor="FFF1D6")
for r in rows:
    sh.append([r["id"], r["unit"], r["text"], r["voice"], r["tone"], r["note"], "\n".join(r["places"])])
    fill = story if r["voice"] == "الراوية" else song if r["text"].startswith("♪") else word if "نطق" in r["tone"] else None
    for c in sh[sh.max_row]:
        c.alignment = Alignment(wrap_text=True, vertical="top", horizontal="left" if c.column == 3 else "right")
        if fill: c.fill = fill
for col, w in zip("ABCDEFG", [11, 34, 50, 26, 40, 40, 50]): sh.column_dimensions[col].width = w
sh.freeze_panes = "A2"
path = OUT + "سكربت-تسجيل-الانجليزي-الصف-الرابع-الفصل-الثاني.xlsx"
wb.save(path)
json.dump({r["id"]: r["text"] for r in rows}, open(OUT + "clips.json", "w"), ensure_ascii=False, indent=1)
print(len(rows), "clips ->", path)
