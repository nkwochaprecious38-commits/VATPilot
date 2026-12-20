import { NextResponse } from "next/server";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { getEntitlements } from "@/lib/entitlements";
import { computeExposure } from "@/lib/calc";
import { STATE_BY_CODE, TAXABILITY_LABEL, DISCLAIMER } from "@/lib/taxdata";

const Body = z.object({ question: z.string().min(5).max(1000) });
export async function POST(req: Request) {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Please sign in." }, { status: 401 });
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return NextResponse.json({ error: "The AI assistant isn't configured yet (GEMINI_API_KEY is not set on the server)." }, { status: 503 });
  const parsed = Body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Please enter a question of at least 5 characters." }, { status: 400 });
  const ent = await getEntitlements(supabase, user.id);
  if (!ent.ai) return NextResponse.json({ error: "The AI assistant is included with Growth and Scale plans." }, { status: 402 });
  if (ent.aiUsed >= ent.aiLimit) return NextResponse.json({ error: `You've used all ${ent.aiLimit} assistant questions this month.` }, { status: 402 });

  const [{ data: sales }, { data: regs }] = await Promise.all([supabase.from("sales_records").select("state,amount_cents,txn_count,period"), supabase.from("registrations").select("state,status,filing_frequency")]);
  const exposure = computeExposure(sales ?? []).slice(0, 15).map((e) => `${e.name}: $${(e.salesCents / 100).toFixed(0)} trailing-12-month, ${(e.pct * 100).toFixed(0)}% of threshold (${e.status}), SaaS: ${TAXABILITY_LABEL[STATE_BY_CODE[e.code].saas]}`);
  const regLines = (regs ?? []).map((r) => `${STATE_BY_CODE[r.state]?.name ?? r.state}: ${r.status}, ${r.filing_frequency}`);
  const system = `You are VATPilot's US sales tax research assistant for software companies. Answer concisely in plain English using the user's data below. Never perform or present tax arithmetic as authoritative; the app's deterministic calculator does that. State uncertainty clearly, mention that rules change, and recommend verifying with the state revenue department or a tax professional. Only discuss US state sales tax.\n\nUSER EXPOSURE:\n${exposure.join("\n") || "none recorded"}\n\nUSER REGISTRATIONS:\n${regLines.join("\n") || "none recorded"}`;
  const model = process.env.GEMINI_MODEL || "gemini-2.0-flash";
  const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
    method: "POST", headers: { "Content-Type": "application/json", "x-goog-api-key": apiKey },
    body: JSON.stringify({ systemInstruction: { parts: [{ text: system }] }, contents: [{ role: "user", parts: [{ text: parsed.data.question }] }], generationConfig: { temperature: 0.2, maxOutputTokens: 800 } }),
  }).catch(() => null);
  if (!res || !res.ok) return NextResponse.json({ error: "The AI service is unavailable right now. Please try again shortly." }, { status: 502 });
  const json = await res.json();
  const answer: string | undefined = json?.candidates?.[0]?.content?.parts?.map((p: { text?: string }) => p.text).join("");
  if (!answer) return NextResponse.json({ error: "The assistant returned no answer. Try rephrasing." }, { status: 502 });
  await supabase.from("usage_events").insert({ user_id: user.id, kind: "ai" });
  return NextResponse.json({ answer, disclaimer: DISCLAIMER });
}
