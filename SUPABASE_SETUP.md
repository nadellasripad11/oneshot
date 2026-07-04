# Supabase Setup

only do this if you want to save task history. app works without it.

## step 1: make a supabase project

go to **[supabase.com](https://supabase.com)**  
sign up  
make a new project

grab:
- project url
- anon key
(settings → api)

## step 2: create the table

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

## step 3: .env.local

```
NEXT_PUBLIC_SUPABASE_URL=your_url_here
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_key_here
GEMINI_API_KEY=your_gemini_key
```

## step 4: install the sdk

```bash
npm install @supabase/supabase-js
```

## step 5: deploy

```bash
vercel env add NEXT_PUBLIC_SUPABASE_URL production
vercel env add NEXT_PUBLIC_SUPABASE_ANON_KEY production
vercel env add GEMINI_API_KEY production
```

## what happens after

- tasks get saved
- home page shows your history
- results are persistent
- rate limiting kicks in (5/min per ip)

done.
