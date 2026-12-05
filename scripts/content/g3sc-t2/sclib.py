"""Grade 3 «العلوم» term 2: same builders as Grade 1 (scripts/content/g1sc-t2), writes to content/grade3-science-t2.
Question ids g3sc2-<key>-. Each lesson carries a virtual lab (src/lessons/science/LabsG3.tsx) and sorting activities."""
import json, os, sys
HERE = os.path.dirname(__file__)
sys.path.insert(0, os.path.join(HERE, "../g1ar-t1"))
import lib2
from lib import L
from lib2 import anim, T, W, R, Q

ROOT = os.path.abspath(os.path.join(HERE, "../../.."))
CONTENT = os.path.join(ROOT, "content/grade3-science-t2") + "/"
P = "g3sc2"
SUBJECT = "علوم"

def sql(lesson, title, unit_no, unit_title, lesson_no, minutes, summary):
    js = json.dumps(lesson, ensure_ascii=False).replace("'", "''")
    t, sm, ut = title.replace("'", "''"), summary.replace("'", "''"), unit_title.replace("'", "''")
    return f"""-- الصف الثالث · العلوم · الفصل الثاني · الوحدة {unit_no} {unit_title} · {lesson_no}: {title}
delete from public.content_items where kind='lesson' and subject='{SUBJECT}' and grade_min=3 and term=2 and unit_no={unit_no} and lesson_no={lesson_no};
insert into public.content_items (kind,title,subject,grade_min,grade_max,term,unit_no,unit_title,lesson_no,minutes,summary,published,lesson)
values ('lesson','{t}','{SUBJECT}',3,3,2,{unit_no},'{ut}',{lesson_no},{minutes},'{sm}',true,'{js}'::jsonb);
"""
lib2.CONTENT = CONTENT
lib2.sql = sql
finish = lib2.finish
C = L("x").C
def TF(p, a): return dict(type="truefalse", prompt=p, answer=a)

# Every virtual lab: its title, what to do, its tasks, and every line it says (recorded like any other line).
LABS = {
  "particles": ("مختبري: جُسيماتُ المادّة", "اخترْ حالةً للمادّة، وشاهدْ جُسيماتِها مكبّرة، ثمّ انقلْها إلى وعاءٍ آخرَ ولاحظ.",
                [("solid", "صلبة"), ("liquid", "سائلة"), ("gas", "غازيّة"), ("pour", "أنقلُها إلى وعاءٍ آخر")],
                {"solid": "جُسيماتُ المادّةِ الصلبةِ متقاربةٌ ومتراصّة؛ لذلكَ لها شكلٌ محدّدٌ وحجمٌ ثابت.",
                 "liquid": "جُسيماتُ المادّةِ السائلةِ متقاربةٌ وغيرُ متراصّة؛ لذلكَ ليسَ لها شكلٌ محدّد، وحجمُها ثابت.",
                 "gas": "جُسيماتُ المادّةِ الغازيّةِ متباعدةٌ جدّاً؛ لذلكَ تنتشرُ في الوعاءِ كلِّه، فلا شكلَ محدّداً لها ولا حجمَ ثابتاً.",
                 "pour-solid": "انتقلَ المكعّبُ إلى الوعاءِ الجديد، وبقيَ شكلُهُ وحجمُهُ كما هما.",
                 "pour-liquid": "تغيّرَ شكلُ السائلِ ليأخذَ شكلَ الوعاءِ الجديد، لكنَّ حجمَهُ بقيَ ثابتاً.",
                 "pour-gas": "انتشرَ الغازُ ليملأَ الوعاءَ الجديدَ كلَّه؛ فهو يأخذُ شكلَ الوعاءِ وحجمَه."}),
  "weigh": ("مختبري: أقيسُ الكتلةَ بالميزانِ ذي الكفّتين", "ضعِ الجسمَ في إحدى الكفّتين، ثمّ أضفِ العياراتِ إلى الكفّةِ الأخرى حتّى تتوازنَ الكفّتان، واجمعْ كتلَ العيارات.",
             [("apple", "كتلة التفّاحة"), ("ball", "كتلة كرة التنس")],
             {"apple": "توازنتِ الكفّتان! مجموعُ العياراتِ مئةٌ وثمانونَ غراماً؛ إذن كتلةُ التفّاحةِ مئةٌ وثمانونَ غراماً.",
              "ball": "توازنتِ الكفّتان! مجموعُ العياراتِ ستّونَ غراماً؛ إذن كتلةُ كرةِ التنسِ ستّونَ غراماً.",
              "less": "انخفضتْ كفّةُ العيارات؛ كتلتُها أكبر. ارفعْ عياراً.", "first": "اخترْ جسماً أوّلاً، وضعْهُ في الكفّة."}),
  "separate": ("مختبري: أفصلُ مكوّناتِ المخلوط", "اخترْ مخلوطاً، ثمّ اخترِ الطريقةَ المناسبةَ لفصلِ مكوّناتِه.",
               [("magnet", "المغناطيس"), ("sieve", "الغربال"), ("filter", "الترشيح"), ("hand", "الفصل باليد")],
               {"magnet": "جذبَ المغناطيسُ المساميرَ الحديديّة، فانفصلتْ عن الطحينِ والعدس.",
                "sieve": "مرَّ الطحينُ الناعمُ من ثقوبِ الغربال، وبقيَ العدسُ فوقَه.",
                "filter": "مرَّ الماءُ من ورقِ الترشيح، وبقيتْ حبيباتُ التربةِ عليه.",
                "hand": "التقطتُ الفاصولياءَ باليد؛ لأنَّ حبّاتِها كبيرةٌ وألوانُها مختلفة.",
                "no-hand": "حبيباتُ هذا الخليطِ صغيرةٌ أو سائلة، لا يمكنُ التقاطُها باليد. جرّبْ طريقةً أخرى.",
                "no-sieve": "الغربالُ لا يفصلُ هذا الخليط. فكّرْ في خصائصِ مكوّناتِه.",
                "no-magnet": "لا يوجدُ في هذا الخليطِ شيءٌ يجذبُه المغناطيس. جرّبْ طريقةً أخرى.",
                "no-filter": "ورقُ الترشيحِ يفصلُ المادّةَ الصلبةَ عن السائلة. جرّبْ طريقةً أخرى."}),
  "earth": ("مختبري: أشكالُ اليابسةِ والماء", "المسْ كلَّ شكلٍ من أشكالِ اليابسةِ والماءِ في الصورة، وتعرّفْ عليه.",
            [("mountain", "جبل"), ("valley", "وادٍ"), ("plain", "سهل"), ("island", "جزيرة"), ("river", "نهر"), ("sea", "بحر"), ("ocean", "محيط")],
            {"mountain": "الجبل: أرضٌ مرتفعةٌ عن سطحِ الأرض، لها قمّةٌ وقاع، مثلُ جبالِ عجلون.",
             "valley": "الوادي: منطقةٌ منخفضةٌ بينَ جبلين، مثلُ وادي الأردنّ.",
             "plain": "السهل: أرضٌ منبسطةٌ وممتدّة، مثلُ سهولِ إربد.",
             "island": "الجزيرة: جزءٌ صغيرٌ من اليابسةِ يحيطُ به الماءُ من الجهاتِ جميعِها.",
             "river": "النهر: مجرًى مائيٌّ تجري فيه مياهٌ عذبة، مثلُ نهرِ الأردنّ.",
             "sea": "البحر: تجمّعٌ مائيٌّ مالحٌ أصغرُ من المحيط، مثلُ البحرِ الأحمرِ الذي تطلُّ عليه مدينةُ العقبة.",
             "ocean": "المحيط: تجمّعٌ كبيرٌ وعميقٌ من الماءِ المالح، مثلُ المحيطِ الأطلسيّ."}),
  "fossil": ("مختبري: كيف تتكوّنُ الأحفورة؟", "رتّبْ مراحلَ تكوّنِ الأحفورةِ بالضغطِ عليها بالترتيب، ثمّ اصنعْ أثراً أحفوريّاً بقدمِ الديناصور.",
             [("die", "موت كائن حيّ"), ("bury", "الدفن"), ("decay", "التحلّل"), ("fossil", "تكوّن الأحفورة"), ("trace", "أثر أحفوريّ")],
             {"die": "أوّلاً: يموتُ كائنٌ حيّ.", "bury": "ثانياً: تُدفنُ بقاياهُ في الرملِ والطين، وتتراكمُ فوقَها الطبقات.",
              "decay": "ثالثاً: تتحلّلُ الأجزاءُ الرخوة، وتبقى الأجزاءُ الصلبةُ مثلُ العظامِ والأسنان.",
              "fossil": "رابعاً: تتصلّبُ البقايا داخلَ الصخورِ لتصبحَ أحفورة.",
              "trace": "تركتِ الأقدامُ آثاراً في المعجون، تماماً كآثارِ أقدامِ الديناصوراتِ في الصخور. هذه آثارٌ أحفوريّة.",
              "order": "انتبهْ إلى الترتيب: ابدأْ من المرحلةِ الأولى."}),
  "senses": ("مختبري: حواسّي تحميني", "لكلِّ خطرٍ حاسّةٌ تنبّهُني إليه. اخترِ الحاسّةَ المناسبةَ لكلِّ خطر.",
             [("alarm", "إنذار الحريق"), ("gas", "تسرّب الغاز"), ("food", "طعام فاسد"), ("hole", "حفرة"), ("hot", "قدر ساخنة")],
             {"alarm": "صحيح! حاسّةُ السمعِ تنبّهُني إلى صوتِ جهازِ الإنذار، فأبتعدُ عن الخطرِ بسرعة.",
              "gas": "صحيح! حاسّةُ الشمِّ تنبّهُني إلى رائحةِ الغاز، فأفتحُ النوافذَ وأخبرُ أسرتي.",
              "food": "صحيح! حاسّةُ التذوّقِ تنبّهُني إلى الطعامِ غيرِ المستساغ، فأتوقّفُ عن تناولِه.",
              "hole": "صحيح! حاسّةُ البصرِ تساعدُني على رؤيةِ الحفرة، فأبتعدُ عنها ولا أسقطُ فيها.",
              "hot": "صحيح! حاسّةُ اللمسِ تنبّهُني إلى الحرارة، فأُبعدُ يدي عن القِدرِ الساخنة.",
              "no": "فكّرْ مرّةً أخرى: كيف أعرفُ بهذا الخطر؟"}),
  "street": ("مختبري: شارعٌ آمن", "اعبرِ الشارعَ بأمان، والبسِ الخوذةَ قبلَ ركوبِ الدرّاجة، وضعْ حزامَ الأمانِ في السيّارة.",
             [("cross", "أعبر بأمان"), ("helmet", "الخوذة"), ("belt", "حزام الأمان")],
             {"cross": "أحسنت! عبرتَ من ممرِّ المشاةِ عندما أضاءتِ الإشارةُ الخضراءُ للمشاة.",
              "red": "انتظرْ! إشارةُ المشاةِ حمراء، والسيّاراتُ تمرّ.",
              "mid": "هذا خطر! لا أعبرُ الشارعَ من وسطِه، بل من ممرِّ المشاة.",
              "helmet": "أحسنت! الخوذةُ تحمي رأسي عندَ ركوبِ الدرّاجةِ الهوائيّة.",
              "belt": "أحسنت! أجلسُ في المقعدِ الخلفيّ للسيّارة، وأضعُ حزامَ الأمان."}),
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
