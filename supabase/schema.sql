create table if not exists public.keepers (
  id uuid primary key,
  display_name text not null,
  specialty text not null
);

insert into public.keepers (id, display_name, specialty) values
  ('00000000-0000-4000-8000-000000000001', '森', 'さとやまの森（日本の動物・鳥類・両生類）'),
  ('00000000-0000-4000-8000-000000000002', '中村', 'アフリカ草原（大型草食動物・鳥類）'),
  ('00000000-0000-4000-8000-000000000003', '林', 'アジアの森と湿地（水辺の動物）'),
  ('00000000-0000-4000-8000-000000000004', '佐藤', '熱帯館・小獣館（小型哺乳類・爬虫類）'),
  ('00000000-0000-4000-8000-000000000005', '小林', 'ふれあい広場（家畜・小動物）'),
  ('00000000-0000-4000-8000-000000000006', '山本', '猛獣の丘（大型哺乳類）'),
  ('00000000-0000-4000-8000-000000000007', '広報', '総合案内（担当分野が分からない質問）')
on conflict (id) do update
set display_name = excluded.display_name, specialty = excluded.specialty;

create table if not exists public.staff_profiles (
  user_id uuid primary key references auth.users (id) on delete cascade,
  keeper_id uuid not null references public.keepers (id),
  is_active boolean not null default true
);

create table if not exists public.questions (
  id uuid primary key default gen_random_uuid(),
  animal_name text check (animal_name is null or char_length(animal_name) <= 120),
  question text not null check (char_length(btrim(question)) between 3 and 1000),
  preferred_keeper_id uuid not null references public.keepers (id),
  reply text,
  status text not null default 'pending' check (status in ('pending', 'answered', 'rejected')),
  created_at timestamptz not null default now(),
  constraint answered_question_has_reply check (
    (status in ('pending', 'rejected') and reply is null)
    or (
      status = 'answered'
      and reply is not null
      and char_length(btrim(reply)) between 2 and 2000
    )
  )
);

create index if not exists questions_keeper_status_created_idx
  on public.questions (preferred_keeper_id, status, created_at);
create index if not exists questions_public_answers_idx
  on public.questions (created_at desc) where status = 'answered';

alter table public.keepers enable row level security;
alter table public.staff_profiles enable row level security;
alter table public.questions enable row level security;

drop policy if exists "keepers are publicly readable" on public.keepers;
create policy "keepers are publicly readable"
  on public.keepers for select to anon, authenticated using (true);

drop policy if exists "staff can read their own profile" on public.staff_profiles;
create policy "staff can read their own profile"
  on public.staff_profiles for select to authenticated
  using (user_id = (select auth.uid()) and is_active);

drop policy if exists "published questions are publicly readable" on public.questions;
create policy "published questions are publicly readable"
  on public.questions for select to anon, authenticated
  using (status = 'answered');

drop policy if exists "staff can read assigned questions" on public.questions;
create policy "staff can read assigned questions"
  on public.questions for select to authenticated
  using (
    exists (
      select 1 from public.staff_profiles as staff
      where staff.user_id = (select auth.uid())
        and staff.keeper_id = questions.preferred_keeper_id
        and staff.is_active
    )
  );

drop policy if exists "visitors can submit questions for review" on public.questions;
create policy "visitors can submit questions for review"
  on public.questions for insert to anon, authenticated
  with check (
    status = 'pending'
    and reply is null
    and char_length(btrim(question)) between 3 and 1000
  );

drop policy if exists "assigned staff can answer questions" on public.questions;
create policy "assigned staff can answer questions"
  on public.questions for update to authenticated
  using (
    exists (
      select 1 from public.staff_profiles as staff
      where staff.user_id = (select auth.uid())
        and staff.keeper_id = questions.preferred_keeper_id
        and staff.is_active
    )
  )
  with check (
    exists (
      select 1 from public.staff_profiles as staff
      where staff.user_id = (select auth.uid())
        and staff.keeper_id = questions.preferred_keeper_id
        and staff.is_active
    )
    and (
      (status in ('pending', 'rejected') and reply is null)
      or (
        status = 'answered'
        and reply is not null
        and char_length(btrim(reply)) between 2 and 2000
      )
    )
  );

revoke all on public.keepers, public.staff_profiles, public.questions from anon, authenticated;
grant select (id, display_name, specialty) on public.keepers to anon, authenticated;
grant select (user_id, keeper_id, is_active) on public.staff_profiles to authenticated;
grant select (id, animal_name, question, preferred_keeper_id, reply, status, created_at)
  on public.questions to anon, authenticated;
grant insert (animal_name, question, preferred_keeper_id)
  on public.questions to anon, authenticated;
grant update (reply, status) on public.questions to authenticated;
