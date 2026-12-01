-- 0003: per-school visual identity (white-label portal)
alter table public.schools
  add column if not exists logo_url      text,
  add column if not exists brand_primary text check (brand_primary ~ '^#[0-9a-fA-F]{6}$'),
  add column if not exists brand_accent  text check (brand_accent  ~ '^#[0-9a-fA-F]{6}$');

-- Public bucket for school logos. Uploads happen server-side with the service role only.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('school-logos', 'school-logos', true, 1048576, array['image/png','image/jpeg','image/webp','image/svg+xml'])
on conflict (id) do nothing;

-- New interactive formats for literary & memorisation subjects
insert into public.content_items (kind, title, subject, summary, lab_slug, grade_min, grade_max, minutes, is_public_sample)
select v.* from (values
  ('lab'::content_kind, 'يوم في بيت الحكمة', 'تاريخ', 'قصة تفاعلية: عِش يوماً في بغداد العباسية واتخذ القرار.', 'house-of-wisdom', 7, 10, 15, true),
  ('lab'::content_kind, 'حفظ الشعر بالاسترجاع المتدرج', 'لغة وأدب', 'مدرّب حفظ يخفي الأبيات تدريجياً حتى تسترجعها وحدك.', 'poetry-memory', 6, 12, 10, true),
  ('lab'::content_kind, 'محطات من التاريخ العربي', 'تاريخ', 'رتّب الأحداث على خط الزمن واكتشف العلاقة بينها.', 'history-timeline', 7, 11, 10, false)
) as v(kind, title, subject, summary, lab_slug, grade_min, grade_max, minutes, is_public_sample)
where not exists (select 1 from public.content_items c where c.lab_slug = v.lab_slug);
