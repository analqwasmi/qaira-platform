-- 0005: interactive lessons (JSON) + spaced review (Leitner boxes)
alter table public.content_items add column if not exists lesson jsonb;

create table if not exists public.review_cards (
  id          uuid primary key default gen_random_uuid(),
  student_id  uuid not null references public.profiles(id) on delete cascade,
  content_id  uuid not null references public.content_items(id) on delete cascade,
  item_key    text not null,
  box         smallint not null default 0,
  due_on      date not null default (current_date + 1),
  reviews     int not null default 0,
  lapses      int not null default 0,
  last_seen   timestamptz,
  created_at  timestamptz not null default now(),
  unique (student_id, content_id, item_key)
);
create index if not exists review_cards_due on public.review_cards (student_id, due_on);

alter table public.review_cards enable row level security;
drop policy if exists "student owns review cards" on public.review_cards;
create policy "student owns review cards" on public.review_cards for all
  using (student_id = auth.uid()) with check (student_id = auth.uid() and public.can_see_content(content_id));
drop policy if exists "admin all review cards" on public.review_cards;
create policy "admin all review cards" on public.review_cards for all using (public.is_qaira_admin()) with check (public.is_qaira_admin());
drop policy if exists "staff read school review cards" on public.review_cards;
create policy "staff read school review cards" on public.review_cards for select
  using (public.my_role() in ('school_admin', 'teacher') and exists (select 1 from public.profiles p where p.id = student_id and p.school_id = public.my_school()));

grant select, insert, update, delete on public.review_cards to authenticated;
grant all on public.review_cards to service_role;
