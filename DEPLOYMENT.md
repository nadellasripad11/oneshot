# Deployment

it's live at **https://oneshot-chi-nine.vercel.app**

## what's actually running

- next.js 15 frontend (typescript, tailwind, clean code)
- gemini 2.5 flash (the ai that does the work)
- vercel (automatically deploys when you push to git)

## setup

**in vercel environment variables:**
```
GEMINI_API_KEY=your_gemini_key
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_key
```

(supabase is optional. the app works without it, but you lose task history.)

## how it goes

1. user writes a goal
2. frontend sends it to `/api/execute-task`
3. that calls gemini
4. gemini returns results
5. user gets it on screen
6. user downloads/copies/saves

that's the flow.

## to deploy

**local dev:**
```bash
npm run dev
```

**build for prod:**
```bash
npm run build
```

**deploy (if you have vercel cli):**
```bash
vercel deploy --prod
```

vercel auto-deploys on git push anyway, so you usually don't need to do anything.

## what works

- ✅ landing page
- ✅ dashboard (all 7 pages)
- ✅ gemini integration (real results)
- ✅ download/copy
- ✅ templates
- ✅ clarification questions
- ✅ result refinement (shorter, longer, formal, casual, etc)
- ✅ trust signals (confidence levels, transparency)
- ✅ responsive design
- ✅ error handling

## what's missing

- auth (not built yet, not needed yet)
- user accounts (tasks go to supabase only if you set it up)
- api for other tools (not built yet)

## real talk

the app is solid. gemini is reliable. everything else is rock-solid infrastructure. if something breaks, it's probably the api key or environment variables.

if you want to tinker, the code is clean and readable. no magic. no bloat.
