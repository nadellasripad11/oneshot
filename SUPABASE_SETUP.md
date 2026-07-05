# Supabase Setup

only need this if you want to save task history. 10 minutes of setup. optional.

## step 1: create account

go to **[supabase.com](https://supabase.com)**
sign up
create project

grab your:
- project url
- anon key

(both in settings → api keys)

## step 2: make the database table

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

## step 3: add to .env.local

```
GEMINI_API_KEY=your_gemini_key
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
```

## step 4: deploy

```bash
vercel env add NEXT_PUBLIC_SUPABASE_URL production
vercel env add NEXT_PUBLIC_SUPABASE_ANON_KEY production
vercel env add GEMINI_API_KEY production
vercel deploy --prod
```

## what works after

✅ tasks auto-save
✅ home page shows recent tasks
✅ rate limiting works (5/min per ip)
✅ results persist
✅ saved results page works

## test it

1. submit task → appears on home page
2. refresh → task still there
3. submit 6 tasks fast → error message shows

done. 🚀
