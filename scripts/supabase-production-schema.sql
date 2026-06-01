create table if not exists public.drift_bottles (
  id text primary key,
  content text not null,
  status text not null default 'active',
  created_by text not null,
  sea_owner_id text not null,
  author_alias text,
  created_at timestamptz not null default now()
);

create index if not exists drift_bottles_status_created_at_idx
  on public.drift_bottles (status, created_at desc);

create table if not exists public.player_notes (
  user_id text not null,
  bottle_id text not null,
  content text not null,
  caught_at timestamptz not null default now(),
  created_by text,
  sea_owner_id text,
  author_alias text,
  primary key (user_id, bottle_id)
);

create index if not exists player_notes_user_caught_at_idx
  on public.player_notes (user_id, caught_at desc);

create table if not exists public.cloud_sessions (
  key text primary key,
  player_id text not null,
  device_id text not null,
  board_model text,
  target_board_model text,
  last_player_state jsonb,
  last_device_shadow jsonb,
  pending_catch_events jsonb not null default '[]'::jsonb,
  last_event_id integer not null default 0,
  last_device_online_at timestamptz,
  last_sync_at timestamptz,
  last_mobile_bind_at timestamptz,
  last_updated_at timestamptz not null default now()
);

create index if not exists cloud_sessions_player_device_idx
  on public.cloud_sessions (player_id, device_id);

create table if not exists public.cloud_event_log (
  id bigint generated always as identity primary key,
  session_key text not null references public.cloud_sessions(key) on delete cascade,
  event_id integer not null,
  payload jsonb not null,
  received_at timestamptz not null default now(),
  unique (session_key, event_id)
);

create index if not exists cloud_event_log_session_event_idx
  on public.cloud_event_log (session_key, event_id desc);
