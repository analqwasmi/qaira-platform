"""Grade 2 «العلوم» term 2: same builders as Grade 1 (scripts/content/g1sc-t2), writes to content/grade2-science-t2.
Question ids g2sc2-<key>-. Each lesson carries a virtual lab (src/lessons/science/LabsG2.tsx) and sorting activities."""
import json, os, sys
HERE = os.path.dirname(__file__)
sys.path.insert(0, os.path.join(HERE, "../g1ar-t1"))
import lib2
from lib import L
from lib2 import anim, T, W, R, Q

ROOT = os.path.abspath(os.path.join(HERE, "../../.."))
CONTENT = os.path.join(ROOT, "content/grade2-science-t2") + "/"
P = "g2sc2"
SUBJECT = "علوم"

def sql(lesson, title, unit_no, unit_title, lesson_no, minutes, summary):
    js = json.dumps(lesson, ensure_ascii=False).replace("'", "''")
    t, sm, ut = title.replace("'", "''"), summary.replace("'", "''"), unit_title.replace("'", "''")
    return f"""-- الصف الثاني · العلوم · الفصل الثاني · الوحدة {unit_no} {unit_title} · {lesson_no}: {title}
delete from public.content_items where kind='lesson' and subject='{SUBJECT}' and grade_min=2 and term=2 and unit_no={unit_no} and lesson_no={lesson_no};
insert into public.content_items (kind,title,subject,grade_min,grade_max,term,unit_no,unit_title,lesson_no,minutes,summary,published,lesson)
values ('lesson','{t}','{SUBJECT}',2,2,2,{unit_no},'{ut}',{lesson_no},{minutes},'{sm}',true,'{js}'::jsonb);
"""
lib2.CONTENT = CONTENT
lib2.sql = sql
finish = lib2.finish
C = L("x").C
def TF(p, a): return dict(type="truefalse", prompt=p, answer=a)

# Every virtual lab: its title, what to do, its tasks, and every line it says (recorded like any other line).
LABS = {
  "body": ("مختبري: أعضاءُ جسمي الداخليّة", "المسْ كلَّ عضوٍ داخلَ الجسم، واكتشفْ عملَه.",
           [("brain", "الدماغ"), ("lungs", "الرئتان"), ("heart", "القلب"), ("stomach", "المعدة")],
           {"brain": "الدماغُ ينظّمُ جميعَ الأعمالِ التي أؤدّيها، ويتحكّمُ في عملِ جميعِ الأعضاء.",
            "lungs": "الرئتانِ تساعدانني على التنفّس. انظرْ إليهما تنتفخانِ مع كلِّ نفَس!",
            "heart": "القلبُ يضخُّ الدمَ إلى جميعِ أجزاءِ جسمي. اسمعْ نبضَه!",
            "stomach": "المعدةُ تحوّلُ الطعامَ الذي أتناولُهُ إلى موادَّ أبسط؛ يستفيدُ منها جسمي. هذا هو الهضم."}),
  "water": ("مختبري: أشربُ الماء", "يحتاجُ جسمُكَ إلى ثمانيةِ أكوابٍ من الماءِ تقريباً كلَّ يوم. اشربْ كوباً كوباً حتّى تُكملَها.",
            [("eight", "ثمانية أكواب")],
            {"half": "رائع! شربتَ أربعةَ أكواب. بقيَ أربعة.", "eight": "أحسنت! شربتَ ثمانيةَ أكوابٍ من الماء. الماءُ يحافظُ على صحّةِ جسمِك."}),
  "sound": ("مختبري: كيف ينشأُ الصوت؟", "اطرقِ الطبلَ برفقٍ ثمّ بقوّة، واهززِ المسطرةَ بطرفٍ قصيرٍ ثمّ بطرفٍ طويل. لاحظِ الاهتزاز، واستمعْ إلى الصوت.",
            [("soft", "صوت منخفض"), ("loud", "صوت مرتفع"), ("high", "صوت رفيع"), ("low", "صوت غليظ")],
            {"soft": "طرقتُ برفق: اهتزَّ جلدُ الطبلِ اهتزازاً صغيراً، فصدرَ صوتٌ منخفض.",
             "loud": "طرقتُ بقوّة: اهتزَّ جلدُ الطبلِ اهتزازاً كبيراً، فصدرَ صوتٌ مرتفعٌ عالٍ.",
             "high": "الطرفُ القصيرُ اهتزَّ بسرعة، فصدرَ صوتٌ رفيع.",
             "low": "الطرفُ الطويلُ اهتزَّ ببطء، فصدرَ صوتٌ غليظ."}),
  "light": ("مختبري: هل ينفذُ الضوء؟", "ضعْ كلَّ مادّةٍ أمامَ المصباح، ولاحظ: هل يصلُ الضوءُ إلى الحائط؟",
            [("glass", "لوح زجاجيّ"), ("wrap", "ورق تغليف"), ("wood", "لوح خشبيّ"), ("book", "كتاب"), ("foil", "رقائق الألومنيوم")],
            {"glass": "وصلَ الضوءُ إلى الحائط: الزجاجُ جسمٌ شفّافٌ يَنفُذُ منه الضوء.",
             "wrap": "وصلَ الضوءُ إلى الحائط: ورقُ التغليفِ البلاستيكيُّ جسمٌ شفّاف.",
             "wood": "لم يصلِ الضوءُ إلى الحائط، وظهرَ ظلّ: الخشبُ جسمٌ معتمٌ لا يَنفُذُ منه الضوء.",
             "book": "لم يصلِ الضوءُ إلى الحائط: الكتابُ جسمٌ معتم.",
             "foil": "لم يصلِ الضوءُ إلى الحائط: رقائقُ الألومنيومِ جسمٌ معتم."}),
  "balance": ("مختبري: الميزانُ ذو الكفّتين", "ضعْ جسماً في كلِّ كفّة، وقارنْ: أيُّهما كتلتُهُ أكبر؟ ثمّ جرّبْ جسمين متساويين.",
              [("heavier", "جسم كتلته أكبر"), ("equal", "كفّتان متساويتان")],
              {"heavier": "انخفضتِ الكفّةُ التي فيها الجسمُ الأثقل؛ لأنَّ كتلتَهُ أكبر.",
               "equal": "بقيتِ الكفّتانِ على المستوى نفسِه؛ لأنَّ كتلتَي الجسمين متساويتان."}),
  "heat": ("مختبري: التوصيلُ الحراريّ", "ضعْ كلَّ ملعقةٍ في الماءِ الساخن، وراقبْ حرارةَ مقبضِها.",
           [("metal", "ملعقة فلزّيّة"), ("wood", "ملعقة خشبيّة"), ("plastic", "ملعقة بلاستيكيّة")],
           {"metal": "سخنَ مقبضُ الملعقةِ الفلزّيّة! الحديدُ مادّةٌ موصلةٌ للحرارة.",
            "wood": "بقيَ مقبضُ الملعقةِ الخشبيّةِ بارداً. الخشبُ مادّةٌ عازلةٌ للحرارة.",
            "plastic": "بقيَ مقبضُ الملعقةِ البلاستيكيّةِ بارداً. البلاستيكُ مادّةٌ عازلةٌ للحرارة."}),
  "change": ("مختبري: تحوّلاتُ الماء", "سخّنْ مكعّبَ الجليدِ وبرّدْه، وشاهدْ كيف يتحوّلُ الماءُ من حالةٍ إلى أخرى.",
             [("melt", "انصهار"), ("evaporate", "تبخّر"), ("condense", "تكاثف"), ("freeze", "تجمّد")],
             {"melt": "انصهرَ الجليد: تحوّلَ من الحالةِ الصلبةِ إلى الحالةِ السائلةِ بالتسخين.",
              "evaporate": "تبخّرَ الماء: تحوّلَ من الحالةِ السائلةِ إلى الحالةِ الغازيّةِ بالتسخين.",
              "condense": "تكاثفَ بخارُ الماء: تحوّلَ من الحالةِ الغازيّةِ إلى الحالةِ السائلةِ بالتبريد.",
              "freeze": "تجمّدَ الماء: تحوّلَ من الحالةِ السائلةِ إلى الحالةِ الصلبةِ بالتبريد.",
              "hot": "الماءُ الآنَ بخار. جرّبْ أن تبرّدَه.", "cold": "الماءُ الآنَ جليد. جرّبْ أن تسخّنَه."}),
}
def sort(title, say, bins, items, ok="أحسنت! مكانُها صحيح.", no="فكّرْ مرّةً أخرى، وجرّبْ مكاناً آخر."):
    """A sorting activity (social/SocialLabs.tsx): bins [(id, emoji, text)], items [(id, emoji, text, bin, line said when placed right)]."""
    msgs = {"ok": ok, "no": no}
    for i, e, t, b, m in items: msgs[i] = m
    return {"type": "lab", "kind": "sort", "title": title, "say": say, "msgs": msgs,
            "tasks": [{"id": i, "t": t} for i, e, t in bins], "bins": [{"id": i, "e": e, "t": t} for i, e, t in bins],
            "items": [{"id": i, "e": e, "t": t, "bin": b} for i, e, t, b, m in items]}

def lab(kind):
    t, say, tasks, msgs = LABS[kind]
    return {"type": "lab", "kind": kind, "title": t, "say": say, "msgs": msgs, "tasks": [{"id": i, "t": x} for i, x in tasks]}

def run(c, items):
    """("s", text, title, emoji[, say])  ("j", text, title, emoji) Jordanian  ("c", id, prompt, opts, ans[, kw])  ("t", id, prompt, ans)
    ("m", id, prompt, pairs)  ("o", id, prompt, items)  ("f", id, prompt, sentence, opts, ans)  ("lab", kind)"""
    for it in items:
        k, a = it[0], it[1:]
        if k == "s": c.say(a[0], title=a[1], emoji=a[2], say=a[3] if len(a) > 3 else None)
        elif k == "j": c.say(a[0], title=a[1], emoji=a[2], jo=True)
        elif k == "c": c.choice(a[0], a[1], a[2], a[3], **(a[4] if len(a) > 4 else {}))
        elif k == "t": c.tf(a[0], a[1], a[2])
        elif k == "m": c.match(a[0], a[1], a[2])
        elif k == "o": c.order(a[0], a[1], a[2])
        elif k == "f": c.fill(a[0], a[1], a[2], a[3], a[4])
        elif k == "lab": c.steps.append(lab(a[0]) if isinstance(a[0], str) else a[0])
        else: raise ValueError(k)

def lesson(U, lesson_no, file, key, title, items, quiz, video_title, scenes, stops, objectives, summary, pages, minutes=20):
    c = L(f"{P}-{key}-")
    run(c, items)
    c.quiz(f"اختبار: {title.split(':')[0]}", [(f"quiz-{i+1}", q) for i, q in enumerate(quiz)])
    v = anim(video_title, scenes)
    for n, (si, (p, o, a)) in enumerate(sorted(stops.items())):
        v["scenes"][si]["stop"] = Q(f"{P}-{key}-v{n+1}", p, o, a)
    finish(c, v, objectives, file, title, **U, lesson_no=lesson_no, minutes=minutes, summary=summary, pages=pages)
