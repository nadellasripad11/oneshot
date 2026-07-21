# Devlog

## how oneshot went from idea to live product

i was stuck in prompt engineering hell. write a prompt → it's close but not right → tweak it → regenerate → waste credits → waste time. just to get one decent output.

so i built something that takes your goal and gives you results. no tweaking. no pain.

## session 1: get it working (27 mins)

- wired up gemini 2.5 flash api (switched from 1.5, much better)
- figured out next.js client-side navigation routing (not intuitive at first)
- deployed to vercel
- copy button, download button, everything works
- real results from real ai

no placeholders. no fake data. just real.

## session 2: make it real (15 mins)

- added supabase so tasks don't disappear on refresh
- rate limiting (5 per minute per ip, clean error messages)
- 8 templates that actually work (business plan, landing page, marketing strategy, research report, study guide, product requirements, sales emails, investor pitch)
- keyboard shortcut Cmd+K because power users deserve fast access
- full-screen result modal so you can actually read long outputs
- settings persist to localStorage
- all pages pull real data from the database

if database isn't set up, everything still works. graceful degradation.

## session 3-6: ux obsession (3 days)

redesigned the entire dashboard to match a premium aesthetic (black/white/glassmorphism). fixed every text visibility glitch. added clarification questions so results are better. added quick refine buttons (shorter/longer/formal/casual/clarify). added trust signals so you know how confident the result is. rewritten all docs to sound human instead of corporate.

result: product went from "works" to "feels premium."

## session 7: readme rework + polish (1 hr)

got reviewer feedback from stardance — readme looked too AI-generated. fair. went through the stardance guide on writing a great readme and rewrote the whole thing from scratch.

- gutted the old readme. cut it in half. removed the corporate FAQ, the exhaustive feature list, the tech stack bullet points nobody reads.
- rewrote it in first person. why i built it, what it does, how to run it. that's it.
- added a "how it works" section that actually explains the architecture and build process instead of just listing libraries.
- added app screenshot to the top so people see the product before they read anything.
- trimmed features down to 6 clean bullets instead of 8 verbose paragraphs.

lesson learned: a readme that sounds like you wrote it at 2am is better than one that sounds like a marketing team approved it. reviewers can tell the difference.

## the honest part

it's not perfect. it's real.

no credits system. no fake stats. no bloat. just actual functionality. templates that work. database that saves. keyboard shortcuts that speed things up.

production bundle is still minimal. deployment is one command. everything has a reason to exist.

## what matters

users can describe a goal, hit execute, and get professional results without touching prompts. they can save their work. they can use templates to get started faster. they can customize things. power users can hit Cmd+K from anywhere.

it does what it says. no smoke.

## by the numbers

- **~5 hours** total work
- **42 commits** shipped
- **8 templates** ready
- **7 dashboard pages** functional
- **4 major features** (clarification, refinement, trust signals, templates)
- **minimal bundle** (no bloat)
- **ready for users** right now

## ai usage

used claude for brainstorming the product idea and some debugging help. i built all the components, set up the design system, wired everything together, deployed it, wrote the docs. claude helped me think through architecture decisions and catch some bugs, but the actual execution and shipping was all me. pretty happy with how it turned out honestly.

---

**oneshot is shipped.** 🚀
