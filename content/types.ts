export type Locale = "en" | "ar";
export const allServices = ["web", "mobile", "custom", "store", "integration", "design", "support"] as const;
export type ServiceKey = (typeof allServices)[number];
export const staticPages = ["home", "services", "work", "plan", "blog", "about", "contact", "privacy", "terms"] as const;
export type StaticKey = (typeof staticPages)[number];
export interface Meta { title: string; description: string }
export interface Item { name: string; text: string }
export interface Faq { q: string; a: string }
export type Four<T> = [T, T, T, T];

export interface Service {
  meta: Meta;
  name: string;
  card: string;
  tags: string[];
  h1: string;
  lead: string;
  forWho: Four<string>;
  includes: Item[];
  receive: string[];
  steps: Four<Item>;
  tech: Item[];
  faq: Faq[];
}
export interface FormText {
  type: string; unsure: string; like: string;
  needs: string; needsHint: string; needsList: Record<"admin" | "payments" | "notifications" | "bilingual" | "reports" | "existing", string>;
  about: string; aboutHint: string; aboutPlaceholder: string;
  timing: string; timings: Record<"soon" | "quarter" | "later" | "exploring", string>;
  contact: string; name: string; email: string; phone: string; company: string; optional: string;
  briefTitle: string; briefEmpty: string; briefLabels: { type: string; needs: string; about: string; timing: string; from: string };
  copy: string; copied: string; copyFailed: string; byWhatsapp: string; byEmail: string;
  send: string; sending: string; sent: string; sentText: string;
  offline: string; otherWays: string; notSent: string; tooMany: string; invalid: string; check: string;
  errors: Record<"type" | "about" | "timing" | "name" | "email", string>;
}
export interface Content {
  dir: "ltr" | "rtl"; langName: string; otherLangName: string;
  meta: Record<StaticKey, Meta>;
  common: {
    skip: string; menu: string; mainNav: string; footerNav: string; home: string; breadcrumb: string;
    quote: string; seeWork: string; contact: string; whatsapp: string; call: string; footerLine: string; note: string;
    concept: string; conceptNote: string; product: string; productNote: string; details: string; allWork: string; allServices: string; allPosts: string;
    links: Record<StaticKey, string>;
  };
  home: {
    h1: string; lead: string; heroNote: string;
    aboutTitle: string; aboutText: string; aboutMore: string;
    servicesTitle: string; servicesLead: string;
    workTitle: string; workLead: string; workLeadConcepts: string;
    industriesTitle: string; industriesLead: string;
    whyTitle: string; whyLead: string; why: Item[];
    processTitle: string; processMore: string;
    techTitle: string; techLead: string; tech: { area: string; tools: string; why: string }[];
    faqTitle: string; faq: Faq[];
    postsTitle: string;
  };
  cta: { title: string; text: string };
  servicesPage: { h1: string; lead: string; chooseTitle: string; choose: { say: string; service: ServiceKey; why: string }[] };
  stories: Stories;
  servicePage: { forWho: string; includes: string; receive: string; steps: string; tech: string; work: string; faq: string; other: string };
  services: Record<ServiceKey, Service>;
  workPage: { h1: string; lead: string; leadConcepts: string; filter: string; all: string; count: string };
  projectPage: { challenge: string; solution: string; features: string; tech: string; result: string; screens: string; client: string; industry: string; services: string; visit: string; next: string; like: string };
  plan: Planner;
  blogPage: { h1: string; lead: string; published: string; minutes: string; more: string; related: string; relatedText: string; contents: string; feed: string };
  about: {
    h1: string; lead: string; whoTitle: string; who: string[];
    visionTitle: string; vision: string; missionTitle: string; mission: string;
    valuesTitle: string; values: Item[];
    processTitle: string; processLead: string; get: string; need: string;
    stages: Four<{ name: string; summary: string; text: string; get: string[]; need: string[] }>;
    changeTitle: string; change: Faq[];
    teamTitle: string; founded: string; location: string;
  };
  contactPage: { h1: string; lead: string; nextTitle: string; next: Item[]; waysTitle: string; form: FormText };
  privacy: Legal; terms: Legal;
  notFound: { title: string; text: string; back: string; metaTitle: string };
}
export interface Legal { h1: string; lead: string; updated: string; sections: { title: string; text: string[] }[]; askWith: string; askWithout: string }
/** Texts for the interactive and moving sections. */
export interface Stories {
  scroll: string;
  build: { title: string; lead: string; live: string; notes: string[] };
  problems: { title: string; lead: string; see: string; tabs: { say: string; title: string; text: string; points: [string, string, string]; project: string }[] };
  flow: { title: string; lead: string; steps: { name: string; text: string }[] };
  demo: {
    title: string; lead: string; note: string; customer: string; team: string; product: string; quantity: string; more: string; less: string; order: string; progress: string;
    states: Four<string>; phone: Four<string>; phoneText: Four<string>; next: [string, string, string]; again: string;
    stock: string; invoices: string; sales: string; others: [string, string]; logTitle: string; logEmpty: string; log: string[];
  };
  compare: { title: string; text: string; before: string; after: string; drag: string };
  phones: { title: string; text: string };
  trials: Trials;
  pictures: Record<string, string>;
}

export const planKinds = ["store", "clinic", "restaurant", "delivery", "property", "learning", "warehouse", "finance"] as const;
export type PlanKind = (typeof planKinds)[number];
export const planUsers = ["customer", "staff", "manager"] as const;
export type PlanUser = (typeof planUsers)[number];
type NeedName = keyof FormText["needsList"];
/** Everything the planner can suggest. It lists scope only: no prices and no durations. */
export interface Planner {
  h1: string; lead: string; homeTitle: string; homeText: string; open: string;
  kind: string; users: string; usersHint: string; place: string; needs: string; needsHint: string;
  userNames: Record<PlanUser, string>; places: Record<"web" | "mobile" | "both", string>;
  kinds: Record<PlanKind, { name: string; screens: Record<PlanUser, string[]>; later: string[]; prepare: string[] }>;
  prepare: Record<NeedName | "mobile", string>;
  doc: string; empty: string; first: string; later: string; ready: string; near: string; note: string; send: string; copy: string; copied: string; failed: string; intro: string;
}
/** Texts of the interactive examples on project pages. */
export interface Trials {
  search: { lead: string; filters: string; results: string; budget: string; upTo: string; million: string; rooms: string; any: string; more: [string, string]; homes: { name: string; area: string }[]; room: string; found: string; none: string; clear: string; map: string };
  money: { lead: string; owner: string; team: string; bank: string; collect: string; currency: string; client: string; sum: string; state: string; clients: [string, string, string, string]; states: { paid: string; due: string; late: string }; pay: string; undo: string; all: string };
  title: string; tag: string; note: string;
  booking: { lead: string; patient: string; desk: string; doctors: [string, string, string]; doctor: string; time: string; confirm: string; booked: string; reminder: string; change: string; free: string; taken: string; you: string; hour: string; state: string };
  kitchen: { lead: string; guest: string; screen: string; dishes: [string, string, string]; pick: string; order: string; columns: [string, string, string, string]; next: [string, string, string, string]; status: [string, string, string, string, string]; again: string; yours: string; empty: string };
}
