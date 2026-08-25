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
