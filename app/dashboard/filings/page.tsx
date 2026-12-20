import { createClient } from "@/lib/supabase/server";
import { PageHead } from "@/components/dash/ui";
import { FilingsClient } from "@/components/dash/FilingsClient";
export const metadata = { title: "Filings" };
export default async function Page() {
  const supabase = createClient(); const { data: { user } } = await supabase.auth.getUser();
  const [{ data: regs }, { data: sales }, { data: filings }] = await Promise.all([supabase.from("registrations").select("state,filing_frequency").eq("status", "registered"), supabase.from("sales_records").select("state,period,amount_cents,txn_count").limit(5000), supabase.from("filings").select("*").order("created_at", { ascending: false })]);
  return (<><PageHead title="Filing worksheets" sub="Totals are built from your recorded sales. VATPilot prepares worksheets; you submit returns to each state." /><FilingsClient userId={user!.id} regs={regs ?? []} sales={sales ?? []} filings={filings ?? []} /></>);
}
