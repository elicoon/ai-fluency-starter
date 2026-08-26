"use client";

import { useMemo, useState } from "react";
import customersData from "@/data/customers.json";
import casesData from "@/data/cases.json";
import Topbar from "@/components/Topbar";
import ConversationQueue from "@/components/ConversationQueue";
import ChatThread from "@/components/ChatThread";
import Composer from "@/components/Composer";
import CustomerContext from "@/components/CustomerContext";
import GuidedTour from "@/components/GuidedTour";

type Message = { role: string; text: string };

export default function ConversationPage() {
  const customers = customersData;
  const [activeId, setActiveId] = useState(customers[0].id);

  // Local, in-memory thread state so replies you send appear in the transcript.
  // No model is wired in — sending appends your reply, then the customer's next
  // scripted line lands after a short "typing" delay (canned per contact; not a model).
  const [threads, setThreads] = useState<Record<string, Message[]>>(() =>
    Object.fromEntries(customers.map((c) => [c.id, c.messages]))
  );
  const [scriptCursor, setScriptCursor] = useState<Record<string, number>>({});
  const [typingId, setTypingId] = useState<string | null>(null);

  const customer =
    customers.find((c) => c.id === activeId) ?? customers[0];
  const cases = useMemo(
    () => casesData.filter((c) => c.customerId === activeId),
    [activeId]
  );
  const messages = threads[activeId] ?? [];

  function handleSend(text: string) {
    const id = activeId;
    setThreads((prev) => ({
      ...prev,
      [id]: [...(prev[id] ?? []), { role: "agent", text }],
    }));

    const script: string[] =
      customers.find((c) => c.id === id)?.customerScript ?? [];
    const cursor = scriptCursor[id] ?? 0;
    if (cursor >= script.length) return;

    setTypingId(id);
    setTimeout(() => {
      setThreads((prev) => ({
        ...prev,
        [id]: [...(prev[id] ?? []), { role: "customer", text: script[cursor] }],
      }));
      setScriptCursor((prev) => ({ ...prev, [id]: cursor + 1 }));
      setTypingId((curr) => (curr === id ? null : curr));
    }, 1400);
  }

  return (
    <div className="flex h-screen flex-col">
      <Topbar agentName="Jordan Blake" />

      <div className="flex min-h-0 flex-1">
        <ConversationQueue
          items={customers}
          activeId={activeId}
          onSelect={setActiveId}
        />

        <main
          data-tour="thread"
          className="flex min-w-0 flex-1 flex-col bg-slate-100"
        >
          <div className="flex items-center justify-between border-b border-slate-200 bg-white px-5 py-3">
            <div>
              <div className="text-sm font-semibold text-slate-900">
                {customer.name}
              </div>
              <div className="text-xs text-slate-500">{customer.subject}</div>
            </div>
            <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-medium capitalize text-slate-600">
              {customer.channel}
            </span>
          </div>

          <div className="pane-scroll flex-1 overflow-auto px-5 py-5">
            <ChatThread messages={messages} typing={typingId === activeId} />
          </div>

          <Composer onSend={handleSend} />
        </main>

        <CustomerContext customer={customer} cases={cases} />
      </div>

      <GuidedTour />
    </div>
  );
}
