import { createClient } from "@/lib/supabase/server";
import { getEntitlements } from "@/lib/entitlements";
import { PageHead } from "@/components/dash/ui";
import { RegistrationsClient } from "@/components/dash/RegistrationsClient";
export const metadata = { title: "Registrations" };
export default async function Page() {
  const supabase = createClient(); const { data: { user } } = await supabase.auth.getUser();
  const [ent, { data }] = await Promise.all([getEntitlements(supabase, user!.id), supabase.from("registrations").select("*").order("created_at", { ascending: false })]);
  return (<><PageHead title="Registrations" sub="Track every state permit from planning through to active filing." /><RegistrationsClient regs={data ?? []} limit={ent.registrationLimit} /></>);
}
