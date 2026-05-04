create extension if not exists "uuid-ossp";

create table public.users (
  id uuid primary key references auth.users(id),
  username text unique not null,
  email text unique not null,
  created_at timestamp with time zone default now()
);

create table public.messages (
  id uuid primary key default uuid_generate_v4(),
  target_username text not null references public.users(username),
  text text,
  flower text,
  song_title text,
  song_file text,
  lyrics text,
  created_at timestamp with time zone default now()
);

alter table public.messages enable row level security;
alter table public.users enable row level security;

create policy "Anyone can insert messages"
  on public.messages for insert
  with check (true);

create policy "Users can read own messages"
  on public.messages for select
  using (
    target_username = (select username from public.users where id = auth.uid())
  );

create policy "Public can read usernames"
  on public.users for select
  using (true);

create policy "Users can insert own profile"
  on public.users for insert
  with check (id = auth.uid());
