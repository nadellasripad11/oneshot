# OneShot

describe what you need. get professional results. no tweaking. no pain.

<!-- replace this with an actual screenshot or gif of the app -->
![oneshot screenshot](https://oneshot-chi-nine.vercel.app/og-image.png)

## **[try it live →](https://oneshot-chi-nine.vercel.app)**

## why i built this

i kept falling into the same loop: write a prompt, it's almost right, tweak it, regenerate, burn credits, waste an hour. repeat. i just wanted to describe what i needed and get something usable back. so i built that.

oneshot takes a plain description — "write a business plan for my saas startup" — and returns a full, structured result. business plan with financials, market analysis, projections. 30 seconds. done.

## features

- **8 templates** — business plans, landing pages, sales emails, marketing strategies, research reports, study guides, product specs, investor pitches. one click to start.
- **clarification flow** — before generating, it asks 3-4 smart follow-up questions so the output actually matches what you meant.
- **refine buttons** — shorter, longer, formal, casual. tweak results without starting over.
- **Cmd+K** — jump to task creation from anywhere.
- **saves everything** — full history, download old results, nothing disappears.
- **trust signals** — confidence level, model used, the questions that shaped the result. no black box.

## quick start

```bash
git clone https://github.com/nadellasripad11/oneshot
cd oneshot && npm install
npm run dev
```

open `localhost:3000`. optionally set up [supabase](DATABASE_SETUP.md) for persistence — the app works fine without it.

## how it works

next.js 15 app router frontend, gemini 2.5 flash on the backend doing the actual generation. templates are just structured prompts with smart defaults — no magic, just good prompt engineering so you don't have to do any. supabase stores tasks if you wire it up, otherwise everything lives in-memory. rate limited to 5 req/min/ip so nobody burns through the api.

the whole thing took about 4 hours across 6 sessions. started with just the api + a text box, then kept layering on ux — clarification questions, refinement, the dashboard, templates — until it felt like a real product instead of a wrapper.

## built by

[sripad nadella](https://sripadnadella.com) — cs student, tired of prompt hell. used claude to brainstorm the product idea and debug some tricky parts. all the components, design system, wiring, deployment, and docs are mine.

MIT licensed.
