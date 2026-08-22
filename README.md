# Contact Center Prototype

A prototype of a contact center platform. An agent is mid-conversation with a
customer; the right-hand sidebar shows that customer's record and an
AI-generated context summary meant to help the agent get up to speed fast.

## Run it

```bash
npm install
npm run dev
```

Then open the forwarded port 3000. You'll land directly inside an open
conversation.

## What the views do

- **Chat thread (left):** the live conversation with the current customer.
- **Customer sidebar (right):** the raw customer record — name, account, plan,
  and case history — plus a **Context summary (AI-generated)** card at the top.
- **Switch customer (top bar):** flip between customers to see how the app
  behaves across different histories.

## This is a working prototype with intentional gaps.

Your job is to identify what's missing and build it.

**There is no live model in this prototype. Where you'd call one, make that
boundary explicit.** The context summary is produced by
`lib/summarize.ts`, which today returns a fixed placeholder. Start there.
