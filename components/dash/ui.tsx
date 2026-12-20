export function PageHead({ title, sub, action }: { title: string; sub?: string; action?: React.ReactNode }) {
  return (<div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"><div><h1 className="text-2xl font-bold tracking-tight text-ink-900 sm:text-3xl">{title}</h1>{sub && <p className="mt-1 max-w-2xl text-ink-600">{sub}</p>}</div>{action}</div>);
}
export function Stat({ label, value, hint }: { label: string; value: React.ReactNode; hint?: string }) {
  return (<div className="card p-5"><p className="text-sm text-ink-500">{label}</p><p className="mt-2 text-3xl font-bold tracking-tight text-ink-900">{value}</p>{hint && <p className="mt-1 text-xs text-ink-500">{hint}</p>}</div>);
}
export function Empty({ title, body, children }: { title: string; body: string; children?: React.ReactNode }) {
  return (<div className="rounded-2xl border border-dashed border-ink-300 bg-white p-10 text-center"><p className="font-semibold text-ink-900">{title}</p><p className="mx-auto mt-1 max-w-md text-sm text-ink-600">{body}</p>{children && <div className="mt-5">{children}</div>}</div>);
}
export function Badge({ tone, children }: { tone: "red" | "amber" | "green" | "blue" | "gray"; children: React.ReactNode }) {
  const t = { red: "bg-red-50 text-red-700", amber: "bg-amber-50 text-amber-700", green: "bg-teal-50 text-teal-700", blue: "bg-brand-50 text-brand-700", gray: "bg-ink-100 text-ink-600" }[tone];
  return <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${t}`}>{children}</span>;
}
export function downloadCsv(name: string, rows: (string | number)[][]) {
  const csv = rows.map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(",")).join("\n");
  const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" })); a.download = name; a.click(); URL.revokeObjectURL(a.href);
}
