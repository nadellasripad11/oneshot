# Database Setup

you only need this if you want to save task history. the app works without it.

## what this does

- saves tasks to a database (so you can see your history later)
- prevents spam (5 requests per minute per ip)
- lets users download their old results

## do you need it?

**yes if:**
- you want users to see their task history
- you want to track usage
- you're not ok with losing results on refresh

**no if:**
- you just want it to work right now
- users are fine with one-time use

## setup (if you want it)

### 1. create supabase account

go to **[supabase.com](https://supabase.com)**  
sign up (it's free)  
create a new project

note down:
- project url
- anon key
(both in settings → api)

### 2. make the table

in supabase, go to sql editor and run:

```sql
CREATE TABLE tasks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  goal TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'general',
  result TEXT NOT NULL,
  ip_address TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX tasks_created_at_idx ON tasks(created_at DESC);
```

### 3. update .env.local

```
GEMINI_API_KEY=your_gemini_key
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
```

### 4. deploy to vercel

```bash
vercel env add NEXT_PUBLIC_SUPABASE_URL production
vercel env add NEXT_PUBLIC_SUPABASE_ANON_KEY production
vercel env add GEMINI_API_KEY production
vercel deploy --prod
```

## what works now

- ✅ tasks auto-save
- ✅ home page shows recent tasks
- ✅ rate limiting (5/min per ip)
- ✅ results persist on refresh
- ✅ no credit system (everything free)

## test it

1. submit a task → appears on home page
2. submit 6 in a row → "try again in x seconds" error
3. refresh page → task is still there

if that works, you're good.
