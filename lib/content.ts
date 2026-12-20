export type Feature = { icon: string; title: string; body: string; bullets: string[] };
export type Faq = { q: string; a: string };
export type Page = {
  slug: string; kicker: string; nav: string; navDesc: string; title: string; lead: string; icon: string;
  features: Feature[]; steps: { title: string; body: string }[]; faqs: Faq[]; dashboardHref: string;
};

export const PRODUCTS: Page[] = [
  {
    slug: "exposure-monitoring", kicker: "Exposure monitoring", nav: "Exposure monitoring", navDesc: "See where you've crossed economic nexus", icon: "Radar",
    title: "Know where you owe sales tax before a notice tells you.",
    lead: "Load your sales by state and VATPilot measures trailing twelve-month revenue and transaction counts against each state's economic nexus threshold, so you can see which states you've crossed, which are close and what the likely liability is.",
    dashboardHref: "/dashboard/exposure",
    features: [
      { icon: "Upload", title: "Bring your own sales data", body: "Import a CSV of sales by state and month, or add rows by hand. Data is stored per account with row-level security, and you can delete it whenever you like.", bullets: ["CSV import with column validation", "Manual entry for quick corrections", "Monthly granularity, trailing 12-month window"] },
      { icon: "Gauge", title: "Threshold tracking for every state", body: "Each state has its own revenue threshold and, in some, a transaction-count test. VATPilot evaluates both and reports whichever is closer to being crossed.", bullets: ["Revenue and transaction tests", "Approaching alerts at 80% of threshold", "Exceeded states ranked by progress"] },
      { icon: "Calculator", title: "Estimated liability, clearly labelled", body: "For states that generally tax SaaS, you see an estimate of tax on trailing sales at the state base rate. It is a planning figure to prioritise registrations, not a filing amount.", bullets: ["State base rates", "Taxability shown alongside each state", "Exportable summary"] },
    ],
    steps: [{ title: "Import sales", body: "Upload a CSV with state, month, amount and transaction count." }, { title: "Review exposure", body: "See each state's progress toward its nexus threshold." }, { title: "Act on it", body: "Move exceeded states into registrations with one click." }],
    faqs: [
      { q: "What is economic nexus?", a: "Since the 2018 Wayfair decision, a state can require out-of-state sellers to collect sales tax once they pass a revenue or transaction threshold, even with no physical presence there." },
      { q: "How current are the thresholds?", a: "The built-in reference data is simplified and may lag legislative changes. Treat results as a planning aid and confirm with a tax professional or the state before registering." },
      { q: "Does it include local taxes?", a: "No. Estimates use state-level base rates only." },
    ],
  },
  {
    slug: "tax-calculation", kicker: "Tax calculation", nav: "Tax calculation", navDesc: "Itemised tax for any state, instantly", icon: "Calculator",
    title: "Accurate, auditable tax for every sale.",
    lead: "Choose the customer's state, enter the amount and whether the product is taxable. VATPilot returns the rate, the tax and the total in exact integer-cent arithmetic, and keeps a history you can export.",
    dashboardHref: "/dashboard/calculator",
    features: [
      { icon: "Binary", title: "Deterministic arithmetic", body: "Tax is computed with integer cents and fixed rate tables, never by an AI model. The same inputs always produce the same answer.", bullets: ["No floating-point rounding drift", "Rate used is recorded on every result", "Plain-English taxability notes"] },
      { icon: "History", title: "A searchable calculation history", body: "Every calculation is saved to your account with its state, rate and amounts so you can answer questions from customers or auditors later.", bullets: ["Per-user history", "CSV export", "Usage counted against your plan"] },
      { icon: "ShieldCheck", title: "Taxability guidance built in", body: "Each state is labelled as generally taxable, dependent on delivery, generally not taxable or no state tax, so you notice unusual cases before invoicing.", bullets: ["SaaS-focused labels", "Warnings when your selection looks unusual", "Clear disclaimers"] },
    ],
    steps: [{ title: "Pick a state", body: "Select where the customer is located." }, { title: "Enter the amount", body: "Mark the item taxable or non-taxable." }, { title: "Save the result", body: "Get the tax, total and a record you can export." }],
    faqs: [
      { q: "Is this an invoicing integration?", a: "Not yet. Today VATPilot is a calculation and monitoring workspace you use alongside your billing system." },
      { q: "How many calculations are included?", a: "Starter includes 500 per month, Growth 2,500 and Scale 10,000. Accounts without a plan get 25 to try the product." },
    ],
  },
  {
    slug: "registrations", kicker: "Registrations", nav: "Registrations", navDesc: "Track every state permit in one place", icon: "ClipboardCheck",
    title: "Keep every state registration organised.",
    lead: "Track which states you plan to register in, which applications are in progress and which permits are live, along with permit numbers, effective dates and filing frequency.",
    dashboardHref: "/dashboard/registrations",
    features: [
      { icon: "ListChecks", title: "A status for every state", body: "Move each state through planned, in progress, registered and closed. Seeing the pipeline at a glance prevents states from slipping through the cracks.", bullets: ["Four-stage pipeline", "Permit number and effective date", "Notes for each state"] },
      { icon: "CalendarClock", title: "Filing frequency and due dates", body: "Record whether a state expects monthly, quarterly or annual returns, and VATPilot uses it to propose periods and due dates when you prepare a filing.", bullets: ["Monthly, quarterly, annual", "Used by filing worksheets", "Plan limits shown clearly"] },
      { icon: "Link2", title: "Connected to exposure", body: "States where you have exceeded nexus appear with a prompt to start a registration, so monitoring leads directly to action.", bullets: ["One-click from exposure", "No duplicate entries", "Registered states flagged in exposure"] },
    ],
    steps: [{ title: "Flag a state", body: "Add it from exposure or manually." }, { title: "Record the permit", body: "Store permit number, date and frequency." }, { title: "Start filing", body: "Registered states unlock filing worksheets." }],
    faqs: [
      { q: "Does VATPilot register me with the state?", a: "No. VATPilot is where you track registrations. You register directly with each state's revenue department or through a professional." },
    ],
  },
  {
    slug: "filing-worksheets", kicker: "Filing worksheets", nav: "Filing worksheets", navDesc: "Prepare returns from your sales data", icon: "FileSpreadsheet",
    title: "Turn recorded sales into return-ready worksheets.",
    lead: "Pick a registered state and a period. VATPilot totals the gross and taxable sales you recorded for that period, computes the tax due, and saves a worksheet you can mark as filed.",
    dashboardHref: "/dashboard/filings",
    features: [
      { icon: "Sigma", title: "Totals from your own data", body: "Worksheets are built from the sales records in your account, so the numbers tie back to what you imported.", bullets: ["Gross vs taxable sales", "State base rate applied", "Editable before filing"] },
      { icon: "CalendarCheck", title: "Due dates by frequency", body: "Due dates are proposed from the registration's filing frequency, using the 20th of the following month as a common default that you can adjust.", bullets: ["Monthly / quarterly / annual periods", "Draft and filed states", "Filed timestamp recorded"] },
      { icon: "Download", title: "Export for your accountant", body: "Download worksheets as CSV to attach to a return or share with your tax adviser.", bullets: ["CSV export", "Per-state history", "Row-level security protects your data"] },
    ],
    steps: [{ title: "Choose state and period", body: "Only registered states are offered." }, { title: "Review totals", body: "Check gross, taxable and tax due." }, { title: "Mark as filed", body: "Keep a permanent record of what was filed." }],
    faqs: [
      { q: "Does VATPilot file returns with the state?", a: "No. It prepares worksheets and records. You submit the return to the state yourself or through your adviser. Automatic filing is not part of the product today." },
    ],
  },
  {
    slug: "ai-assistant", kicker: "AI tax assistant", nav: "AI assistant", navDesc: "Ask plain-English sales tax questions", icon: "Sparkles",
    title: "Research sales tax questions in plain English.",
    lead: "Ask about nexus, taxability or registration steps. The assistant is grounded on your own exposure data and the state reference tables, and always reminds you to verify with an authoritative source.",
    dashboardHref: "/dashboard/assistant",
    features: [
      { icon: "MessageSquareText", title: "Grounded in your account", body: "Each question includes a summary of your exposure and registrations, so answers refer to your real situation rather than generic advice.", bullets: ["Uses your exposure snapshot", "Server-side only; keys never reach the browser", "Per-plan usage limits"] },
      { icon: "BadgeCheck", title: "Calculations stay deterministic", body: "The assistant explains and researches; it never computes the tax you collect. Calculations always come from the deterministic calculator.", bullets: ["No AI arithmetic", "Clear uncertainty language", "Not legal or tax advice"] },
    ],
    steps: [{ title: "Ask a question", body: "For example, whether SaaS is taxable in a state." }, { title: "Get a grounded answer", body: "Based on your data and the reference tables." }, { title: "Verify", body: "Confirm with the state or an adviser before acting." }],
    faqs: [{ q: "Which plans include it?", a: "Growth and Scale." }, { q: "Which model is used?", a: "Google Gemini, called from the server with your configured API key." }],
  },
];

export const SOLUTIONS: Page[] = [
  {
    slug: "saas-companies", kicker: "For SaaS companies", nav: "SaaS companies", navDesc: "Subscriptions sold across state lines", icon: "Cloud",
    title: "Sales tax clarity for subscription software.",
    lead: "SaaS taxability is inconsistent from state to state. VATPilot gives finance teams a single place to see exposure, taxability and registrations without spreadsheets.",
    dashboardHref: "/dashboard",
    features: [
      { icon: "Layers", title: "Built around recurring revenue", body: "Monthly revenue by state is the unit of analysis, which matches how SaaS companies actually report.", bullets: ["Trailing 12-month view", "Month-by-month records", "State taxability labels"] },
      { icon: "Radar", title: "Catch nexus early", body: "Approaching-threshold flags give you time to register before collecting becomes mandatory.", bullets: ["80% warning", "Revenue and transaction tests", "Ranked by urgency"] },
      { icon: "FileSpreadsheet", title: "Close the loop", body: "From exposure to registration to filing worksheet, in one workspace.", bullets: ["Single source of truth", "Exports for your accountant", "Plan-based limits"] },
    ],
    steps: [{ title: "Import", body: "Add sales by state." }, { title: "Monitor", body: "Track thresholds." }, { title: "Register and file", body: "Manage permits and returns." }],
    faqs: [{ q: "Is SaaS taxable everywhere?", a: "No. Roughly a dozen states tax SaaS in general; many others tax it depending on delivery or classification. VATPilot labels each state to help you triage." }],
  },
  {
    slug: "ai-companies", kicker: "For AI companies", nav: "AI companies", navDesc: "Usage-based and API revenue", icon: "Cpu",
    title: "Usage-based AI revenue, mapped to the states that matter.",
    lead: "API credits, seats and usage fees can be taxed differently. Track revenue by state in monthly rollups and see where thresholds are approaching.",
    dashboardHref: "/dashboard",
    features: [
      { icon: "Activity", title: "Rollups that fit usage billing", body: "Import monthly totals per state; you do not need invoice-level detail to monitor nexus.", bullets: ["Monthly aggregates", "Transaction counts optional", "Fast CSV import"] },
      { icon: "Sparkles", title: "Research with the assistant", body: "Ask how a given state treats digital services and data processing, with answers flagged for verification.", bullets: ["Growth and Scale plans", "Grounded in your data", "Server-side only"] },
      { icon: "ShieldCheck", title: "Your data stays yours", body: "Every record is protected by row-level security and scoped to your account.", bullets: ["Supabase Auth", "RLS on every table", "Delete data any time"] },
    ],
    steps: [{ title: "Aggregate", body: "Roll usage up by state and month." }, { title: "Import", body: "Upload the CSV." }, { title: "Review", body: "See exposure and next steps." }],
    faqs: [{ q: "Can I track transaction counts?", a: "Yes. Include a transactions column in your CSV to evaluate states that use a transaction-count test." }],
  },
  {
    slug: "startups", kicker: "For startups", nav: "Startups", navDesc: "First out-of-state customers", icon: "Rocket",
    title: "Your first out-of-state customers shouldn't mean a tax surprise.",
    lead: "Early teams rarely have a tax department. VATPilot is a low-cost workspace that tells you when to start paying attention and what to do next.",
    dashboardHref: "/dashboard",
    features: [
      { icon: "Wallet", title: "Priced for early teams", body: "Plans start at $47 per month, with a 25-calculation allowance to try the product first.", bullets: ["Straightforward plans", "No sales call required", "Cancel whenever you need"] },
      { icon: "Compass", title: "Know what to do next", body: "Clear status labels and prompts take you from monitoring to registration without needing to be an expert.", bullets: ["Plain-language labels", "Guides in Resources", "Exports for advisers"] },
    ],
    steps: [{ title: "Sign up", body: "Create an account in a minute." }, { title: "Add your sales", body: "Start with a rough CSV." }, { title: "Stay ahead", body: "Return monthly to update." }],
    faqs: [{ q: "Do I need an accountant?", a: "For registration and filing decisions, yes, we recommend a qualified adviser. VATPilot helps you arrive prepared." }],
  },
];

export const HOME_FAQ: Faq[] = [
  { q: "What does VATPilot actually do?", a: "It helps software companies monitor US economic nexus exposure from their sales data, calculate state sales tax, track registrations and prepare filing worksheets." },
  { q: "Does VATPilot file my returns?", a: "No. It prepares worksheets and records; you submit returns to each state or through your adviser." },
  { q: "Does it cover VAT or non-US taxes?", a: "Not currently. VATPilot focuses on US state sales tax. Other jurisdictions are not supported today." },
  { q: "How accurate are the rates and thresholds?", a: "They are state-level base rates and simplified thresholds provided for planning. Local taxes and recent changes are not included, so verify before acting." },
  { q: "How do payments work?", a: "Plans are purchased through secure Stripe checkout. Access is upgraded when Stripe confirms the payment to our server, not simply when you return to the site." },
  { q: "Is my data private?", a: "Every table uses row-level security so only your signed-in account can read or change your records." },
];

export const RESOURCES: { slug: string; title: string; tag: string; read: string; summary: string; body: string[] }[] = [
  { slug: "what-is-economic-nexus", title: "What is economic nexus, and when does it apply to SaaS?", tag: "Nexus", read: "5 min", summary: "How the Wayfair decision changed when remote sellers must collect sales tax.",
    body: ["Before 2018, a seller generally had to have a physical presence in a state before it could be required to collect sales tax. In South Dakota v. Wayfair, the US Supreme Court allowed states to require collection based on economic activity alone.", "Most states now set a threshold based on sales into the state during a trailing or calendar-year period, commonly $100,000, and some also count the number of transactions. Several large states, including California, New York and Texas, set the revenue threshold at $500,000.", "Crossing a threshold usually means you must register and begin collecting within a short window, though the exact timing differs. Because thresholds change, check the state's revenue department for the current rule.", "The practical takeaway for a SaaS company: track sales by state every month, notice when you are approaching a threshold, and decide on registration before you are required to collect."] },
  { slug: "is-saas-taxable", title: "Is SaaS taxable? A state-by-state way of thinking about it", tag: "Taxability", read: "6 min", summary: "Why the answer changes by state, and how to triage.",
    body: ["There is no national rule. A minority of states tax SaaS by statute or guidance, others tax it only when delivered in particular ways, and many do not tax it at all.", "Useful questions: Does the state tax prewritten software delivered electronically? Does it treat remote access as a taxable service? Are business-to-business sales treated differently? Is there a specific exemption?", "VATPilot labels each state as generally taxable, dependent on delivery, generally not taxable or no state sales tax. Use those labels to decide where to look first, not as a final answer.", "When a state is flagged as exceeded and generally taxable, that is a strong signal to talk to an adviser about registration."] },
  { slug: "registering-and-filing-checklist", title: "A checklist for your first state registration", tag: "Registration", read: "4 min", summary: "What to have ready before you apply for a permit.",
    body: ["Gather your legal entity name, EIN, business address, NAICS code, estimated monthly sales into the state and the date you first exceeded the threshold.", "Register through the state's revenue department portal. Many states issue the permit quickly; some require a bond or deposit in certain circumstances.", "Note the filing frequency assigned. High-volume sellers may be asked to file monthly, others quarterly or annually.", "Record the permit number and effective date in VATPilot so filing worksheets are available to you each period."] },
  { slug: "keeping-clean-sales-records", title: "Keeping sales records that survive an audit", tag: "Compliance", read: "4 min", summary: "The minimum data to retain by state and month.",
    body: ["Keep monthly revenue by customer state, the number of transactions, and the basis you used to determine the customer's location.", "Retain exemption certificates for any customer you did not charge tax, and keep the version of rates you used when you calculated each sale.", "VATPilot stores the rate applied with each saved calculation so you can reconstruct what was charged.", "Export your data periodically and give your adviser access to the exports."] },
];
