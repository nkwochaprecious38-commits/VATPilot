import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { getEntitlements } from "@/lib/entitlements";
import { Sidebar } from "@/components/dash/Sidebar";
export const dynamic = "force-dynamic";
export const metadata = { title: "Dashboard" };
export default async function DashLayout({ children }: { children: React.ReactNode }) {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");
  const ent = await getEntitlements(supabase, user.id);
  return (
    <div className="min-h-screen bg-ink-50 lg:flex">
      <Sidebar email={user.email ?? ""} planName={ent.plan?.name ?? "Free"} />
      <main className="min-w-0 flex-1 px-4 py-8 sm:px-8 lg:px-10"><div className="mx-auto max-w-6xl">{children}</div></main>
    </div>
  );
}
