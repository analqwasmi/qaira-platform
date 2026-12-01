-- Newer Supabase projects do not grant Data API access on new tables by default.
-- Every table has RLS enabled, so these grants only open what the policies allow.
grant usage on schema public to anon, authenticated, service_role;
grant select on all tables in schema public to anon;
grant select, insert, update, delete on all tables in schema public to authenticated;
grant all on all tables in schema public to service_role;
grant usage, select on all sequences in schema public to authenticated, service_role;
grant execute on all functions in schema public to anon, authenticated, service_role;
alter default privileges in schema public grant select on tables to anon;
alter default privileges in schema public grant select, insert, update, delete on tables to authenticated;
alter default privileges in schema public grant all on tables to service_role;
-- keep API roles to row-level operations only (TRUNCATE etc. bypass RLS)
revoke truncate, references, trigger on all tables in schema public from anon, authenticated;
