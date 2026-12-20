"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Trash2 } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { STATES, STATE_BY_CODE } from "@/lib/taxdata";
import { Badge, Empty } from "./ui";

type Reg = { id: string; state: string; status: string; permit_number: string | null; filing_frequency: string; effective_date: string | null; notes: string | null };
const TONE: Record<string, "gray" | "amber" | "green" | "blue"> = { planned: "gray", in_progress: "amber", registered: "green", closed: "blue" };
const LABEL: Record<string, string> = { planned: "Planned", in_progress: "In progress", registered: "Registered", closed: "Closed" };

export function RegistrationsClient({ regs, limit }: { regs: Reg[]; limit: number }) {
  const router = useRouter(); const [msg, setMsg] = useState<{ ok: boolean; t: string } | null>(null); const [busy, setBusy] = useState(false); const [edit, setEdit] = useState<string | null>(null);
  async function add(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); const form = e.currentTarget; const f = Object.fromEntries(new FormData(form)); setBusy(true); setMsg(null);
    const r = await fetch("/api/registrations", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ state: f.state, status: f.status, filing_frequency: f.filing_frequency, permit_number: f.permit_number || null, effective_date: f.effective_date || null, notes: f.notes || null }) });
    const j = await r.json(); setBusy(false);
    if (!r.ok) return setMsg({ ok: false, t: j.error }); form.reset(); setMsg({ ok: true, t: "Registration added." }); router.refresh();
  }
  async function update(id: string, patch: Partial<Reg>) { const { error } = await createClient().from("registrations").update(patch).eq("id", id); if (error) setMsg({ ok: false, t: "Could not update." }); else { setEdit(null); router.refresh(); } }
  async function remove(id: string) { if (!confirm("Remove this registration?")) return; await createClient().from("registrations").delete().eq("id", id); router.refresh(); }
  return (
    <div className="space-y-6">
      <form onSubmit={add} className="card p-6"><h2 className="font-bold text-ink-900">Add a registration <span className="ml-2 text-sm font-normal text-ink-500">{regs.length} of {limit >= 51 ? "unlimited" : limit} used</span></h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div><label className="label" htmlFor="r-state">State</label><select id="r-state" name="state" className="input">{STATES.filter((s) => s.rate > 0).map((s) => <option key={s.code} value={s.code}>{s.name}</option>)}</select></div>
          <div><label className="label" htmlFor="r-status">Status</label><select id="r-status" name="status" className="input">{Object.entries(LABEL).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></div>
          <div><label className="label" htmlFor="r-freq">Filing frequency</label><select id="r-freq" name="filing_frequency" className="input" defaultValue="quarterly"><option value="monthly">Monthly</option><option value="quarterly">Quarterly</option><option value="annually">Annually</option></select></div>
          <div><label className="label" htmlFor="r-permit">Permit number</label><input id="r-permit" name="permit_number" className="input" maxLength={80} /></div>
          <div><label className="label" htmlFor="r-date">Effective date</label><input id="r-date" name="effective_date" type="date" className="input" /></div>
          <div className="sm:col-span-2"><label className="label" htmlFor="r-notes">Notes</label><input id="r-notes" name="notes" className="input" maxLength={1000} /></div>
          <div className="flex items-end"><button className="btn-primary w-full" disabled={busy}>Add registration</button></div></div>
        {msg && <p role="status" className={`mt-4 rounded-xl px-4 py-3 text-sm ${msg.ok ? "bg-teal-50 text-teal-700" : "bg-red-50 text-red-700"}`}>{msg.t}</p>}</form>
      {regs.length ? <section className="card overflow-x-auto"><table className="w-full min-w-[760px]"><thead><tr className="border-b border-ink-100"><th className="th">State</th><th className="th">Status</th><th className="th">Permit</th><th className="th">Frequency</th><th className="th">Effective</th><th className="th" /></tr></thead><tbody className="divide-y divide-ink-100">
        {regs.map((r) => <tr key={r.id}><td className="td font-medium">{STATE_BY_CODE[r.state]?.name ?? r.state}</td>
          <td className="td">{edit === r.id ? <select className="input !py-1.5" defaultValue={r.status} onChange={(e) => update(r.id, { status: e.target.value })}>{Object.entries(LABEL).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select> : <button onClick={() => setEdit(r.id)} title="Click to change status"><Badge tone={TONE[r.status]}>{LABEL[r.status]}</Badge></button>}</td>
          <td className="td">{edit === r.id ? <input className="input !py-1.5" defaultValue={r.permit_number ?? ""} onBlur={(e) => e.target.value !== (r.permit_number ?? "") && update(r.id, { permit_number: e.target.value || null })} /> : r.permit_number || "-"}</td>
          <td className="td capitalize">{r.filing_frequency}</td><td className="td">{r.effective_date ?? "-"}</td><td className="td text-right"><button aria-label="Remove" onClick={() => remove(r.id)} className="text-ink-400 hover:text-red-600"><Trash2 className="h-4 w-4" /></button></td></tr>)}</tbody></table></section>
        : <Empty title="No registrations tracked yet" body="Add a state above, or start one from the Exposure page when a threshold is exceeded." />}
    </div>
  );
}
