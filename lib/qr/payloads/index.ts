import { z } from "zod";
import { FIELD_LIMITS, utf8ByteLength } from "../limits";

export type ErrorCorrectionLevel = "L" | "M" | "Q" | "H";

function escapeVCard(value: string): string {
  return value.replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\n/g, "\\n");
}

function foldVCard(value: string): string {
  const lines: string[] = [];
  let buffer = "";
  for (const ch of value) {
    buffer += ch;
    if (utf8ByteLength(buffer) >= 75) {
      lines.push(buffer);
      buffer = "";
    }
  }
  if (buffer) lines.push(buffer);
  return lines.join("\r\n ");
}

function buildVCardLine(name: string, value: string): string {
  return foldVCard(`${name}:${value}`);
}

export const urlPayload = {
  schema: z.object({ url: z.string().min(1, "url.required") }),
  build: (data: { url: string }, ecl: ErrorCorrectionLevel) => {
    void ecl;
    return data.url;
  },
};

export const textPayload = {
  schema: z.object({ text: z.string().min(1, "text.required") }),
  build: (data: { text: string }, ecl: ErrorCorrectionLevel) => {
    void ecl;
    return data.text;
  },
};

export const emailPayload = {
  schema: z.object({
    to: z.string().email("email.invalid"),
    subject: z.string().max(FIELD_LIMITS.emailSubject, "email.subjectTooLong").optional(),
    body: z.string().max(FIELD_LIMITS.emailBody, "email.bodyTooLong").optional(),
  }),
  build: (data: { to: string; subject?: string; body?: string }, ecl: ErrorCorrectionLevel) => {
    void ecl;
    const params = new URLSearchParams();
    if (data.subject) params.set("subject", data.subject);
    if (data.body) params.set("body", data.body);
    const qs = params.toString();
    return `mailto:${data.to}${qs ? `?${qs}` : ""}`;
  },
};

export const phonePayload = {
  schema: z.object({ phone: z.string().regex(/^\+?[0-9]{3,20}$/, "phone.invalid") }),
  build: (data: { phone: string }, ecl: ErrorCorrectionLevel) => {
    void ecl;
    return `tel:${data.phone}`;
  },
};

export const smsPayload = {
  schema: z.object({
    phone: z.string().regex(/^\+?[0-9]{3,20}$/, "phone.invalid"),
    body: z.string().max(FIELD_LIMITS.smsBody, "sms.bodyTooLong").optional(),
  }),
  build: (data: { phone: string; body?: string }, ecl: ErrorCorrectionLevel) => {
    void ecl;
    if (!data.body) return `SMSTO:${data.phone}:`;
    return `SMSTO:${data.phone}:${data.body}`;
  },
};

export const wifiPayload = {
  schema: z.object({
    ssid: z.string().min(1, "wifi.ssidRequired"),
    password: z.string().optional(),
    encryption: z.enum(["WPA", "WEP", "nopass"]).default("WPA"),
    hidden: z.boolean().default(false),
  }),
  build: (
    data: { ssid: string; password?: string; encryption: string; hidden: boolean },
    ecl: ErrorCorrectionLevel,
  ) => {
    void ecl;
    const escape = (v: string) => v.replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/"/g, '\\"').replace(/:/g, "\\:");
    const auth = data.encryption === "nopass" ? "nopass" : data.encryption;
    const pwd = data.password ? `;P:${escape(data.password)}` : "";
    const hidden = data.hidden ? ";H:true" : "";
    return `WIFI:T:${auth};S:${escape(data.ssid)}${pwd}${hidden};`;
  },
};

export const vcardPayload = {
  schema: z
    .object({
      firstName: z.string().max(FIELD_LIMITS.vcardField, "vcard.fieldTooLong").optional(),
      lastName: z.string().max(FIELD_LIMITS.vcardField, "vcard.fieldTooLong").optional(),
      organization: z.string().max(FIELD_LIMITS.vcardField, "vcard.fieldTooLong").optional(),
      phone: z.string().regex(/^\+?[0-9\s()-]{3,20}$/, "phone.invalid").optional(),
      email: z.string().email("email.invalid").optional(),
      url: z.string().url("url.invalid").optional(),
      note: z.string().max(FIELD_LIMITS.vcardNote, "vcard.noteTooLong").optional(),
    })
    .refine((v) => v.firstName || v.lastName || v.organization, "vcard.nameRequired"),
  build: (
    data: {
      firstName?: string;
      lastName?: string;
      organization?: string;
      phone?: string;
      email?: string;
      url?: string;
      note?: string;
    },
    ecl: ErrorCorrectionLevel,
  ) => {
    void ecl;
    const lines: string[] = ["BEGIN:VCARD", "VERSION:3.0"];
    const n = `${escapeVCard(data.lastName ?? "")};${escapeVCard(data.firstName ?? "")};;`;
    lines.push(buildVCardLine("N", n));
    const fn = data.firstName || data.lastName
      ? `${data.firstName ?? ""} ${data.lastName ?? ""}`.trim()
      : data.organization ?? "";
    lines.push(buildVCardLine("FN", escapeVCard(fn)));
    if (data.organization) lines.push(buildVCardLine("ORG", escapeVCard(data.organization)));
    if (data.phone) lines.push(buildVCardLine("TEL", data.phone));
    if (data.email) lines.push(buildVCardLine("EMAIL", data.email));
    if (data.url) lines.push(buildVCardLine("URL", data.url));
    if (data.note) lines.push(buildVCardLine("NOTE", escapeVCard(data.note)));
    lines.push("END:VCARD");
    return lines.join("\r\n");
  },
};

export type PayloadType = "url" | "text" | "email" | "phone" | "sms" | "wifi" | "vcard";

type PayloadEntry = {
  schema: z.ZodTypeAny;
  build: (data: unknown, ecl: ErrorCorrectionLevel) => string;
};

export const PAYLOADS: Record<PayloadType, PayloadEntry> = {
  url: urlPayload as PayloadEntry,
  text: textPayload as PayloadEntry,
  email: emailPayload as PayloadEntry,
  phone: phonePayload as PayloadEntry,
  sms: smsPayload as PayloadEntry,
  wifi: wifiPayload as PayloadEntry,
  vcard: vcardPayload as PayloadEntry,
};

export function buildPayload(type: PayloadType, data: unknown, ecl: ErrorCorrectionLevel): { ok: true; data: string } | { ok: false; error: string } {
  const entry = PAYLOADS[type];
  if (!entry) return { ok: false, error: "type.invalid" };
  const result = entry.schema.safeParse(data);
  if (!result.success) {
    const first = result.error.issues[0];
    return { ok: false, error: first?.message ?? "validation.failed" };
  }
  const payload = entry.build(result.data, ecl);
  return { ok: true, data: payload };
}
