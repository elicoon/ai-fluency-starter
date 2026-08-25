# Contact Center Workspace

A working prototype of the agent desktop that **Contoso Insurance** customer-support
reps (CSRs) use to handle live contacts. A rep sits in this console all day: a queue
of waiting customers on the left, the active conversation in the middle, and the
customer's account and case history on the right.

> **▶ [Try the live demo](https://starter-mu-one.vercel.app)** — click through the
> console in your browser now, no setup required, while your Codespace finishes building.

Alongside the app is 90 days of research on where customers are struggling. **Your
job: read the research, decide what's most worth building for these reps, and build
it into the console.**

## The exercise

1. **Review the research** in `evidence/` and find where the experience breaks down
   worst.
2. **Decide what to build** — the one improvement to this console that would help
   these reps most.
3. **Build it** into the app, using whatever AI tools you like (Copilot, Claude,
   ChatGPT).

There's no answer keyed into the code. The point is your reasoning: what the evidence
tells you, what you'd build first and why, and how you'd make an AI-assisted feature
trustworthy in a rep's hands. Wherever you'd call a model, make the boundary explicit
— what goes to the model, what comes back, and what a human should verify before
trusting it.

## What's here

**The console (`app/`)** — three surfaces, left to right:

- **Active queue** — the customers waiting or in progress. Click to switch.
- **Conversation** — the live thread with the selected customer and a box to reply.
  Replies are **canned per customer** and land after a short "typing" delay; no model
  generates them. There is no live model anywhere in this app — it's a clean baseline.
- **Customer context** — account details and prior case history for the selected
  customer.

**The research (`evidence/`)** — the last 90 days of this contact center:

- **`verbatims.csv`** — free-text comments customers left on post-contact CSAT
  surveys, with per-interaction metadata (channel, type, CSAT score, whether it was
  transferred, handle time).
- **`telemetry.json`** — operational metrics for the same period (first-contact
  resolution, repeat-contact rate, handle time, transfers, escalations, and the
  self-service/bot funnel), overall and by interaction type.

## Run it

```bash
npm install
npm run dev
```

Open the forwarded port **3000** — you'll land inside the active queue.

**Start with [`CONTEXT.md`](./CONTEXT.md)** — a short orientation to how the app is
wired and what's cheap vs. expensive to extend. If you're using an AI assistant, point
it there first.
