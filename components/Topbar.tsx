export default function Topbar({ agentName }: { agentName: string }) {
  const initials = agentName
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <header className="flex h-14 items-center justify-between border-b border-slate-200 bg-white px-4">
      <div className="flex items-center gap-3">
        <div className="flex h-8 w-8 items-center justify-center rounded-md bg-brand text-sm font-bold text-white">
          CC
        </div>
        <div className="leading-tight">
          <div className="text-sm font-semibold text-slate-900">
            Contact Center Workspace
          </div>
          <div className="text-[11px] text-slate-500">Contoso Insurance</div>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={() =>
            window.dispatchEvent(new Event("contoso:start-tour"))
          }
          className="hidden items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:border-brand hover:text-brand sm:flex"
        >
          <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
            <circle cx="12" cy="12" r="9" />
            <path d="M12 16v-4" strokeLinecap="round" />
            <path d="M12 8h.01" strokeLinecap="round" />
          </svg>
          Take a tour
        </button>
        <div className="hidden text-right sm:block">
          <div className="text-sm font-medium text-slate-800">{agentName}</div>
          <div className="text-[11px] text-slate-500">Tier 2 Support · Available</div>
        </div>
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-200 text-xs font-semibold text-slate-700">
          {initials}
        </div>
      </div>
    </header>
  );
}
