import { createClient } from "@/lib/supabase/server";
import { PageHead } from "@/components/dash/ui";
import { ExposureClient } from "@/components/dash/ExposureClient";
export const metadata = { title: "Exposure" };
export default async function Page() {
  const supabase = createClient(); const { data: { user } } = await supabase.auth.getUser();
  const [{ data: records }, { data: regs }] = await Promise.all([supabase.from("sales_records").select("id,state,period,amount_cents,txn_count").order("period", { ascending: false }).limit(5000), supabase.from("registrations").select("state,status")]);
  return (<><PageHead title="Exposure monitoring" sub="Compare trailing-12-month sales with each state's economic nexus thresholds." />
    <ExposureClient userId={user!.id} records={(records ?? []).map((r) => ({ ...r, amount_cents: Number(r.amount_cents) }))} registered={(regs ?? []).filter((r) => r.status === "registered").map((r) => r.state)} /></>);
}
