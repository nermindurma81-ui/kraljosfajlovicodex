-- OpenClaw OS schema
create extension if not exists pgcrypto;

create table if not exists system_settings (
  id uuid default gen_random_uuid() primary key,
  user_id uuid,
  key text unique,
  value text
);

create table if not exists ai_tokens (
  id uuid default gen_random_uuid() primary key,
  provider text not null,
  token text unique not null,
  is_active boolean default true,
  limited_at timestamptz,
  last_used timestamptz default now()
);

create table if not exists installed_skills (
  id uuid default gen_random_uuid() primary key,
  user_id uuid,
  name text,
  slug text,
  instructions text,
  unique(user_id, slug)
);

create table if not exists conversations (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id),
  title text,
  created_at timestamptz default now()
);

create table if not exists chat_messages (
  id uuid default gen_random_uuid() primary key,
  conversation_id uuid references conversations(id) on delete cascade,
  role text,
  content text,
  created_at timestamptz default now()
);

create table if not exists usage_control (
  user_id uuid references auth.users(id) primary key,
  count int default 0,
  last_at timestamptz default now()
);

insert into system_settings (key, value)
values ('admin_email', 'nermindurma81@gmail.com'), ('maintenance_mode', 'false')
on conflict (key) do nothing;
