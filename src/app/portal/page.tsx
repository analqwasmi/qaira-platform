import Link from "next/link";
import { requireProfile } from "@/lib/auth";
import { PageHead, Stat, Empty } from "@/components/AppShell";
import { schoolContent, bySubjectUnit, kindLabel, fmtDate, subj, ctitle } from "./data";
import { getT } from "@/i18n/server";

export default async function PortalHome() {
  const { supabase, profile } = await requireProfile(["student", "teacher", "school_admin"]);
  if (profile.role === "student") return <StudentHome sb={supabase} p={profile} />;
  if (profile.role === "teacher") return <TeacherHome sb={supabase} p={profile} />;
  return <SchoolAdminHome sb={supabase} p={profile} />;
}

type P = Awaited<ReturnType<typeof requireProfile>>;

async function StudentHome({ sb, p }: { sb: P["supabase"]; p: P["profile"] }) {
  const { t, locale } = await getT();
  const today = new Date().toISOString().slice(0, 10);
  const [content, { data: attempts }, { data: assignments }, { count: due }] = await Promise.all([
    schoolContent(sb, p.school_id!, p.grade),
    sb.from("attempts").select("content_id, score, completed_at").eq("student_id", p.id),
    sb.from("assignments").select("id, due_at, note, content_id, class:classes(name)").order("due_at", { ascending: true }),
    sb.from("review_cards").select("id", { count: "exact", head: true }).lte("due_on", today),
  ]);
  const best = new Map<string, number>();
  (attempts ?? []).forEach((a) => best.set(a.content_id, Math.max(best.get(a.content_id) ?? 0, a.score ?? 0)));
  const byId = new Map(content.map((c) => [c.id, c]));
  const pending = (assignments ?? []).filter((a) => byId.has(a.content_id) && !best.has(a.content_id));

  return (
    <>
      <PageHead eyebrow={t(`الصف ${p.grade ?? ""}`, `Grade ${p.grade ?? ""}`)} title={t(`أهلاً ${p.full_name.split(" ")[0]}`, `Hello, ${p.full_name.split(" ")[0]}`)} />
      <div className="grid gap-4 sm:grid-cols-3">
        <Stat label={t("متاح لك", "Available")} value={content.length} />
        <Stat label={t("أنجزت", "Completed")} value={best.size} />
        <Stat label={t("متوسط النتيجة", "Average score")} value={best.size ? Math.round([...best.values()].reduce((a, b) => a + b, 0) / best.size) : "—"} />
      </div>

      {(due ?? 0) > 0 && (
        <Link href="/portal/review" className="mt-8 flex items-center justify-between gap-4 rounded-2xl bg-night p-6 text-mist transition hover:opacity-95">
          <span className="flex items-center gap-4">
            <span className="grid h-12 w-12 place-items-center rounded-full bg-gold-soft text-xl text-night">↻</span>
            <span><span className="block text-lg">{t("مراجعة اليوم", "Today’s review")}</span><span className="text-sm text-mist/60">{t(`${due} سؤال من دروس سابقة حتى تثبت في ذاكرتك`, `${due} questions from earlier lessons, so they stick`)}</span></span>
          </span>
          <span className="btn btn-gold !py-2">{t("ابدأ", "Start")}</span>
        </Link>
      )}

      {pending.length > 0 && (
        <section className="mt-12">
          <h2 className="text-lg">{t("مطلوب منك", "Due")}</h2>
          <ul className="mt-4 divide-y divide-line border border-line bg-white">
            {pending.map((a) => {
              const c = byId.get(a.content_id)!;
              return (
                <li key={a.id} className="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
                  <div>
                    <p>{ctitle(c, locale)}</p>
                    <p className="text-xs text-slate">{(a.class as unknown as { name: string })?.name} {a.due_at && `· ${t("التسليم", "due")} ${fmtDate(a.due_at, locale)}`} {a.note && `· ${a.note}`}</p>
                  </div>
                  <Link href={`/portal/lab/${c.id}`} className="btn btn-ink !py-2 text-sm">{t("ابدأ", "Start")}</Link>
                </li>
              );
            })}
          </ul>
        </section>
      )}

      <section className="mt-12">
        <h2 className="text-lg">{t(`منهاج الصف ${p.grade ?? ""}`, `Grade ${p.grade ?? ""} curriculum`)}</h2>
        {content.length === 0 ? (
          <div className="mt-4"><Empty>{t("لم يُضف محتوى لصفك بعد. سيظهر هنا تلقائياً فور إضافته.", "No content for your grade yet. It will appear here as soon as it’s added.")}</Empty></div>
        ) : (
          <div className="mt-6 space-y-12">
            {bySubjectUnit(content).map((s) => (
              <div key={s.subject}>
                <h3 className="display border-b border-line pb-3 text-3xl">{subj(locale, s.subject)}</h3>
                <div className="mt-5 space-y-6">
                  {s.units.map((u) => (
                    <div key={u.key} className="overflow-hidden rounded-xl border border-line bg-white">
                      {(u.no || u.title) && (
                        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-line bg-ivory px-5 py-3">
                          <p className="text-sm font-medium">{u.no ? t(`الوحدة ${u.no}`, `Unit ${u.no}`) : ""}{u.no && u.title ? ": " : ""}{u.title}</p>
                          {u.term && <p className="text-xs text-slate">{t(`الفصل ${u.term === 1 ? "الأول" : "الثاني"}`, `Term ${u.term}`)}</p>}
                        </div>
                      )}
                      <ol className="divide-y divide-line">
                        {u.items.map((c) => (
                          <li key={c.id}>
                            <Link href={`/portal/lab/${c.id}`} className="flex items-center gap-4 px-5 py-4 transition hover:bg-ivory">
                              <span className="num grid h-8 w-8 shrink-0 place-items-center rounded-full border border-line text-xs text-slate">{c.lesson_no ?? "•"}</span>
                              <span className="min-w-0 flex-1">
                                <span className="block truncate">{ctitle(c, locale)}</span>
                                <span className="text-xs text-gold">{kindLabel(t, c.kind, c.lab_slug)}{c.minutes ? ` · ${c.minutes} ${t("د", "min")}` : ""}</span>
                              </span>
                              {best.has(c.id) ? <span className="num text-sm text-ok">{best.get(c.id)}</span> : <span className="text-xs text-slate">{t("ابدأ", "Start")}</span>}
                            </Link>
                          </li>
                        ))}
                      </ol>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </>
  );
}

async function TeacherHome({ sb, p }: { sb: P["supabase"]; p: P["profile"] }) {
  const { t } = await getT();
  const { data: mine } = await sb.from("class_members").select("class:classes(id, name, grade)").eq("profile_id", p.id);
  const classes = (mine ?? []).map((m) => m.class as unknown as { id: string; name: string; grade: number }).filter(Boolean);
  const ids = classes.map((c) => c.id);
  const { data: members } = ids.length
    ? await sb.from("class_members").select("class_id, profile:profiles!inner(role)").in("class_id", ids).eq("profile.role", "student")
    : { data: [] };
  const count = (id: string) => (members ?? []).filter((m) => m.class_id === id).length;
  return (
    <>
      <PageHead eyebrow={t("المعلم", "Teacher")} title={t("صفوفي", "My classes")} />
      {classes.length === 0 ? (
        <Empty>{t("لم تُربط بأي صف بعد. تواصل مع إدارة المدرسة.", "You haven’t been added to a class yet. Contact your school admin.")}</Empty>
      ) : (
        <div className="grid gap-px bg-line sm:grid-cols-2 xl:grid-cols-3">
          {classes.map((c) => (
            <Link key={c.id} href={`/portal/class/${c.id}`} className="bg-white p-6 transition hover:bg-ivory">
              <p className="text-xs text-gold">{t("الصف", "Grade")} {c.grade}</p>
              <h3 className="display mt-3 text-3xl">{c.name}</h3>
              <p className="mt-4 text-sm text-slate"><span className="num">{count(c.id)}</span> {t("طالب", "students")}</p>
            </Link>
          ))}
        </div>
      )}
    </>
  );
}

async function SchoolAdminHome({ sb, p }: { sb: P["supabase"]; p: P["profile"] }) {
  const { t, locale } = await getT();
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
  const bySubj = new Map<string, { n: number; sum: number }>();
  const cmap = new Map(content.map((c) => [c.id, c]));
  (attempts ?? []).forEach((a) => {
    const s = subj(locale, cmap.get(a.content_id)?.subject ?? t("أخرى", "Other"));
    const v = bySubj.get(s) ?? { n: 0, sum: 0 }; v.n++; v.sum += a.score ?? 0; bySubj.set(s, v);
  });
  const ends = p.school?.ends_on;
  return (
    <>
      <PageHead eyebrow={t("إدارة المدرسة", "School admin")} title={p.school?.name ?? ""}>
        {ends && <p className="text-sm text-slate">{t("الاشتراك حتى", "Subscription until")} <span className="num">{ends}</span></p>}
      </PageHead>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat label={t("الطلاب", "Students")} value={students.length} />
        <Stat label={t("المعلمون", "Teachers")} value={teachers.length} />
        <Stat label={t("الصفوف", "Classes")} value={classes?.length ?? 0} />
        <Stat label={t("طلاب نشطون", "Active students")} value={students.length ? `${Math.round((active.size / students.length) * 100)}%` : "—"} hint={t("أنجزوا محتوى واحداً على الأقل", "Completed at least one item")} />
      </div>
      <section className="mt-12 grid gap-8 lg:grid-cols-2">
        <div>
          <h2 className="text-lg">{t("النتائج حسب المادة", "Results by subject")}</h2>
          <div className="mt-4 border border-line bg-white">
            {bySubj.size === 0 ? <p className="p-6 text-sm text-slate">{t("لا توجد محاولات بعد.", "No attempts yet.")}</p> :
              [...bySubj.entries()].map(([s, v]) => {
                const avg = Math.round(v.sum / v.n);
                return (
                  <div key={s} className="border-b border-line px-5 py-4 last:border-0">
                    <div className="flex justify-between text-sm"><span>{s}</span><span className="num">{avg} · {v.n} {t("محاولة", "attempts")}</span></div>
                    <div className="mt-2 h-1 bg-bone"><div className="h-1 bg-gold" style={{ width: `${avg}%` }} /></div>
                  </div>
                );
              })}
          </div>
        </div>
        <div>
          <h2 className="text-lg">{t("المحتوى المفتوح لمدرستكم", "Content open to your school")}</h2>
          <ul className="mt-4 divide-y divide-line border border-line bg-white text-sm">
            {content.map((c) => {
              const n = (attempts ?? []).filter((a) => a.content_id === c.id).length;
              return (
                <li key={c.id} className="flex justify-between px-5 py-3">
                  <span>{ctitle(c, locale)} <span className="text-xs text-slate">· {subj(locale, c.subject)} · {c.grade_min}–{c.grade_max}</span></span>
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
