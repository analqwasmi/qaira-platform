import Link from "next/link";
import { requireProfile } from "@/lib/auth";
import { PageHead, Stat, Empty } from "@/components/AppShell";
import { schoolContent, KIND_LABEL, fmtDate } from "./data";

export default async function PortalHome() {
  const { supabase, profile } = await requireProfile(["student", "teacher", "school_admin"]);
  if (profile.role === "student") return <StudentHome sb={supabase} p={profile} />;
  if (profile.role === "teacher") return <TeacherHome sb={supabase} p={profile} />;
  return <SchoolAdminHome sb={supabase} p={profile} />;
}

type P = Awaited<ReturnType<typeof requireProfile>>;

async function StudentHome({ sb, p }: { sb: P["supabase"]; p: P["profile"] }) {
  const [content, { data: attempts }, { data: assignments }] = await Promise.all([
    schoolContent(sb, p.school_id!),
    sb.from("attempts").select("content_id, score, completed_at").eq("student_id", p.id),
    sb.from("assignments").select("id, due_at, note, content_id, class:classes(name)").order("due_at", { ascending: true }),
  ]);
  const best = new Map<string, number>();
  (attempts ?? []).forEach((a) => best.set(a.content_id, Math.max(best.get(a.content_id) ?? 0, a.score ?? 0)));
  const byId = new Map(content.map((c) => [c.id, c]));
  const pending = (assignments ?? []).filter((a) => byId.has(a.content_id) && !best.has(a.content_id));

  return (
    <>
      <PageHead eyebrow={`الصف ${p.grade ?? ""}`} title={`أهلاً ${p.full_name.split(" ")[0]}`} />
      <div className="grid gap-4 sm:grid-cols-3">
        <Stat label="متاح لك" value={content.length} />
        <Stat label="أنجزت" value={best.size} />
        <Stat label="متوسط النتيجة" value={best.size ? Math.round([...best.values()].reduce((a, b) => a + b, 0) / best.size) : "—"} />
      </div>

      {pending.length > 0 && (
        <section className="mt-12">
          <h2 className="text-lg">مطلوب منك</h2>
          <ul className="mt-4 divide-y divide-line border border-line bg-white">
            {pending.map((a) => {
              const c = byId.get(a.content_id)!;
              return (
                <li key={a.id} className="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
                  <div>
                    <p>{c.title}</p>
                    <p className="text-xs text-slate">{(a.class as unknown as { name: string })?.name} {a.due_at && `· التسليم ${fmtDate(a.due_at)}`} {a.note && `· ${a.note}`}</p>
                  </div>
                  <Link href={`/portal/lab/${c.id}`} className="btn btn-ink !py-2 text-sm">ابدأ</Link>
                </li>
              );
            })}
          </ul>
        </section>
      )}

      <section className="mt-12">
        <h2 className="text-lg">كل المحتوى</h2>
        {content.length === 0 ? (
          <div className="mt-4"><Empty>لم يُفتح محتوى لصفك بعد.</Empty></div>
        ) : (
          <div className="mt-4 grid gap-px bg-line sm:grid-cols-2 xl:grid-cols-3">
            {content.map((c) => (
              <Link key={c.id} href={`/portal/lab/${c.id}`} className="group bg-white p-6 transition hover:bg-ivory">
                <div className="flex justify-between text-xs">
                  <span className="text-gold">{c.subject} · {KIND_LABEL[c.kind]}</span>
                  {best.has(c.id) ? <span className="num text-ok">{best.get(c.id)}</span> : <span className="text-slate">جديد</span>}
                </div>
                <h3 className="mt-4 text-lg">{c.title}</h3>
                <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate">{c.summary}</p>
              </Link>
            ))}
          </div>
        )}
      </section>
    </>
  );
}

async function TeacherHome({ sb, p }: { sb: P["supabase"]; p: P["profile"] }) {
  const { data: mine } = await sb.from("class_members").select("class:classes(id, name, grade)").eq("profile_id", p.id);
  const classes = (mine ?? []).map((m) => m.class as unknown as { id: string; name: string; grade: number }).filter(Boolean);
  const ids = classes.map((c) => c.id);
  const { data: members } = ids.length
    ? await sb.from("class_members").select("class_id, profile:profiles!inner(role)").in("class_id", ids).eq("profile.role", "student")
    : { data: [] };
  const count = (id: string) => (members ?? []).filter((m) => m.class_id === id).length;
  return (
    <>
      <PageHead eyebrow="المعلم" title="صفوفي" />
      {classes.length === 0 ? (
        <Empty>لم تُربط بأي صف بعد. تواصل مع إدارة المدرسة.</Empty>
      ) : (
        <div className="grid gap-px bg-line sm:grid-cols-2 xl:grid-cols-3">
          {classes.map((c) => (
            <Link key={c.id} href={`/portal/class/${c.id}`} className="bg-white p-6 transition hover:bg-ivory">
              <p className="text-xs text-gold">الصف {c.grade}</p>
              <h3 className="mt-3 text-2xl font-light">{c.name}</h3>
              <p className="mt-4 text-sm text-slate"><span className="num">{count(c.id)}</span> طالب</p>
            </Link>
          ))}
        </div>
      )}
    </>
  );
}

async function SchoolAdminHome({ sb, p }: { sb: P["supabase"]; p: P["profile"] }) {
  const sid = p.school_id!;
  const [{ data: people }, { data: classes }, { data: attempts }, content] = await Promise.all([
    sb.from("profiles").select("id, role, grade").eq("school_id", sid),
    sb.from("classes").select("id").eq("school_id", sid),
    sb.from("attempts").select("student_id, content_id, score").eq("school_id", sid),
    schoolContent(sb, sid),
  ]);
  const students = (people ?? []).filter((x) => x.role === "student");
  const teachers = (people ?? []).filter((x) => x.role === "teacher");
  const active = new Set((attempts ?? []).map((a) => a.student_id));
  const subj = new Map<string, { n: number; sum: number }>();
  const cmap = new Map(content.map((c) => [c.id, c]));
  (attempts ?? []).forEach((a) => {
    const s = cmap.get(a.content_id)?.subject ?? "أخرى";
    const v = subj.get(s) ?? { n: 0, sum: 0 }; v.n++; v.sum += a.score ?? 0; subj.set(s, v);
  });
  const ends = p.school?.ends_on;
  return (
    <>
      <PageHead eyebrow="إدارة المدرسة" title={p.school?.name ?? ""}>
        {ends && <p className="text-sm text-slate">الاشتراك حتى <span className="num">{ends}</span></p>}
      </PageHead>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat label="الطلاب" value={students.length} />
        <Stat label="المعلمون" value={teachers.length} />
        <Stat label="الصفوف" value={classes?.length ?? 0} />
        <Stat label="طلاب نشطون" value={students.length ? `${Math.round((active.size / students.length) * 100)}%` : "—"} hint="أنجزوا مختبراً واحداً على الأقل" />
      </div>
      <section className="mt-12 grid gap-8 lg:grid-cols-2">
        <div>
          <h2 className="text-lg">النتائج حسب المادة</h2>
          <div className="mt-4 border border-line bg-white">
            {subj.size === 0 ? <p className="p-6 text-sm text-slate">لا توجد محاولات بعد.</p> :
              [...subj.entries()].map(([s, v]) => {
                const avg = Math.round(v.sum / v.n);
                return (
                  <div key={s} className="border-b border-line px-5 py-4 last:border-0">
                    <div className="flex justify-between text-sm"><span>{s}</span><span className="num">{avg} · {v.n} محاولة</span></div>
                    <div className="mt-2 h-1 bg-bone"><div className="h-1 bg-gold" style={{ width: `${avg}%` }} /></div>
                  </div>
                );
              })}
          </div>
        </div>
        <div>
          <h2 className="text-lg">المحتوى المفتوح لمدرستكم</h2>
          <ul className="mt-4 divide-y divide-line border border-line bg-white text-sm">
            {content.map((c) => {
              const n = (attempts ?? []).filter((a) => a.content_id === c.id).length;
              return (
                <li key={c.id} className="flex justify-between px-5 py-3">
                  <span>{c.title} <span className="text-xs text-slate">· {c.subject} · {c.grade_min}–{c.grade_max}</span></span>
                  <span className="num text-slate">{n}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </>
  );
}
