export type Locale = "en" | "ar";
export type ServiceKey = "web" | "mobile" | "integration" | "design";
export type PageKey =
  | "home" | "services" | ServiceKey | "process" | "demos" | "about" | "start" | "privacy";

type Three<T> = [T, T, T];
type Four<T> = [T, T, T, T];
type Five<T> = [T, T, T, T, T];

export interface Service {
  name: string;
  card: string;
  h1: string;
  lead: string;
  problemsTitle: string;
  problems: Four<{ before: string; after: string }>;
  getTitle: string;
  get: Five<{ name: string; text: string }>;
  runTitle: string;
  run: Four<{ name: string; text: string }>;
  techTitle: string;
  techLead: string;
  tech: Four<{ choice: string; why: string }>;
  faqTitle: string;
  faq: Five<{ q: string; a: string }>;
  nextTitle: string;
  nextText: string;
}

export interface Stage {
  name: string;
  summary: string;
  detail: string;
  get: Three<string>;
  need: [string, string];
  decision: string;
}

export interface OrderDemoText {
  title: string; search: string; none: string; reset: string;
  all: string; stages: Four<string>; actions: Three<string>;
  customer: string; item: string; qty: string; stock: string; stageLabel: string;
  blocked: string; restock: string; done: string; pick: string;
  items: { lamp: string; shelf: string; rug: string };
  people: [string, string, string, string, string, string];
  order: string; log: { moved: string; restocked: string };
}

export interface TrackDemoText {
  greeting: string; late: string; arrived: string; minutes: string; stopsLeft: Five<string>;
  slider: string; stops: Five<string>; optionsTitle: string;
  options: Three<{ label: string; reply: string }>; next: string; restart: string; map: string;
}

export interface FlowDemoText {
  run: string; again: string; tryTitle: string; order: string; waiting: string; skipped: string;
  toggles: { pay: string; stock: string; ship: string };
  nodes: Four<string>;
  store: string;
  pay: { ok: string; bad: string }; stock: { ok: string; bad: string }; ship: { ok: string; bad: string };
  results: { ok: string; pay: string; ship: string };
}

export interface FormText {
  type: string; types: Record<ServiceKey | "unsure", string>;
  needs: string; needsHint: string; needsList: Record<"admin" | "payments" | "notifications" | "bilingual" | "reports" | "existing", string>;
  about: string; aboutHint: string; aboutPlaceholder: string;
  timing: string; timings: Record<"soon" | "quarter" | "later" | "exploring", string>;
  contact: string; name: string; email: string; company: string; optional: string;
  briefTitle: string; briefEmpty: string; briefLabels: { type: string; needs: string; about: string; timing: string; from: string };
  copy: string; copied: string; copyFailed: string;
  send: string; sending: string; sent: string; sentText: string;
  offline: string; notSent: string; tooMany: string; invalid: string; check: string;
  errors: Record<"type" | "about" | "timing" | "name" | "email", string>;
}

export interface Content {
  dir: "ltr" | "rtl";
  langName: string;
  otherLangName: string;
  meta: Record<PageKey, { title: string; description: string }>;
  common: {
    skip: string; menu: string; mainNav: string; footerNav: string; home: string; breadcrumb: string;
    start: string; footerLine: string; illustrations: string; contact: string; concept: string;
    links: Record<Exclude<PageKey, ServiceKey>, string>;
  };
  home: {
    h1: string; lead: string; see: string;
    stack: {
      label: string; hint: string; turnLeft: string; turnRight: string; closeLayer: string;
      layers: Four<{ name: string; say: string; carries: Three<string> }>;
      ui: { app: string; orders: string; menu: Five<string>; rows: Five<{ id: string; who: string; state: string }>; action: string };
      logic: { paid: string; stock: string; reserve: string; pack: string; ask: string; yes: string; no: string };
      data: { cols: Four<string>; rows: Five<Four<string>> };
      ops: Five<{ name: string; state: string }>;
    };
    servicesTitle: string; servicesLead: string; more: string;
    art: {
      side: Five<string>; stageNames: Four<string>; board: Four<{ id: string; item: string }>;
      phone: { small: string; big: string; status: string; note: string; steps: Three<{ label: string; time: string }> };
      net: Four<string>; kit: { confirm: string; cancel: string; search: string; alerts: string; error: string; glyph: string };
    };
    processTitle: string; processLead: string; get: string; need: string; decision: string; processMore: string;
    demoTitle: string; demoLead: string; demoMore: string;
    demo: { shop: string; phone: string; order: string; item: string; steps: Four<{ shop: string; action: string; title: string; note: string }>; again: string };
    startTitle: string; startLead: string; startPoints: Three<string>;
  };
  servicesPage: {
    h1: string; lead: string; matchTitle: string; matchLead: string;
    matches: { say: string; service: ServiceKey; why: string }[];
    togetherTitle: string; together: string; open: string;
  };
  services: Record<ServiceKey, Service>;
  serviceLabels: { before: string; after: string };
  process: { h1: string; lead: string; stages: Four<Stage>; changeTitle: string; change: Three<{ q: string; a: string }>; nextTitle: string; nextText: string };
  demos: {
    h1: string; lead: string; notice: string;
    items: Three<{ name: string; title: string; text: string; tryIt: string }>;
    orders: OrderDemoText; track: TrackDemoText; flow: FlowDemoText;
    nextTitle: string; nextText: string;
  };
  about: {
    h1: string; lead: string; beliefs: Four<{ title: string; text: string }>;
    decideTitle: string; decideLead: string; decide: Four<{ q: string; a: string }>;
    wontTitle: string; wont: Five<string>;
    nameTitle: string; nameText: string; nextTitle: string; nextText: string;
  };
  startPage: { h1: string; lead: string; form: FormText };
  privacy: { h1: string; lead: string; updated: string; sections: { title: string; text: string[] }[]; askWith: string; askWithout: string };
  notFound: { title: string; text: string; back: string; metaTitle: string };
}
