# Architecture & affordances

A short orientation to this repo — for you or an AI assistant working in it. If
you're using an assistant, point it at this file first: *"read CONTEXT.md and
tell me what this app does and what's cheap to extend."*

## What this is

A Next.js (App Router) + React + Tailwind app with **one working screen** — the
CSR conversation workspace at `/conversation` — backed by a few local JSON
fixtures. There is no backend, no database, and no network calls. Everything you
see renders from files in `app-data/`.

## The screen, left to right

- **Active queue** (`components/ConversationQueue`) — the customers waiting or in
  progress. Selecting one sets the active customer.
- **Conversation** (`components/ChatThread` + `components/Composer`) — the live
  thread for the selected customer plus a reply box. Sending appends your
  message; the customer's next line lands after a short "typing" delay. Those
  replies are **canned per customer** — no model is generating them.
- **Customer context** (`components/CustomerContext`) — account details and the
  selected customer's case history.

`app/conversation/page.tsx` wires these together and holds the in-memory thread
state. It imports the data files directly at the top.

## The data (`app-data/`)

- **`customers.json`** — one object per customer: `id`, `name`, `accountNumber`,
  `plan`, `memberSince`, `channel`, `status`, `waitedMin`, `subject`,
  `messages[]` (the opening transcript), `selfService` (their most recent
  bot/IVR attempt, with per-step `intent` / `detail` / `confidence`), and
  `customerScript[]` (the canned follow-up lines the composer plays back).
- **`cases.json`** — prior and open cases, joined to a customer by `customerId`:
  `type`, `subject`, `status`, `openedOn` / `resolvedOn`, and dated `notes[]`
  left by past agents.
- **`policy.json`** — a small agent knowledge base: policy articles with `id`,
  `title`, `section`, `appliesTo` (which plan tiers it covers), and `body`. Its
  `note` field states what agents are expected to answer from vs. escalate.

All three are plain JSON you can import and reshape directly.

## The model boundary

There is **no live model** in this prototype. Anywhere you'd call one, isolate it
behind a single function with explicit inputs and outputs, and be clear about
what a human should verify before trusting the result. Making that boundary
visible is a design decision we care about — not a gap to hide behind a
hardcoded string.

## What's cheap vs. expensive to extend here

- **In reach** (renders or derives from the local JSON): new panels or cards;
  deriving something from a customer's `messages` / `cases` / `selfService` /
  `policy`; summarizing or reshaping data that's already in `app-data/`; UI state on
  the surfaces above.
- **Out of reach** (upstream of this console): anything that depends on call
  routing, IVR / telephony, real-time queue assignment, live model inference, or
  writing back to a system of record. Those live outside this app — you can
  *describe* them, but you can't build them in this window.

Keep changes **additive** — you're extending a working console, not repairing it.
