import { NextResponse } from "next/server";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { calculateTax } from "@/lib/calc";
import { getEntitlements } from "@/lib/entitlements";

const Body = z.object({ state: z.string().length(2), amount: z.number().min(0).max(1e9), taxable: z.boolean(), description: z.string().max(200).optional() });

export async function POST(req: Request) {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Please sign in." }, { status: 401 });
  const parsed = Body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Invalid input." }, { status: 400 });
  const ent = await getEntitlements(supabase, user.id);
  if (ent.creditsUsed >= ent.creditLimit) return NextResponse.json({ error: `You've used all ${ent.creditLimit} calculations${ent.plan ? " this month" : " included with a free account"}. Upgrade on the Billing page to continue.`, code: "limit" }, { status: 402 });
  let r; try { r = calculateTax(parsed.data.state, parsed.data.amount, parsed.data.taxable); } catch (e) { return NextResponse.json({ error: (e as Error).message }, { status: 400 }); }
  const { error } = await supabase.from("calculations").insert({ user_id: user.id, state: r.state, description: parsed.data.description ?? null, base_cents: r.baseCents, rate: r.rate, tax_cents: r.taxCents, taxable: r.taxable });
  if (error) return NextResponse.json({ error: "Could not save the calculation. Have you run supabase/schema.sql?" }, { status: 500 });
  await supabase.from("usage_events").insert({ user_id: user.id, kind: "calculation" });
  return NextResponse.json({ result: r, remaining: ent.creditLimit - ent.creditsUsed - 1 });
}
