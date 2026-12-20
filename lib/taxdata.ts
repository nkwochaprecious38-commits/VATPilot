/**
 * Reference data for informational estimates. State-level BASE rates only (no local/district rates),
 * simplified economic-nexus thresholds and general SaaS taxability. Always verify with a tax professional
 * and the state revenue department before registering, collecting or filing.
 */
export type Taxability = "taxable" | "varies" | "exempt" | "no_tax";
export type StateInfo = { code: string; name: string; rate: number; saas: Taxability; salesThreshold: number; txnThreshold?: number };

const T = (code: string, name: string, rate: number, saas: Taxability, salesThreshold = 100000, txnThreshold?: number): StateInfo =>
  ({ code, name, rate, saas, salesThreshold, txnThreshold });

export const STATES: StateInfo[] = [
  T("AL","Alabama",4,"exempt",250000), T("AK","Alaska",0,"no_tax"), T("AZ","Arizona",5.6,"exempt"), T("AR","Arkansas",6.5,"varies"),
  T("CA","California",7.25,"exempt",500000), T("CO","Colorado",2.9,"varies"), T("CT","Connecticut",6.35,"taxable",100000,200), T("DE","Delaware",0,"no_tax"),
  T("DC","District of Columbia",6,"taxable"), T("FL","Florida",6,"exempt"), T("GA","Georgia",4,"exempt"), T("HI","Hawaii",4,"taxable"),
  T("ID","Idaho",6,"exempt"), T("IL","Illinois",6.25,"varies"), T("IN","Indiana",7,"varies"), T("IA","Iowa",6,"taxable"),
  T("KS","Kansas",6.5,"varies"), T("KY","Kentucky",6,"varies"), T("LA","Louisiana",4.45,"varies",100000), T("ME","Maine",5.5,"exempt"),
  T("MD","Maryland",6,"varies"), T("MA","Massachusetts",6.25,"varies"), T("MI","Michigan",6,"exempt"), T("MN","Minnesota",6.875,"varies"),
  T("MS","Mississippi",7,"varies",250000), T("MO","Missouri",4.225,"exempt"), T("MT","Montana",0,"no_tax"), T("NE","Nebraska",5.5,"varies"),
  T("NV","Nevada",6.85,"exempt"), T("NH","New Hampshire",0,"no_tax"), T("NJ","New Jersey",6.625,"varies"), T("NM","New Mexico",4.875,"taxable"),
  T("NY","New York",4,"taxable",500000,100), T("NC","North Carolina",4.75,"exempt"), T("ND","North Dakota",5,"exempt"), T("OH","Ohio",5.75,"taxable"),
  T("OK","Oklahoma",4.5,"exempt"), T("OR","Oregon",0,"no_tax"), T("PA","Pennsylvania",6,"taxable"), T("RI","Rhode Island",7,"varies"),
  T("SC","South Carolina",6,"exempt"), T("SD","South Dakota",4.2,"taxable"), T("TN","Tennessee",7,"taxable"), T("TX","Texas",6.25,"taxable",500000),
  T("UT","Utah",6.1,"taxable"), T("VT","Vermont",6,"varies"), T("VA","Virginia",5.3,"exempt"), T("WA","Washington",6.5,"taxable"),
  T("WV","West Virginia",6,"taxable"), T("WI","Wisconsin",5,"varies"), T("WY","Wyoming",4,"varies"),
];
export const STATE_BY_CODE: Record<string, StateInfo> = Object.fromEntries(STATES.map((s) => [s.code, s]));
export const TAXABILITY_LABEL: Record<Taxability, string> = {
  taxable: "Generally taxable", varies: "Depends on product / delivery", exempt: "Generally not taxable", no_tax: "No state sales tax",
};
export const DISCLAIMER = "Estimates use state-level base rates and simplified rules. Local rates, product-specific rules and recent law changes are not included. Verify with a tax professional before registering, collecting or filing.";
