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

1. **Review the research** in `customer-signal/` and find where the experience breaks
   down worst.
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

**Customer signal (`customer-signal/`)** — the last 90 days of this contact center:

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

Open the forwarded port **3000** — you'll land inside the active queue. **This local
preview is where your changes show up.** The [live demo](https://starter-mu-one.vercel.app)
linked above is a fixed hosted copy for a quick look before setup — it does **not** reflect
edits you make here.

## Project structure

```
.
├── app/                      # The Next.js console the reps use
│   ├── page.tsx              # Entry — redirects into the workspace
│   ├── layout.tsx            # Root layout + global styles
│   ├── globals.css           # Tailwind and design tokens
│   └── conversation/
│       └── page.tsx          # The workspace screen — wires the three surfaces together
├── components/               # UI building blocks
│   ├── Topbar.tsx            # Header bar
│   ├── ConversationQueue.tsx # Left surface — the queue of waiting customers
│   ├── ChatThread.tsx        # Center surface — the live conversation
│   ├── Composer.tsx          # Center surface — the reply box
│   ├── CustomerContext.tsx   # Right surface — account details + case history
│   └── GuidedTour.tsx        # First-run in-app walkthrough overlay
├── app-data/                 # Seed data the console renders
│   ├── customers.json        # Customer accounts and the queue
│   ├── cases.json            # Prior case history per customer
│   └── policy.json           # Policy and coverage details
├── customer-signal/          # 90 days of research — your inputs for the exercise
│   ├── verbatims.csv         # Free-text CSAT comments + per-interaction metadata
│   └── telemetry.json        # Operational metrics + the self-service funnel
├── CONTEXT.md                # Optional deeper read: how the app is wired, and what's
│                             #   cheap vs. expensive to extend
└── README.md                 # You're reading it
```
