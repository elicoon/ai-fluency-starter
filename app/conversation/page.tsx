"use client";

import { useState } from "react";
import customersData from "@/data/customers.json";
import casesData from "@/data/cases.json";
import ChatThread from "@/components/ChatThread";
import CustomerSidebar from "@/components/CustomerSidebar";

export default function ConversationPage() {
  const customers = customersData;
  const [activeId, setActiveId] = useState(customers[0].id);

  const customer = customers.find((c) => c.id === activeId) ?? customers[0];
  const cases = casesData.filter((c) => c.customerId === activeId);

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100vh" }}>
      <header
        style={{
          borderBottom: "1px solid #ddd",
          padding: "10px 16px",
          display: "flex",
          alignItems: "center",
          gap: 12,
          background: "#fff",
        }}
      >
        <strong style={{ fontSize: 15 }}>Contact Center Prototype</strong>
        <span style={{ fontSize: 12, color: "#999" }}>
          switch customer:
        </span>
        <div style={{ display: "flex", gap: 6 }}>
          {customers.map((c) => (
            <button
              key={c.id}
              onClick={() => setActiveId(c.id)}
              style={{
                padding: "4px 10px",
                borderRadius: 6,
                border: "1px solid #bbb",
                cursor: "pointer",
                background: c.id === activeId ? "#0b5cad" : "#fff",
                color: c.id === activeId ? "#fff" : "#333",
                fontSize: 13,
              }}
            >
              {c.name}
            </button>
          ))}
        </div>
      </header>

      <main style={{ display: "flex", flex: 1, minHeight: 0 }}>
        <section style={{ flex: 1, overflow: "auto", padding: 16 }}>
          <ChatThread messages={customer.messages} />
        </section>
        <CustomerSidebar customer={customer} cases={cases} />
      </main>
    </div>
  );
}
