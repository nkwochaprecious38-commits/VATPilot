export type PlanId = "starter" | "growth" | "scale";
export type Plan = {
  id: PlanId; name: string; price: number; tagline: string; link: string;
  credits: number; registrations: number; ai: boolean; features: string[]; popular?: boolean;
};
export const FREE_CREDITS = 25;
export const PLANS: Plan[] = [
  { id: "starter", name: "Starter", price: 47, tagline: "For early-stage SaaS teams making their first out-of-state sales.",
    link: process.env.NEXT_PUBLIC_STRIPE_LINK_STARTER ?? "", credits: 500, registrations: 5, ai: false,
    features: ["500 tax calculations per month", "Exposure monitoring across all 50 states + DC", "CSV sales import", "Track up to 5 state registrations", "Filing worksheets", "Email support"] },
  { id: "growth", name: "Growth", price: 57, tagline: "For scaling teams that need continuous nexus monitoring and AI guidance.",
    link: process.env.NEXT_PUBLIC_STRIPE_LINK_GROWTH ?? "", credits: 2500, registrations: 20, ai: true, popular: true,
    features: ["2,500 tax calculations per month", "Everything in Starter", "Track up to 20 state registrations", "AI tax research assistant", "Threshold-approach alerts", "Priority support"] },
  { id: "scale", name: "Scale", price: 97, tagline: "For high-volume teams selling into most states.",
    link: process.env.NEXT_PUBLIC_STRIPE_LINK_SCALE ?? "", credits: 10000, registrations: 51, ai: true,
    features: ["10,000 tax calculations per month", "Everything in Growth", "Unlimited state registrations", "Unlimited filing worksheets", "Priority AI assistant limits", "Dedicated onboarding help"] },
];
export const planById = (id?: string | null) => PLANS.find((p) => p.id === id);
/** Stripe Payment Link amounts in cents -> plan */
export const planFromAmount = (cents: number): PlanId | null =>
  cents === 4700 ? "starter" : cents === 5700 ? "growth" : cents === 9700 ? "scale" : null;
export function checkoutUrl(plan: Plan, userId?: string, email?: string) {
  if (!plan.link) return "#";
  const u = new URL(plan.link);
  if (userId) u.searchParams.set("client_reference_id", userId);
  if (email) u.searchParams.set("prefilled_email", email);
  return u.toString();
}
