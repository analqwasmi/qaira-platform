-- 0004: curriculum structure. Content is the same for every subscribed school and follows the
-- official Jordanian curriculum: grade -> subject -> (term) -> unit -> lesson, in book order.
alter table public.content_items
  add column if not exists term       smallint check (term in (1, 2)),
  add column if not exists unit_no    smallint,
  add column if not exists unit_title text,
  add column if not exists lesson_no  smallint;

create index if not exists content_items_order on public.content_items (grade_min, subject, term, unit_no, lesson_no);

-- Content now opens automatically for every active school, filtered by the student's grade.
-- (school_content is no longer used for access.)
create or replace function public.can_see_content(c uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select public.is_qaira_admin() or exists (
    select 1 from public.content_items ci
    join public.profiles p on p.id = auth.uid()
    where ci.id = c and ci.published
      and p.school_id is not null and public.school_active(p.school_id)
      and (p.role <> 'student' or p.grade between ci.grade_min and ci.grade_max)
  )
$$;
