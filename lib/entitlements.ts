import type { SupabaseClient } from "@supabase/supabase-js";
import { FREE_CREDITS, planById, type Plan } from "./plans";

export type Entitlements = { plan: Plan | null; status: string; creditLimit: number; creditsUsed: number; registrationLimit: number; ai: boolean; aiLimit: number; aiUsed: number; periodEnd: string | null };
const AI_LIMITS: Record<string, number> = { growth: 100, scale: 500 };

export async function getEntitlements(supabase: SupabaseClient, userId: string): Promise<Entitlements> {
  const { data: sub } = await supabase.from("subscriptions").select("plan,status,current_period_end").eq("user_id", userId).maybeSingle();
  const active = sub?.status === "active" && !!sub.plan;
  const plan = active ? planById(sub!.plan) ?? null : null;
  const monthStart = new Date(Date.UTC(new Date().getUTCFullYear(), new Date().getUTCMonth(), 1)).toISOString();
  let q = supabase.from("usage_events").select("id", { count: "exact", head: true }).eq("user_id", userId).eq("kind", "calculation");
  if (plan) q = q.gte("created_at", monthStart);
  const { count: used } = await q;
  let aiq = supabase.from("usage_events").select("id", { count: "exact", head: true }).eq("user_id", userId).eq("kind", "ai").gte("created_at", monthStart);
  const { count: aiUsed } = await aiq;
  return { plan, status: sub?.status ?? "inactive", creditLimit: plan ? plan.credits : FREE_CREDITS, creditsUsed: used ?? 0, registrationLimit: plan ? plan.registrations : 3,
    ai: !!plan?.ai, aiLimit: plan ? AI_LIMITS[plan.id] ?? 0 : 0, aiUsed: aiUsed ?? 0, periodEnd: sub?.current_period_end ?? null };
}
