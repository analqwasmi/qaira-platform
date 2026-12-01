-- QAIRA platform schema
create extension if not exists pgcrypto;

create type public.app_role as enum ('qaira_admin', 'school_admin', 'teacher', 'student');
create type public.school_status as enum ('active', 'paused', 'expired');
create type public.content_kind as enum ('lab', 'lesson', 'worksheet', 'video');

create table public.schools (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  city text,
  contact_name text,
  contact_email text,
  contact_phone text,
  status public.school_status not null default 'active',
  seats int not null default 100,
  starts_on date default current_date,
  ends_on date,
  created_at timestamptz not null default now()
);

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  username text unique,
  role public.app_role not null,
  school_id uuid references public.schools(id) on delete cascade,
  grade int check (grade between 1 and 12),
  created_at timestamptz not null default now(),
  constraint school_required check (role = 'qaira_admin' or school_id is not null)
);
create index on public.profiles (school_id, role);

create table public.classes (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references public.schools(id) on delete cascade,
  name text not null,
  grade int not null check (grade between 1 and 12),
  created_at timestamptz not null default now(),
  unique (school_id, name)
);

create table public.class_members (
  class_id uuid references public.classes(id) on delete cascade,
  profile_id uuid references public.profiles(id) on delete cascade,
  primary key (class_id, profile_id)
);
create index on public.class_members (profile_id);

create table public.content_items (
  id uuid primary key default gen_random_uuid(),
  kind public.content_kind not null default 'lab',
  title text not null,
  subject text not null,
  summary text,
  lab_slug text,          -- for kind = 'lab': key of the interactive lab component
  body text,              -- for lessons/worksheets (markdown)
  url text,               -- for videos / external files
  grade_min int not null default 1,
  grade_max int not null default 12,
  minutes int,
  is_public_sample boolean not null default false,
  published boolean not null default true,
  created_at timestamptz not null default now()
);

-- Which content each subscribed school can see (optionally limited to some grades)
create table public.school_content (
  school_id uuid references public.schools(id) on delete cascade,
  content_id uuid references public.content_items(id) on delete cascade,
  grades int[],           -- null = all grades in the item's range
  primary key (school_id, content_id)
);

create table public.assignments (
  id uuid primary key default gen_random_uuid(),
  class_id uuid not null references public.classes(id) on delete cascade,
  content_id uuid not null references public.content_items(id) on delete cascade,
  due_at timestamptz,
  note text,
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now()
);

create table public.attempts (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.profiles(id) on delete cascade,
  school_id uuid not null references public.schools(id) on delete cascade,
  content_id uuid not null references public.content_items(id) on delete cascade,
  score int check (score between 0 and 100),
  data jsonb not null default '{}',
  completed_at timestamptz not null default now()
);
create index on public.attempts (school_id, content_id);
create index on public.attempts (student_id);

create table public.inquiries (
  id uuid primary key default gen_random_uuid(),
  school_name text not null,
  contact_name text not null,
  role text, email text, phone text, city text, students int, message text,
  handled boolean not null default false,
  created_at timestamptz not null default now()
);

-- ===== helper functions (security definer, avoid RLS recursion) =====
create or replace function public.my_role() returns public.app_role
language sql stable security definer set search_path = public as
$$ select role from public.profiles where id = auth.uid() $$;

create or replace function public.my_school() returns uuid
language sql stable security definer set search_path = public as
$$ select school_id from public.profiles where id = auth.uid() $$;

create or replace function public.my_grade() returns int
language sql stable security definer set search_path = public as
$$ select grade from public.profiles where id = auth.uid() $$;

create or replace function public.is_qaira_admin() returns boolean
language sql stable security definer set search_path = public as
$$ select coalesce((select role = 'qaira_admin' from public.profiles where id = auth.uid()), false) $$;

create or replace function public.school_active(s uuid) returns boolean
language sql stable security definer set search_path = public as
$$ select exists (select 1 from public.schools where id = s and status = 'active' and (ends_on is null or ends_on >= current_date)) $$;

create or replace function public.teaches(c uuid) returns boolean
language sql stable security definer set search_path = public as
$$ select exists (select 1 from public.class_members m join public.profiles p on p.id = m.profile_id
                  where m.class_id = c and m.profile_id = auth.uid() and p.role = 'teacher') $$;

create or replace function public.can_see_content(c uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select public.is_qaira_admin() or exists (
    select 1 from public.school_content sc
    join public.content_items ci on ci.id = sc.content_id
    join public.profiles p on p.id = auth.uid()
    where sc.content_id = c and sc.school_id = p.school_id and ci.published
      and public.school_active(p.school_id)
      and (p.role <> 'student' or (
            p.grade between ci.grade_min and ci.grade_max
            and (sc.grades is null or p.grade = any(sc.grades))))
  )
$$;

-- ===== RLS =====
alter table public.schools enable row level security;
alter table public.profiles enable row level security;
alter table public.classes enable row level security;
alter table public.class_members enable row level security;
alter table public.content_items enable row level security;
alter table public.school_content enable row level security;
alter table public.assignments enable row level security;
alter table public.attempts enable row level security;
alter table public.inquiries enable row level security;

-- schools
create policy "admin all schools" on public.schools for all using (public.is_qaira_admin()) with check (public.is_qaira_admin());
create policy "members read own school" on public.schools for select using (id = public.my_school());

-- profiles
create policy "admin all profiles" on public.profiles for all using (public.is_qaira_admin()) with check (public.is_qaira_admin());
create policy "read self" on public.profiles for select using (id = auth.uid());
create policy "staff read school profiles" on public.profiles for select
  using (school_id = public.my_school() and public.my_role() in ('school_admin', 'teacher'));

-- classes & membership
create policy "admin all classes" on public.classes for all using (public.is_qaira_admin()) with check (public.is_qaira_admin());
create policy "school reads classes" on public.classes for select using (school_id = public.my_school());
create policy "school admin manages classes" on public.classes for all
  using (school_id = public.my_school() and public.my_role() = 'school_admin')
  with check (school_id = public.my_school() and public.my_role() = 'school_admin');

create policy "admin all members" on public.class_members for all using (public.is_qaira_admin()) with check (public.is_qaira_admin());
create policy "read own membership" on public.class_members for select using (profile_id = auth.uid());
create policy "staff read memberships" on public.class_members for select
  using (public.my_role() in ('school_admin', 'teacher')
         and exists (select 1 from public.classes c where c.id = class_id and c.school_id = public.my_school()));
create policy "school admin manages members" on public.class_members for all
  using (public.my_role() = 'school_admin' and exists (select 1 from public.classes c where c.id = class_id and c.school_id = public.my_school()))
  with check (public.my_role() = 'school_admin' and exists (select 1 from public.classes c where c.id = class_id and c.school_id = public.my_school()));

-- content
create policy "admin all content" on public.content_items for all using (public.is_qaira_admin()) with check (public.is_qaira_admin());
create policy "public samples" on public.content_items for select using (is_public_sample and published);
create policy "school content" on public.content_items for select using (public.can_see_content(id));

create policy "admin all school_content" on public.school_content for all using (public.is_qaira_admin()) with check (public.is_qaira_admin());
create policy "school reads its content map" on public.school_content for select using (school_id = public.my_school());

-- assignments
create policy "admin all assignments" on public.assignments for all using (public.is_qaira_admin()) with check (public.is_qaira_admin());
create policy "teacher manages own class assignments" on public.assignments for all
  using (public.teaches(class_id)) with check (public.teaches(class_id) and public.can_see_content(content_id));
create policy "class reads assignments" on public.assignments for select
  using (exists (select 1 from public.class_members m where m.class_id = assignments.class_id and m.profile_id = auth.uid())
         or (public.my_role() = 'school_admin' and exists (select 1 from public.classes c where c.id = class_id and c.school_id = public.my_school())));

-- attempts
create policy "admin all attempts" on public.attempts for all using (public.is_qaira_admin()) with check (public.is_qaira_admin());
create policy "student inserts own attempts" on public.attempts for insert
  with check (student_id = auth.uid() and school_id = public.my_school() and public.my_role() = 'student' and public.can_see_content(content_id));
create policy "student reads own attempts" on public.attempts for select using (student_id = auth.uid());
create policy "staff read school attempts" on public.attempts for select
  using (school_id = public.my_school() and public.my_role() in ('school_admin', 'teacher'));

-- inquiries: QAIRA team only (website inserts with service role)
create policy "admin all inquiries" on public.inquiries for all using (public.is_qaira_admin()) with check (public.is_qaira_admin());

-- ===== seed: interactive labs =====
insert into public.content_items (kind, title, subject, summary, lab_slug, grade_min, grade_max, minutes, is_public_sample) values
 ('lab', 'البندول البسيط', 'فيزياء', 'قِس زمن الدورة وغيّر الطول والجاذبية والزاوية.', 'pendulum', 9, 11, 25, true),
 ('lab', 'قانون أوم', 'فيزياء', 'دائرة حية بفولتميتر وأميتر، واكشف مقاومة مجهولة.', 'ohms-law', 8, 10, 20, true),
 ('lab', 'المعايرة الحمضية القاعدية', 'كيمياء', 'أضف القاعدة قطرة قطرة واحسب تركيز الحمض.', 'titration', 10, 12, 30, true),
 ('lab', 'حركة المقذوفات', 'فيزياء', 'اضبط الزاوية والسرعة لإصابة الهدف.', 'projectile', 10, 11, 20, false),
 ('lab', 'نشاط الإنزيمات', 'أحياء', 'جد الحرارة والـ pH المثاليين لإنزيم الكاتاليز.', 'enzyme', 10, 12, 30, false);
