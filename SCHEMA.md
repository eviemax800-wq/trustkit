# TrustKit Database Schema

## Tables

### testimonials
```sql
create table testimonials (
  id uuid default gen_random_uuid() primary key,
  workspace_id uuid references workspaces(id) on delete cascade,
  name text not null,
  email text,
  company text,
  role text,
  avatar_url text,
  rating integer check (rating >= 1 and rating <= 5),
  content text not null,
  is_featured boolean default false,
  is_approved boolean default false,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable RLS
alter table testimonials enable row level security;

-- Policies
create policy "Testimonials are viewable by workspace owner"
  on testimonials for select
  using (auth.uid() in (
    select user_id from workspaces where id = workspace_id
  ));

create policy "Anyone can insert testimonials"
  on testimonials for insert
  with check (true);
```

### workspaces
```sql
create table workspaces (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete cascade,
  name text not null,
  slug text unique not null,
  logo_url text,
  primary_color text default '#6366f1',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable RLS
alter table workspaces enable row level security;

-- Policies
create policy "Workspaces are viewable by owner"
  on workspaces for select
  using (auth.uid() = user_id);

create policy "Users can insert their own workspaces"
  on workspaces for insert
  with check (auth.uid() = user_id);

create policy "Users can update their own workspaces"
  on workspaces for update
  using (auth.uid() = user_id);
```

### widgets
```sql
create table widgets (
  id uuid default gen_random_uuid() primary key,
  workspace_id uuid references workspaces(id) on delete cascade,
  name text not null,
  type text not null check (type in ('wall', 'carousel', 'badge')),
  settings jsonb default '{}'::jsonb,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable RLS
alter table widgets enable row level security;

-- Policies
create policy "Widgets are viewable by workspace owner"
  on widgets for select
  using (auth.uid() in (
    select user_id from workspaces where id = workspace_id
  ));

create policy "Users can insert widgets for their workspaces"
  on widgets for insert
  with check (auth.uid() in (
    select user_id from workspaces where id = workspace_id
  ));
```

## Setup Instructions

1. Create a new Supabase project
2. Go to SQL Editor
3. Run the SQL commands above in order
4. Enable Email Auth in Authentication settings
5. Copy your project URL and anon key to `.env.local`
