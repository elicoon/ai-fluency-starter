# Contact Center Workspace

A working prototype of the agent desktop that **Contoso Insurance** customer
support reps (CSRs) use to handle live contacts. A rep sits in this console all
day: a queue of waiting customers on the left, the active conversation in the
middle, and the customer's account and case history on the right.

## Run it

```bash
npm install
npm run dev
```

Open the forwarded port **3000**. You'll land inside the active queue.

## What's here

- **Active queue (left):** the customers waiting or in progress. Click to switch.
- **Conversation (center):** the live thread with the selected customer, plus a
  composer to reply. Sending a reply appends it to the transcript.
- **Customer context (right):** account details and prior case history for the
  selected customer.

There is **no live model wired into this app.** It's a clean baseline console.

## `evidence/` — voice-of-customer research

Alongside the app is a body of research from the last 90 days of this contact
center:

- **`evidence/verbatims.csv`** — free-text comments customers left on
  post-contact CSAT surveys, with the metadata for each interaction (channel,
  type, CSAT score, whether it was transferred, handle time).
- **`evidence/telemetry.json`** — operational metrics for the same period
  (first-contact resolution, repeat-contact rate, handle time, transfers,
  escalations, and the self-service/bot funnel), overall and by interaction type.

## The exercise

You have a working console and real research about where customers are
struggling. **Review the research, decide what's most worth building for these
agents, and build it into the console.**

There's no single right answer keyed into the code — the point is your
reasoning: what the evidence tells you, what you'd build first and why, and how
you'd make an AI-assisted feature trustworthy in an agent's hands. Where you'd
call a model, make that boundary explicit (what goes to the model, what comes
back, and what a human should verify before trusting it).
