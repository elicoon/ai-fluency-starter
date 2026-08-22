"use client";

type Message = { role: string; text: string; time?: string };

export default function ChatThread({ messages }: { messages: Message[] }) {
  if (!messages || messages.length === 0) {
    return (
      <div style={{ color: "#666", fontStyle: "italic" }}>
        No open conversation for this customer.
      </div>
    );
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      {messages.map((m, i) => {
        const isAgent = m.role === "agent";
        return (
          <div
            key={i}
            style={{
              alignSelf: isAgent ? "flex-end" : "flex-start",
              maxWidth: "75%",
              background: isAgent ? "#0b5cad" : "#eef1f4",
              color: isAgent ? "#fff" : "#111",
              padding: "10px 14px",
              borderRadius: 12,
            }}
          >
            <div style={{ fontSize: 11, opacity: 0.7, marginBottom: 4 }}>
              {isAgent ? "Agent" : "Customer"}
            </div>
            <div>{m.text}</div>
          </div>
        );
      })}
    </div>
  );
}
