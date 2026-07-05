# OneShot

> describe what you need. get professional results. no tweaking. no pain.

## the problem

you're in prompt engineering hell. write a prompt → it's close but not right → tweak it → regenerate → still not quite → burn credits → waste hours. just to get one decent output.

it's exhausting. it's expensive. it's broken.

## the solution

oneshot takes your goal and returns professional results. no prompts. no retries. no regeneration loops. just describe what you want and move on with your life.

**write:** "create a business plan for my saas startup"  
**get:** professional 3-year business plan, market analysis, financial projections, all in 30 seconds.

that's it.

## try it now

**[oneshot-chi-nine.vercel.app](https://oneshot-chi-nine.vercel.app)**

takes 2 minutes. seriously.

1. describe what you need (be natural)
2. pick a category or use a template (optional)
3. hit execute
4. get results in 30 seconds
5. copy / download / save

## what you can build

**business:** business plans, go-to-market strategies, competitor analysis, investor pitches, financial projections

**writing:** marketing copy, sales emails, product descriptions, professional bios, company mission statements

**code:** react components, python scripts, sql queries, api documentation, refactored code

**design:** landing page layouts, color palettes, design systems, mockup descriptions

**research:** market analysis, trend reports, competitive landscapes, case studies

**marketing:** strategies, content calendars, campaign ideas, email sequences

**education:** study guides, lesson plans, practice questions with answers

literally anything you can describe, oneshot handles.

## features that actually matter

**templates** — 8 pre-built workflows. one click. done. (business plan, landing page, sales emails, marketing strategy, research report, study guide, product requirements, investor pitch)

**clarification questions** — hit execute → get 3-4 smart questions → answer them → results are way better. instant, template-based, no api lag.

**refinement buttons** — got a result? want it shorter? click ↓ Shorter. want it formal? click Formal. no regenerating from scratch.

**trust signals** — every result shows: confidence level (high/medium/low), which models were used, the actual questions that shaped it. no black boxes.

**keyboard shortcut** — press Cmd+K (Mac) or Ctrl+K (Windows) to jump to task creation from anywhere. power users appreciate this.

**saves your work** — everything gets saved. browse your history, download old results, never lose anything.

**settings that stick** — customize behavior (creativity level, quality, output format, style). preferences stay around.

**clean errors** — hit rate limits? you get a clear message saying "try again in 30 seconds." no mystery.

## the tech (minimal stack)

- **next.js 15** (app router, typescript, clean code)
- **gemini 2.5 flash** (the ai that does the work)
- **tailwind css** (styling)
- **supabase** (optional database—app works without it)
- **vercel** (hosting, auto-deploys on git push)

no bloat. no unnecessary libraries. code is readable because i can't stand messy codebases.

## real talk

**will results be good?** yeah. gemini is solid. i prompt it right. you get professional-quality work.

**how fast?** simple stuff (emails, outlines) is 30 seconds. bigger stuff (research, plans) takes a few minutes. still beats spending an hour on prompts.

**can i use this commercially?** absolutely. whatever you create is yours. sell it. modify it. do whatever.

**what about my privacy?** tasks go to gemini. they're not stored permanently or used for training. you're not the product.

**what if results aren't great?** rephrase it. add more details. ai gets better when you're specific.

## setup for development

```bash
git clone https://github.com/nadellasripad11/oneshot
cd oneshot
npm install
npm run dev
```

open localhost:3000. it works immediately.

**build:** `npm run build`  
**deploy:** `vercel deploy --prod`

**optional:** set up supabase for persistence. see [DATABASE_SETUP.md](DATABASE_SETUP.md).

## who built this

me, [sripad nadella](https://sripadnadella.com). i'm a cs student who got tired of prompt engineering and built a tool that actually solves it.

used claude for brainstorming the product idea and some debugging help. i built all the components, set up the design system, wired everything together, deployed it, wrote the readme. claude helped me think through architecture decisions and catch some bugs, but the actual execution and shipping was all me. pretty happy with how it turned out honestly.

## license

MIT. use it however you want.

---

**[go try it](https://oneshot-chi-nine.vercel.app)** — takes 30 seconds to see if it solves your problem.
