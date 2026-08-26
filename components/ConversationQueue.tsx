"use client";

type QueueItem = {
  id: string;
  name: string;
  subject: string;
  channel: string;
  status: string;
  waitedMin: number;
};

function ChannelIcon({ channel }: { channel: string }) {
  if (channel === "voice") {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden>
        <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.4 0 .8-.3 1l-2.2 2.2z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden>
      <path d="M4 4h16c1.1 0 2 .9 2 2v9c0 1.1-.9 2-2 2H8l-4 4V6c0-1.1.9-2 2-2z" />
    </svg>
  );
}

export default function ConversationQueue({
  items,
  activeId,
  onSelect,
}: {
  items: QueueItem[];
  activeId: string;
  onSelect: (id: string) => void;
}) {
  return (
    <nav
      data-tour="queue"
      className="flex w-72 shrink-0 flex-col border-r border-slate-200 bg-white"
    >
      <div className="flex items-center justify-between px-4 pb-2 pt-4">
        <h2 className="text-xs font-semibold uppercase tracking-wide text-slate-500">
          Active queue
        </h2>
        <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600">
          {items.length}
        </span>
      </div>
      <div className="pane-scroll flex-1 overflow-auto px-2 pb-3">
        {items.map((it) => {
          const active = it.id === activeId;
          return (
            <button
              key={it.id}
              onClick={() => onSelect(it.id)}
              className={
                "mb-1 w-full rounded-lg border px-3 py-2.5 text-left transition-colors " +
                (active
                  ? "border-brand bg-brand-50"
                  : "border-transparent hover:bg-slate-50")
              }
            >
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-sm font-medium text-slate-900">
                  <span className={active ? "text-brand" : "text-slate-400"}>
                    <ChannelIcon channel={it.channel} />
                  </span>
                  {it.name}
                </span>
                {it.status === "active" ? (
                  <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-semibold uppercase text-emerald-700">
                    Active
                  </span>
                ) : (
                  <span className="text-[11px] text-slate-400">{it.waitedMin}m</span>
                )}
              </div>
              <div className="mt-0.5 truncate pl-6 text-xs text-slate-500">
                {it.subject}
              </div>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
