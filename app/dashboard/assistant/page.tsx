import { createClient } from "@/lib/supabase/server";
import { getEntitlements } from "@/lib/entitlements";
import { PageHead } from "@/components/dash/ui";
import { AssistantClient } from "@/components/dash/AssistantClient";
export const metadata = { title: "AI assistant" };
export default async function Page() {
  const supabase = createClient(); const { data: { user } } = await supabase.auth.getUser(); const ent = await getEntitlements(supabase, user!.id);
  return (<><PageHead title="AI tax assistant" sub="Plain-English research grounded in your exposure data. It never calculates the tax you collect." /><AssistantClient enabled={ent.ai} left={Math.max(0, ent.aiLimit - ent.aiUsed)} /></>);
}
