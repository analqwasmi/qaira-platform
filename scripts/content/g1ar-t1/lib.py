import json
class L:
    def __init__(s, prefix): s.P=prefix; s.steps=[]; s.ids=set()
    def say(s, text, title=None, emoji=None, say=None, jo=False):
        d={"type":"say","text":text}
        if title: d["title"]=title
        if emoji: d["emoji"]=emoji
        if say: d["say"]=say
        if jo: d["dialect"]="jo"
        s.steps.append(d)
    def _q(s, i, **k):
        qid=s.P+i; assert qid not in s.ids, qid; s.ids.add(qid); k["id"]=qid
        if k.get("type")=="fill": assert "___" in k["sentence"]
        if k.get("type")=="choice": assert 0<=k["answer"]<len(k["options"])
        return k
    def q(s, i, **k): s.steps.append({"type":"question","q":s._q(i,**k)})
    def choice(s, i, prompt, opts, answer, **k):
        o=[]
        for x in opts:
            if isinstance(x,tuple): o.append({"emoji":x[0],"text":x[1]})
            else: o.append({"text":x})
        s.q(i, type="choice", prompt=prompt, options=o, answer=answer, **k)
    def tf(s,i,prompt,ans,**k): s.q(i,type="truefalse",prompt=prompt,answer=ans,**k)
    def fill(s,i,prompt,sentence,opts,ans,**k): s.q(i,type="fill",prompt=prompt,sentence=sentence,options=opts,answer=ans,**k)
    def trace(s,i,letter,prompt="اكتب الحرف بإصبعك"): s.q(i,type="trace",prompt=prompt,letter=letter,review=False)
    def order(s,i,prompt,items,**k): s.q(i,type="order",prompt=prompt,items=items,**k)
    def match(s,i,prompt,pairs,**k): s.q(i,type="match",prompt=prompt,pairs=pairs,**k)
    def quiz(s, title, qs, pass_=60):
        s.steps.append({"type":"quiz","title":title,"pass":pass_,"questions":[s._q(i,**k) for i,k in qs]})
    def C(s, prompt, opts, answer, **k):  # quiz choice helper
        o=[{"emoji":x[0],"text":x[1]} if isinstance(x,tuple) else {"text":x} for x in opts]
        return dict(type="choice",prompt=prompt,options=o,answer=answer,**k)
    def dump(s, objectives, path):
        l={"v":1,"lang":"ar","objectives":objectives,"steps":s.steps}
        json.dump(l,open(path,"w"),ensure_ascii=False,indent=1); return l

def sql(lesson, title, unit_no, unit_title, lesson_no, minutes, summary):
    js=json.dumps(lesson,ensure_ascii=False).replace("'","''")
    t=title.replace("'","''"); sm=summary.replace("'","''")
    return f"""-- الصف الأول · العربية لغتي · الفصل الأول · الوحدة {unit_no} {unit_title} · {lesson_no}: {title}
delete from public.content_items where kind='lesson' and subject='لغة عربية' and grade_min=1 and term=1 and unit_no={unit_no} and lesson_no={lesson_no};
insert into public.content_items (kind,title,subject,grade_min,grade_max,term,unit_no,unit_title,lesson_no,minutes,summary,published,lesson)
values ('lesson','{t}','لغة عربية',1,1,1,{unit_no},'{unit_title}',{lesson_no},{minutes},'{sm}',true,'{js}'::jsonb);
"""
