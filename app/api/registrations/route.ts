import { NextResponse } from "next/server";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { getEntitlements } from "@/lib/entitlements";
import { STATE_BY_CODE } from "@/lib/taxdata";

const Body = z.object({ state: z.string().length(2), status: z.enum(["planned", "in_progress", "registered", "closed"]).default("planned"),
  permit_number: z.string().max(80).optional().nullable(), filing_frequency: z.enum(["monthly", "quarterly", "annually"]).default("quarterly"), effective_date: z.string().optional().nullable(), notes: z.string().max(1000).optional().nullable() });

export async function POST(req: Request) {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Please sign in." }, { status: 401 });
  const parsed = Body.safeParse(await req.json().catch(() => null));
  if (!parsed.success || !STATE_BY_CODE[parsed.data.state]) return NextResponse.json({ error: "Invalid input." }, { status: 400 });
  const ent = await getEntitlements(supabase, user.id);
  const { count } = await supabase.from("registrations").select("id", { count: "exact", head: true }).eq("user_id", user.id);
  if ((count ?? 0) >= ent.registrationLimit) return NextResponse.json({ error: `Your plan tracks up to ${ent.registrationLimit} registrations. Upgrade on the Billing page for more.` }, { status: 402 });
  const { error } = await supabase.from("registrations").insert({ ...parsed.data, effective_date: parsed.data.effective_date || null, user_id: user.id });
  if (error) return NextResponse.json({ error: error.code === "23505" ? "That state is already in your registrations." : "Could not save the registration." }, { status: 400 });
  return NextResponse.json({ ok: true });
}
