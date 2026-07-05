# Deployment

it's live at **[oneshot-chi-nine.vercel.app](https://oneshot-chi-nine.vercel.app)**

## what's running

- **next.js 15** frontend (typescript, tailwind, clean code)
- **gemini 2.5 flash** ai integration (the engine that does the work)
- **vercel** hosting (auto-deploys when you push to git)
- **supabase** optional database (for task history)

## environment variables

set these in vercel project settings:

```
GEMINI_API_KEY=your_gemini_api_key
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url (optional)
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_key (optional)
```

supabase is optional. the app works without it, but you lose task history and saved results.

## how the request flow works

1. user writes a goal
2. frontend sends to `/api/execute-task`
3. that endpoint calls gemini 2.5 flash
4. gemini returns results
5. frontend displays them
6. user copies/downloads/saves

that's the whole flow.

## local development

```bash
npm run dev
```

opens on localhost:3000. everything works immediately.

```bash
npm run build  # build for production
vercel deploy --prod  # deploy (if you have vercel cli)
```

vercel auto-deploys on git push anyway. you usually don't need to manually deploy.

## what works

- ✅ landing page with clear problem/solution
- ✅ dashboard (all 7 pages functional)
- ✅ gemini integration (real results)
- ✅ clarification questions (template-based, instant)
- ✅ result refinement (shorter, longer, formal, casual, clarify)
- ✅ download/copy/save
- ✅ responsive design (mobile works great)
- ✅ error handling (real error messages)
- ✅ keyboard shortcuts (Cmd+K / Ctrl+K)

## what's not built yet

- user accounts (not needed yet, tasks go to supabase only if you set it up)
- api for other tools (not built yet)
- custom workflows (not built yet)

## troubleshooting

**tasks not saving?** supabase isn't configured. everything else still works, you just lose history on refresh.

**api key errors?** check that your gemini key is valid and has quota.

**builds failing?** check typescript errors. strict mode is on by default.

if something breaks, it's probably an environment variable or missing api key. check those first.

## the honest part

the codebase is solid. no magic. no bloat. gemini is reliable. vercel hosting is rock-solid infrastructure. if you understand the code flow above, you understand the whole app.

it's deployable and maintainable. good foundation for future work.
