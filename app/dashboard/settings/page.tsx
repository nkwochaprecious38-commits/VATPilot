import { createClient } from "@/lib/supabase/server";
import { PageHead } from "@/components/dash/ui";
import { SettingsClient } from "@/components/dash/SettingsClient";
export const metadata = { title: "Settings" };
export default async function Page() {
  const supabase = createClient(); const { data: { user } } = await supabase.auth.getUser(); const { data: p } = await supabase.from("profiles").select("full_name,company,home_state").eq("id", user!.id).maybeSingle();
  return (<><PageHead title="Settings" sub="Manage your profile and account." /><SettingsClient userId={user!.id} email={user!.email ?? ""} fullName={p?.full_name ?? ""} company={p?.company ?? ""} homeState={p?.home_state ?? ""} /></>);
}
