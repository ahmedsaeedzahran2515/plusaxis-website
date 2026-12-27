/** The project brief: shared by the form in the browser and the function on the server. */
export const typeKeys = ["web", "mobile", "custom", "store", "integration", "design", "support", "unsure"] as const;
export const needKeys = ["admin", "payments", "notifications", "bilingual", "reports", "existing"] as const;
export const timingKeys = ["soon", "quarter", "later", "exploring"] as const;
export type TypeKey = (typeof typeKeys)[number];
export type NeedKey = (typeof needKeys)[number];
export type TimingKey = (typeof timingKeys)[number];
export type ErrorField = "type" | "about" | "timing" | "name" | "email";

export interface Brief {
  type: TypeKey | "";
  needs: NeedKey[];
  about: string;
  timing: TimingKey | "";
  name: string;
  email: string;
  phone: string;
  company: string;
}
export const limits = { about: 2000, name: 100, email: 254, phone: 40, company: 120 } as const;

const line = (v: unknown, max: number) => (typeof v === "string" ? v.replace(/[\u0000-\u001f\u007f]+/g, " ").trim().slice(0, max) : "");

/** Turns unknown input into a Brief. Anything unexpected becomes empty and then fails validation. */
export function readBrief(input: unknown): Brief {
  const o = (input && typeof input === "object" ? input : {}) as Record<string, unknown>;
  const pick = <T extends string>(keys: readonly T[], v: unknown): T | "" => (keys.includes(v as T) ? (v as T) : "");
  return {
    type: pick(typeKeys, o.type),
    needs: Array.isArray(o.needs) ? needKeys.filter((k) => (o.needs as unknown[]).includes(k)) : [],
    about: typeof o.about === "string" ? o.about.replace(/[\u0000-\u0009\u000b-\u001f\u007f]+/g, " ").trim().slice(0, limits.about) : "",
    timing: pick(timingKeys, o.timing),
    name: line(o.name, limits.name),
    email: line(o.email, limits.email),
    phone: line(o.phone, limits.phone),
    company: line(o.company, limits.company),
  };
}

export function validateBrief(b: Brief): ErrorField[] {
  const errors: ErrorField[] = [];
  if (!b.type) errors.push("type");
  if (b.about.trim().length < 10) errors.push("about");
  if (!b.timing) errors.push("timing");
  if (!b.name.trim()) errors.push("name");
  if (!/^[^\s@<>",;]+@[^\s@<>",;]+\.[^\s@<>",;.]{2,}$/.test(b.email.trim())) errors.push("email");
  return errors;
}
