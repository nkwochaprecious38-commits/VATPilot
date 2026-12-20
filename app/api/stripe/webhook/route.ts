import { NextResponse } from "next/server";
import { createHmac, timingSafeEqual } from "crypto";
import { createClient } from "@supabase/supabase-js";
import { planFromAmount } from "@/lib/plans";

export const runtime = "nodejs";

/** Verifies the Stripe-Signature header (HMAC-SHA256, 5 minute tolerance) without the Stripe SDK. */
function verify(payload: string, header: string | null, secret: string) {
  if (!header) return false;
  const parts = Object.fromEntries(header.split(",").map((p) => p.split("=") as [string, string]));
  const t = parts["t"]; const sig = header.split(",").filter((p) => p.startsWith("v1=")).map((p) => p.slice(3));
  if (!t || !sig.length || Math.abs(Date.now() / 1000 - Number(t)) > 300) return false;
  const expected = createHmac("sha256", secret).update(`${t}.${payload}`).digest("hex");
  return sig.some((s) => s.length === expected.length && timingSafeEqual(Buffer.from(s), Buffer.from(expected)));
}

export async function POST(req: Request) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET; const url = process.env.NEXT_PUBLIC_SUPABASE_URL; const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!secret || !url || !key) return NextResponse.json({ error: "Webhook not configured" }, { status: 503 });
  const raw = await req.text();
  if (!verify(raw, req.headers.get("stripe-signature"), secret)) return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  const event = JSON.parse(raw);
  const admin = createClient(url, key, { auth: { persistSession: false } });

  if (event.type === "checkout.session.completed") {
    const s = event.data.object;
    if (s.payment_status !== "paid") return NextResponse.json({ received: true, ignored: "unpaid" });
    const userId: string | undefined = s.client_reference_id;
    const plan = planFromAmount(s.amount_total ?? 0);
    if (!userId || !plan) return NextResponse.json({ received: true, ignored: "no user or unknown amount" });
    const periodEnd = new Date(Date.now() + 31 * 24 * 3600 * 1000).toISOString();
    const { error } = await admin.from("subscriptions").upsert({ user_id: userId, plan, status: "active", stripe_customer_id: s.customer ?? null, stripe_subscription_id: s.subscription ?? null, last_session_id: s.id, current_period_end: periodEnd, updated_at: new Date().toISOString() });
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  }
  if (event.type === "invoice.paid") {
    const inv = event.data.object;
    if (inv.customer) await admin.from("subscriptions").update({ status: "active", current_period_end: inv.lines?.data?.[0]?.period?.end ? new Date(inv.lines.data[0].period.end * 1000).toISOString() : undefined, updated_at: new Date().toISOString() }).eq("stripe_customer_id", inv.customer);
  }
  if (event.type === "customer.subscription.deleted" || event.type === "invoice.payment_failed") {
    const o = event.data.object;
    if (o.customer) await admin.from("subscriptions").update({ status: event.type === "invoice.payment_failed" ? "past_due" : "canceled", updated_at: new Date().toISOString() }).eq("stripe_customer_id", o.customer);
  }
  return NextResponse.json({ received: true });
}
