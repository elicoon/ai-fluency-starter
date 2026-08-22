// PROTOTYPE STUB — in production this is an LLM call.
//
// buildContextSummary is where you'd summarize the customer's history for the
// agent. Today it returns a FIXED object. It does not read `customer` or
// `cases` — switch customers in the UI and you'll see the summary never
// changes, even for someone with an open, overdue issue.
//
// Your job: make this real.
//   - Derive the summary from the actual data for the active customer.
//   - Make the model boundary explicit: where does the LLM call go, and what
//     is the prompt? What comes back deterministically vs. from the model?
//   - Handle the customer with no history.
//   - Decide what a human should verify before trusting this (provenance,
//     uncertainty, PII).

export type ContextSummary = {
  headline: string;
  highlights: string[];
};

export function buildContextSummary(
  customer: unknown,
  cases: unknown
): ContextSummary {
  // Intentionally hardcoded. Same output for every customer.
  return {
    headline: "Returning customer in good standing.",
    highlights: [
      "No outstanding issues detected.",
      "Account is active.",
      "No follow-ups required.",
    ],
  };
}
