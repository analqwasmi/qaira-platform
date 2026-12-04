"""Grade 1 «العلوم» term 2: reuses the Arabic term-1 builders (scripts/content/g1ar-t1) and writes to
content/grade1-science-t2. Question ids g1sc2-<key>-. Each lesson carries a virtual lab (src/lessons/science/Labs.tsx)."""
import json, os, sys
HERE = os.path.dirname(__file__)
sys.path.insert(0, os.path.join(HERE, "../g1ar-t1"))
import lib2
from lib import L
from lib2 import anim, T, W, R, Q

ROOT = os.path.abspath(os.path.join(HERE, "../../.."))
CONTENT = os.path.join(ROOT, "content/grade1-science-t2") + "/"
P = "g1sc2"
SUBJECT = "علوم"

def sql(lesson, title, unit_no, unit_title, lesson_no, minutes, summary):
    js = json.dumps(lesson, ensure_ascii=False).replace("'", "''")
    t, sm, ut = title.replace("'", "''"), summary.replace("'", "''"), unit_title.replace("'", "''")
    return f"""-- الصف الأول · العلوم · الفصل الثاني · الوحدة {unit_no} {unit_title} · {lesson_no}: {title}
delete from public.content_items where kind='lesson' and subject='{SUBJECT}' and grade_min=1 and term=2 and unit_no={unit_no} and lesson_no={lesson_no};
insert into public.content_items (kind,title,subject,grade_min,grade_max,term,unit_no,unit_title,lesson_no,minutes,summary,published,lesson)
values ('lesson','{t}','{SUBJECT}',1,1,2,{unit_no},'{ut}',{lesson_no},{minutes},'{sm}',true,'{js}'::jsonb);
"""
lib2.CONTENT = CONTENT
lib2.sql = sql
finish = lib2.finish
C = L("x").C
def TF(p, a): return dict(type="truefalse", prompt=p, answer=a)

# Every virtual lab: its title, what to do, its tasks, and every line it says (recorded like any other line).
LABS = {
  "motion": ("مختبري: كيف تتحرّك الأشياء؟", "اختر طريقاً، وشاهد كيف يتحرّك الشيءُ عليه. جرّب الطرقَ الأربعة.",
             [("line", "خطّ مستقيم"), ("zigzag", "متعرّج"), ("circle", "دائريّ"), ("swing", "إلى الأمام والخلف")],
             {"line": "تحرّكتِ السيّارةُ في خطٍّ مستقيم.", "zigzag": "تحرّكتِ الكرةُ بشكلٍ متعرّج.",
              "circle": "تحرّكتِ السيّارةُ بشكلٍ دائريّ.", "swing": "تحرّكتِ الطفلةُ على الأرجوحةِ إلى الأمامِ وإلى الخلف."}),
  "force": ("مختبري: تأثيرُ القوّة", "السيّارةُ ساكنة. ادفعْها دفعةً خفيفة، ثمّ دفعةً قويّة، واسحبْها بالخيط، وأوقفْها وهي تتحرّك.",
            [("soft", "دفعة خفيفة"), ("hard", "دفعة قويّة"), ("pull", "سحب"), ("stop", "إيقاف")],
            {"soft": "دفعتُ السيّارةَ دفعةً خفيفة، فتحرّكتْ مسافةً قصيرة.", "hard": "دفعتُ السيّارةَ دفعةً قويّة، فتحرّكتْ أسرعَ ومسافةً أطول.",
             "pull": "سحبتُ السيّارةَ بالخيط، فتحرّكتْ نحوي. هذه قوّةُ سحب.", "stop": "أوقفتُ السيّارةَ المتحرّكةَ بيدي. القوّةُ توقفُ الشيءَ المتحرّك."}),
  "magnet": ("مختبري: المغناطيس", "ألمسِ المغناطيسَ لتقلبَه، ثمّ قرّبِ المغناطيسين. اكتشفِ التجاذبَ والتنافر.",
             [("attract", "تجاذب"), ("repel", "تنافر")],
             {"attract": "قطبانِ مختلفان: تجاذبَ المغناطيسانِ واقتربا!", "repel": "قطبانِ متشابهان: تنافرَ المغناطيسانِ وابتعدا!"}),
  "sky": ("مختبري: الأرضُ والشمسُ والقمر", "شاهدِ الأرضَ تدورُ حولَ الشمس، والقمرَ يدورُ حولَ الأرض. المسْ كلَّ واحدٍ منها.",
          [("sun", "الشمس"), ("earth", "الأرض"), ("moon", "القمر")],
          {"sun": "الشمسُ نجمٌ كرويُّ الشكل، يمدُّ الأرضَ بالضوءِ والحرارة.", "earth": "الأرضُ كوكبُنا، شكلُها كرويّ، وعليها الماءُ والهواء.",
           "moon": "القمرُ كرويُّ الشكل، أصغرُ من الأرض، ويدورُ حولَها."}),
  "seasons": ("مختبري: الفصولُ الأربعة", "اختر فصلاً، وشاهدْ كيف تتغيّرُ الشجرةُ والجوُّ والحيواناتُ والملابس.",
              [("winter", "الشتاء"), ("spring", "الربيع"), ("summer", "الصيف"), ("autumn", "الخريف")],
              {"winter": "الشتاءُ باردٌ ماطر، وقد تتساقطُ الثلوج. معظمُ الأشجارِ بلا أوراق، ونلبسُ الملابسَ الثقيلة.",
               "spring": "الربيعُ جوُّه لطيفٌ معتدل. تتفتّحُ الأزهار، وتُرضعُ الحيواناتُ صغارَها.",
               "summer": "الصيفُ أشدُّ الفصولِ حرارة، تظهرُ فيه الشمسُ ساعاتٍ طويلة، وتُثمرُ النباتات.",
               "autumn": "الخريفُ جوُّه معتدل، تتساقطُ فيه أوراقُ الأشجار، وتهاجرُ بعضُ الطيور."}),
  "dune": ("مختبري: كيف تتكوّنُ الكُثبانُ الرمليّة؟", "اضغطْ زرَّ الرياحِ ثلاثَ مرّات، وشاهدْ ماذا يحدثُ للرمالِ خلفَ الحجر.",
           [("dune", "تكوّنتِ الكثبان")],
           {"wind1": "تهبُّ الرياحُ مُحمَّلةً بالرمال.", "wind2": "تصطدمُ الرمالُ بالحجرِ فتتراكمُ خلفَه.", "wind3": "تكوّنتْ تلّةٌ صغيرةٌ من الرمال: إنّها كُثبانٌ رمليّة!"}),
  "tap": ("مختبري: أحافظُ على الماء", "نظّفْ أسنانَك مرّتين: مرّةً والصنبورُ مفتوح، ومرّةً باستخدامِ الكوب. قارنْ كمّيّةَ الماء.",
          [("open", "الصنبور مفتوح"), ("cup", "باستخدام الكوب")],
          {"open": "تركتُ الصنبورَ مفتوحاً، فضاعتْ كمّيّةٌ كبيرةٌ من الماء!", "cup": "استخدمتُ الكوب، فوفّرتُ الماء. أحسنت!"}),
  "material": ("مختبري: أختبرُ الموادّ", "اسكبِ الماءَ على الموادّ، ثمّ قرّبِ المغناطيسَ منها. ماذا تلاحظ؟",
               [("absorb", "مادّة ماصّة للماء"), ("proof", "مادّة مقاومة للماء"), ("attract", "يجذبها المغناطيس")],
               {"absorb": "امتصَّ الماءَ بسهولة: مادّةٌ ماصّةٌ للماء.", "proof": "لم يسمحْ للماءِ بالمرورِ خلالَه: مادّةٌ مقاومةٌ للماء.",
                "attract": "الحديدُ يُجذَبُ إلى المغناطيس.", "no": "هذه المادّةُ لا تُجذَبُ إلى المغناطيس."}),
  "states": ("مختبري: حالاتُ المادّة", "ضعِ المكعّبَ، ثمّ العصيرَ، ثمّ الهواءَ في الأوعية. ماذا يحدثُ لشكلِ كلٍّ منها؟",
             [("solid", "مادّة صلبة"), ("liquid", "مادّة سائلة"), ("gas", "مادّة غازيّة")],
             {"solid": "المكعّبُ مادّةٌ صلبة: له شكلٌ ثابتٌ لا يتغيّر.", "liquid": "العصيرُ مادّةٌ سائلة: ليس له شكلٌ ثابت، ويأخذُ شكلَ الوعاء.",
              "gas": "الهواءُ مادّةٌ غازيّة: ينتشرُ ويملأُ الوعاءَ كلَّه."}),
}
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
        elif k == "lab": c.steps.append(lab(a[0]))
        else: raise ValueError(k)

def lesson(U, lesson_no, file, key, title, items, quiz, video_title, scenes, stops, objectives, summary, pages, minutes=20):
    c = L(f"{P}-{key}-")
    run(c, items)
    c.quiz(f"اختبار: {title.split(':')[0]}", [(f"quiz-{i+1}", q) for i, q in enumerate(quiz)])
    v = anim(video_title, scenes)
    for n, (si, (p, o, a)) in enumerate(sorted(stops.items())):
        v["scenes"][si]["stop"] = Q(f"{P}-{key}-v{n+1}", p, o, a)
    finish(c, v, objectives, file, title, **U, lesson_no=lesson_no, minutes=minutes, summary=summary, pages=pages)
