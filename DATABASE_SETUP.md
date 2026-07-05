# Database Setup

you only need this if you want to save task history. the app works perfectly without it.

## do you actually need it?

**yes if:**
- you want users to see their task history
- you want to track usage stats
- you don't want users to lose results on refresh

**no if:**
- you just want it working right now
- users are ok with one-time use
- you want zero setup friction

pick one. no judgment either way.

## setup (if you want persistence)

### step 1: create supabase account

go to **[supabase.com](https://supabase.com)**
sign up (it's free)
create a new project

note down:
- **project url**
- **anon key**

(both in settings → api)

### step 2: create the table

in supabase sql editor, run this:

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

### step 3: update .env.local

```
GEMINI_API_KEY=your_gemini_key
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
```

### step 4: deploy to vercel

```bash
vercel env add NEXT_PUBLIC_SUPABASE_URL production
vercel env add NEXT_PUBLIC_SUPABASE_ANON_KEY production
vercel env add GEMINI_API_KEY production
vercel deploy --prod
```

## what this gives you

✅ tasks auto-save to database
✅ home page shows recent tasks
✅ rate limiting (5 requests/min per ip, prevents abuse)
✅ results persist on refresh
✅ saved results page works
✅ everything else still works without it

## test it

1. submit a task → appears on home page
2. refresh the page → task is still there
3. submit 6 tasks in a row → "try again in x seconds" error

if that works, you're good.

## the real talk

setting this up takes 10 minutes. it's worth it if you want a real product. if you're just testing, skip it.

database is optional. app degrades gracefully. everything still works, just no history.
