"use client";

import { buildContextSummary } from "@/lib/summarize";

type CaseNote = { date: string; author: string; text: string };
type Case = {
  id: string;
  customerId: string;
  status: string;
  type: string;
  subject: string;
  openedOn: string;
  resolvedOn: string | null;
  notes: CaseNote[];
};
type Customer = {
  id: string;
  name: string;
  accountNumber: string;
  plan: string;
  memberSince: string;
};

export default function CustomerSidebar({
  customer,
  cases,
}: {
  customer: Customer;
  cases: Case[];
}) {
  const summary = buildContextSummary(customer, cases);

  return (
    <aside
      style={{
        width: 360,
        borderLeft: "1px solid #ddd",
        padding: 16,
        overflow: "auto",
        background: "#fafbfc",
      }}
    >
      {/* AI-generated context summary (currently a stub) */}
      <section
        style={{
          border: "1px solid #cdd9e5",
          background: "#f0f6ff",
          borderRadius: 8,
          padding: 12,
          marginBottom: 20,
        }}
      >
        <div style={{ fontSize: 11, textTransform: "uppercase", color: "#0b5cad", marginBottom: 6 }}>
          Context summary (AI-generated)
        </div>
        <div style={{ fontWeight: 600, marginBottom: 8 }}>{summary.headline}</div>
        <ul style={{ margin: 0, paddingLeft: 18 }}>
          {summary.highlights.map((h, i) => (
            <li key={i}>{h}</li>
          ))}
        </ul>
      </section>

      {/* Raw customer record */}
      <section>
        <div style={{ fontWeight: 700, fontSize: 18 }}>{customer.name}</div>
        <div style={{ color: "#555", fontSize: 13 }}>Account {customer.accountNumber}</div>
        <div style={{ color: "#555", fontSize: 13 }}>Plan: {customer.plan}</div>
        <div style={{ color: "#555", fontSize: 13 }}>Member since {customer.memberSince}</div>

        <h4 style={{ marginTop: 20, marginBottom: 8 }}>Cases</h4>
        {cases.length === 0 ? (
          <div style={{ color: "#666", fontStyle: "italic" }}>No cases on file.</div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {cases.map((c) => (
              <div
                key={c.id}
                style={{
                  border: "1px solid #e2e2e2",
                  borderRadius: 6,
                  padding: 10,
                  background: "#fff",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span style={{ fontWeight: 600 }}>#{c.id}</span>
                  <span
                    style={{
                      fontSize: 11,
                      textTransform: "uppercase",
                      color: c.status === "open" ? "#a12" : "#367",
                    }}
                  >
                    {c.status}
                  </span>
                </div>
                <div style={{ fontSize: 13 }}>{c.type} — {c.subject}</div>
                <div style={{ fontSize: 12, color: "#777" }}>
                  Opened {c.openedOn}
                  {c.resolvedOn ? ` · Resolved ${c.resolvedOn}` : ""}
                </div>
                {c.notes.map((n, i) => (
                  <div key={i} style={{ fontSize: 12, color: "#555", marginTop: 4 }}>
                    <span style={{ color: "#999" }}>{n.date} · {n.author}:</span> {n.text}
                  </div>
                ))}
              </div>
            ))}
          </div>
        )}
      </section>
    </aside>
  );
}
