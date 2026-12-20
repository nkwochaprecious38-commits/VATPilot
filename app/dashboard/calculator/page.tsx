import { createClient } from "@/lib/supabase/server";
import { getEntitlements } from "@/lib/entitlements";
import { PageHead } from "@/components/dash/ui";
import { CalculatorClient } from "@/components/dash/CalculatorClient";
export const metadata = { title: "Calculator" };
export default async function Page() {
  const supabase = createClient(); const { data: { user } } = await supabase.auth.getUser();
  const [ent, { data }] = await Promise.all([getEntitlements(supabase, user!.id), supabase.from("calculations").select("id,state,description,base_cents,rate,tax_cents,created_at").order("created_at", { ascending: false }).limit(50)]);
  return (<><PageHead title="Tax calculator" sub="Deterministic state sales tax in exact cents. Every calculation is saved to your history." />
    <CalculatorClient remaining={Math.max(0, ent.creditLimit - ent.creditsUsed)} history={(data ?? []).map((h) => ({ ...h, rate: Number(h.rate) }))} /></>);
}
