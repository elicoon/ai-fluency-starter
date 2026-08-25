type Message = { role: string; text: string };

export default function ChatThread({
  messages,
  typing = false,
}: {
  messages: Message[];
  typing?: boolean;
}) {
  if ((!messages || messages.length === 0) && !typing) {
    return (
      <div className="flex h-full items-center justify-center text-sm italic text-slate-400">
        No open conversation for this customer.
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      {messages.map((m, i) => {
        const isAgent = m.role === "agent";
        return (
          <div
            key={i}
            className={"flex " + (isAgent ? "justify-end" : "justify-start")}
          >
            <div
              className={
                "max-w-[75%] rounded-2xl px-4 py-2.5 text-sm shadow-sm " +
                (isAgent
                  ? "bg-brand text-white"
                  : "border border-slate-200 bg-white text-slate-800")
              }
            >
              <div
                className={
                  "mb-1 text-[11px] " +
                  (isAgent ? "text-white/70" : "text-slate-400")
                }
              >
                {isAgent ? "You" : "Customer"}
              </div>
              <div className="whitespace-pre-wrap leading-relaxed">{m.text}</div>
            </div>
          </div>
        );
      })}
      {typing && (
        <div className="flex justify-start">
          <div className="max-w-[75%] rounded-2xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-500 shadow-sm">
            <div className="mb-1 text-[11px] text-slate-400">Customer</div>
            <div className="flex items-center gap-1">
              <span className="italic">typing</span>
              <span className="inline-flex gap-0.5">
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-slate-400 [animation-delay:-0.3s]" />
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-slate-400 [animation-delay:-0.15s]" />
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-slate-400" />
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
