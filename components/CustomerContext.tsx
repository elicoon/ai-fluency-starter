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

export default function CustomerContext({
  customer,
  cases,
}: {
  customer: Customer;
  cases: Case[];
}) {
  return (
    <aside
      data-tour="context"
      className="pane-scroll w-80 shrink-0 overflow-auto border-l border-slate-200 bg-white p-4"
    >
      <section className="rounded-xl border border-slate-200 bg-slate-50 p-4">
        <div className="text-base font-semibold text-slate-900">
          {customer.name}
        </div>
        <dl className="mt-3 space-y-1.5 text-[13px]">
          <div className="flex justify-between">
            <dt className="text-slate-500">Account</dt>
            <dd className="font-medium text-slate-800">{customer.accountNumber}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-slate-500">Plan</dt>
            <dd className="font-medium text-slate-800">{customer.plan}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-slate-500">Member since</dt>
            <dd className="font-medium text-slate-800">{customer.memberSince}</dd>
          </div>
        </dl>
      </section>

      <h3 className="mb-2 mt-5 text-xs font-semibold uppercase tracking-wide text-slate-500">
        Case history
      </h3>

      {cases.length === 0 ? (
        <div className="text-sm italic text-slate-400">No cases on file.</div>
      ) : (
        <div className="flex flex-col gap-2.5">
          {cases.map((c) => (
            <div
              key={c.id}
              className="rounded-lg border border-slate-200 bg-white p-3"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-slate-900">
                  #{c.id}
                </span>
                <span
                  className={
                    "rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase " +
                    (c.status === "open"
                      ? "bg-amber-100 text-amber-700"
                      : "bg-slate-100 text-slate-500")
                  }
                >
                  {c.status}
                </span>
              </div>
              <div className="mt-0.5 text-[13px] text-slate-700">
                {c.type} — {c.subject}
              </div>
              <div className="mt-0.5 text-[11px] text-slate-400">
                Opened {c.openedOn}
                {c.resolvedOn ? ` · Resolved ${c.resolvedOn}` : ""}
              </div>
              {c.notes.map((n, i) => (
                <div key={i} className="mt-1.5 text-[12px] text-slate-600">
                  <span className="text-slate-400">
                    {n.date} · {n.author}:
                  </span>{" "}
                  {n.text}
                </div>
              ))}
            </div>
          ))}
        </div>
      )}
    </aside>
  );
}
