# 07 — QR Payload Formats

## Overview

QR codes encode **data** — not just URLs. Each QR type has a specific format:
- **URL**: `https://example.com`
- **Text**: `Hello, world!`
- **Email**: `mailto:user@example.com?subject=Hi&body=Hello`
- **Phone**: `tel:+1234567890`
- **SMS**: `SMSTO:+1234567890:Hello`
- **WiFi**: `WIFI:T:WPA;S:MyNetwork;P:MyPassword;;`
- **vCard**: `BEGIN:VCARD\nVERSION:3.0\nN:Doe;John;;\nFN:John Doe\nEND:VCARD`

**Key file**: `lib/qr/payloads/index.ts`

---

## Payload Types

### 1. URL

**Format**: Plain URL

```
https://example.com
```

**Schema**:
```ts
z.object({ url: z.string().min(1, "url.required") })
```

**Build**:
```ts
build: (data) => data.url
```

**Notes**:
- Simplest payload — just the URL
- Must start with `http://` or `https://` (validated)
- No `javascript:`, `data:`, `file:` (security risk)

---

### 2. Text

**Format**: Plain text

```
Hello, world!
```

**Schema**:
```ts
z.object({ text: z.string().min(1, "text.required") })
```

**Build**:
```ts
build: (data) => data.text
```

**Notes**:
- Any text (UTF-8 supported)
- Arabic, emoji, special characters work
- Max length depends on QR version and error correction

---

### 3. Email

**Format**: `mailto:` URI

```
mailto:user@example.com?subject=Hi&body=Hello
```

**Schema**:
```ts
z.object({
  to: z.string().email("email.invalid"),
  subject: z.string().max(FIELD_LIMITS.emailSubject, "email.subjectTooLong").optional(),
  body: z.string().max(FIELD_LIMITS.emailBody, "email.bodyTooLong").optional(),
})
```

**Build**:
```ts
build: (data) => {
  const params = new URLSearchParams();
  if (data.subject) params.set("subject", data.subject);
  if (data.body) params.set("body", data.body);
  const qs = params.toString();
  return `mailto:${data.to}${qs ? `?${qs}` : ""}`;
}
```

**Notes**:
- `to` is required, `subject` and `body` are optional
- Uses `URLSearchParams` for proper encoding
- Example: `mailto:user@example.com?subject=Hello&body=World`

**Example**:
```
Input:
  to: "user@example.com"
  subject: "Meeting"
  body: "Let's meet at 3pm"

Output:
  mailto:user@example.com?subject=Meeting&body=Let%27s%20meet%20at%203pm
```

---

### 4. Phone

**Format**: `tel:` URI

```
tel:+1234567890
```

**Schema**:
```ts
z.object({ phone: z.string().regex(/^\+?[0-9]{3,20}$/, "phone.invalid") })
```

**Build**:
```ts
build: (data) => `tel:${data.phone}`
```

**Notes**:
- Phone number must be 3-20 digits
- Optional `+` prefix (international format)
- No spaces, dashes, or parentheses (stripped by regex)

**Example**:
```
Input:
  phone: "+1234567890"

Output:
  tel:+1234567890
```

---

### 5. SMS

**Format**: `SMSTO:` URI

```
SMSTO:+1234567890:Hello
```

**Schema**:
```ts
z.object({
  phone: z.string().regex(/^\+?[0-9]{3,20}$/, "phone.invalid"),
  body: z.string().max(FIELD_LIMITS.smsBody, "sms.bodyTooLong").optional(),
})
```

**Build**:
```ts
build: (data) => {
  if (!data.body) return `SMSTO:${data.phone}:`;
  return `SMSTO:${data.phone}:${data.body}`;
}
```

**Notes**:
- `phone` is required, `body` is optional
- Format: `SMSTO:<phone>:<body>`
- Body can contain spaces, special characters

**Example**:
```
Input:
  phone: "+1234567890"
  body: "Hello, world!"

Output:
  SMSTO:+1234567890:Hello, world!
```

---

### 6. WiFi

**Format**: `WIFI:` URI

```
WIFI:T:WPA;S:MyNetwork;P:MyPassword;;
```

**Schema**:
```ts
z.object({
  ssid: z.string().min(1, "wifi.ssidRequired"),
  password: z.string().optional(),
  encryption: z.enum(["WPA", "WEP", "nopass"]).default("WPA"),
  hidden: z.boolean().default(false),
})
```

**Build**:
```ts
build: (data) => {
  const escape = (v: string) => v.replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/"/g, '\\"').replace(/:/g, "\\:");
  const auth = data.encryption === "nopass" ? "nopass" : data.encryption;
  const pwd = data.password ? `;P:${escape(data.password)}` : "";
  const hidden = data.hidden ? ";H:true" : "";
  return `WIFI:T:${auth};S:${escape(data.ssid)}${pwd}${hidden};`;
}
```

**Notes**:
- `ssid` (network name) is required
- `password` is optional (not needed for open networks)
- `encryption`: WPA, WEP, or nopass
- `hidden`: true if network is hidden
- **Escaping**: Special characters (`;`, `,`, `"`, `:`, `\`) must be escaped

**Example**:
```
Input:
  ssid: "My Network"
  password: "MyPassword123"
  encryption: "WPA"
  hidden: false

Output:
  WIFI:T:WPA;S:My Network;P:MyPassword123;;
```

**Escaping Example**:
```
Input:
  ssid: "My;Network"
  password: "Pass:word"

Output:
  WIFI:T:WPA;S:My\;Network;P:Pass\:word;;
```

---

### 7. vCard

**Format**: vCard 3.0

```
BEGIN:VCARD
VERSION:3.0
N:Doe;John;;;
FN:John Doe
ORG:Acme Inc
TEL:+1234567890
EMAIL:john@example.com
URL:https://example.com
NOTE:Software Engineer
END:VCARD
```

**Schema**:
```ts
z.object({
  firstName: z.string().max(FIELD_LIMITS.vcardField, "vcard.fieldTooLong").optional(),
  lastName: z.string().max(FIELD_LIMITS.vcardField, "vcard.fieldTooLong").optional(),
  organization: z.string().max(FIELD_LIMITS.vcardField, "vcard.fieldTooLong").optional(),
  phone: z.string().regex(/^\+?[0-9\s()-]{3,20}$/, "phone.invalid").optional(),
  email: z.string().email("email.invalid").optional(),
  url: z.string().url("url.invalid").optional(),
  note: z.string().max(FIELD_LIMITS.vcardNote, "vcard.noteTooLong").optional(),
}).refine((v) => v.firstName || v.lastName || v.organization, "vcard.nameRequired")
```

**Build**:
```ts
build: (data) => {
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
}
```

**Notes**:
- **vCard 3.0**: Standard format for contact cards
- **Required**: At least one of `firstName`, `lastName`, or `organization`
- **Optional**: phone, email, url, note
- **Escaping**: Special characters (`\`, `,`, `;`, newlines) must be escaped
- **Line folding**: Long lines are folded at 75 bytes (RFC 2425)

**Example**:
```
Input:
  firstName: "John"
  lastName: "Doe"
  organization: "Acme Inc"
  phone: "+1234567890"
  email: "john@example.com"
  url: "https://example.com"
  note: "Software Engineer"

Output:
  BEGIN:VCARD
  VERSION:3.0
  N:Doe;John;;;
  FN:John Doe
  ORG:Acme Inc
  TEL:+1234567890
  EMAIL:john@example.com
  URL:https://example.com
  NOTE:Software Engineer
  END:VCARD
```

---

## Escaping Functions

### WiFi Escaping

```ts
function escapeWifi(value: string): string {
  return value
    .replace(/\\/g, "\\\\")  // \ → \\
    .replace(/;/g, "\\;")    // ; → \;
    .replace(/,/g, "\\,")    // , → \,
    .replace(/"/g, '\\"')    // " → \"
    .replace(/:/g, "\\:");   // : → \:
}
```

**Why**: WiFi format uses `;` and `:` as delimiters. Special characters must be escaped to avoid parsing errors.

### vCard Escaping

```ts
function escapeVCard(value: string): string {
  return value
    .replace(/\\/g, "\\\\")  // \ → \\
    .replace(/;/g, "\\;")    // ; → \;
    .replace(/,/g, "\\,")    // , → \,
    .replace(/\n/g, "\\n");  // newline → \n
}
```

**Why**: vCard format uses `;` and `,` as delimiters. Newlines must be escaped as `\n`.

### vCard Line Folding

```ts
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
```

**Why**: RFC 2425 requires lines to be folded at 75 bytes. Continuation lines start with a space.

**Example**:
```
Input:
  NOTE:This is a very long note that exceeds 75 bytes and needs to be folded

Output:
  NOTE:This is a very long note that exceeds 75 bytes and needs to be
   folded
```

---

## Validation

### Zod Schemas

Each payload has a Zod schema for validation:

```ts
const urlSchema = z.object({
  url: z.string().min(1, "url.required"),
});
```

**Key features**:
- **Type-safe**: TypeScript infers types from schema
- **Error messages**: Custom error messages per field
- **Composable**: `.refine()`, `.transform()`, `.optional()`

### buildPayload Function

```ts
export function buildPayload(
  type: PayloadType,
  data: unknown,
  ecl: ErrorCorrectionLevel
): { ok: true; data: string } | { ok: false; error: string } {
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
```

**Key features**:
- **Type-safe**: Returns `{ ok: true, data }` or `{ ok: false, error }`
- **Validation**: Uses Zod `safeParse` (no exceptions)
- **Error handling**: Returns first validation error

**Example**:
```ts
const result = buildPayload("url", { url: "https://example.com" }, "M");
if (result.ok) {
  console.log(result.data); // "https://example.com"
} else {
  console.error(result.error); // "url.required"
}
```

---

## Field Limits

```ts
// lib/qr/limits.ts
export const FIELD_LIMITS = {
  emailSubject: 100,
  emailBody: 500,
  smsBody: 500,
  vcardField: 100,
  vcardNote: 500,
};

export function utf8ByteLength(value: string): number {
  return new TextEncoder().encode(value).length;
}
```

**Why**: Prevents QR codes from becoming too large (unscannable).

**UTF-8 byte length**: Arabic characters are 2 bytes, emoji are 4 bytes.

---

## Error Correction Levels

| Level | Recovery | Capacity | Use Case |
|-------|----------|----------|----------|
| L | 7% | 100% | Clean environments (print) |
| M | 15% | 85% | General purpose (default) |
| Q | 25% | 70% | Noisy environments (outdoor) |
| H | 30% | 55% | Logo overlay (required) |

**Why it matters**:
- Higher error correction = more redundancy = larger QR code
- Logo requires H level (30% recovery)
- Default is M (15% recovery, good balance)

---

## Testing

### Unit Tests

```ts
// lib/qr/payloads/index.test.ts
import { describe, expect, it } from "vitest";
import { buildPayload } from "./index";

describe("buildPayload", () => {
  it("builds URL payload", () => {
    const result = buildPayload("url", { url: "https://example.com" }, "M");
    expect(result).toEqual({ ok: true, data: "https://example.com" });
  });

  it("builds email payload", () => {
    const result = buildPayload("email", {
      to: "user@example.com",
      subject: "Hi",
      body: "Hello",
    }, "M");
    expect(result.ok).toBe(true);
    expect(result.data).toBe("mailto:user@example.com?subject=Hi&body=Hello");
  });

  it("builds WiFi payload", () => {
    const result = buildPayload("wifi", {
      ssid: "MyNetwork",
      password: "MyPassword",
      encryption: "WPA",
      hidden: false,
    }, "M");
    expect(result.ok).toBe(true);
    expect(result.data).toBe("WIFI:T:WPA;S:MyNetwork;P:MyPassword;;");
  });

  it("builds vCard payload", () => {
    const result = buildPayload("vcard", {
      firstName: "John",
      lastName: "Doe",
      phone: "+1234567890",
    }, "M");
    expect(result.ok).toBe(true);
    expect(result.data).toContain("BEGIN:VCARD");
    expect(result.data).toContain("FN:John Doe");
    expect(result.data).toContain("TEL:+1234567890");
    expect(result.data).toContain("END:VCARD");
  });

  it("returns error for invalid URL", () => {
    const result = buildPayload("url", { url: "" }, "M");
    expect(result).toEqual({ ok: false, error: "url.required" });
  });

  it("returns error for invalid email", () => {
    const result = buildPayload("email", { to: "invalid" }, "M");
    expect(result).toEqual({ ok: false, error: "email.invalid" });
  });
});
```

---

## Common Pitfalls

### 1. Forgetting to Escape

**Bad**:
```ts
`WIFI:T:WPA;S:My;Network;P:Pass:word;;`
```

**Good**:
```ts
`WIFI:T:WPA;S:My\;Network;P:Pass\:word;;`
```

### 2. Missing Required Fields

**Bad**:
```ts
// vCard without name or organization
buildPayload("vcard", { phone: "+1234567890" }, "M");
// Error: "vcard.nameRequired"
```

**Good**:
```ts
buildPayload("vcard", { firstName: "John", phone: "+1234567890" }, "M");
```

### 3. Using Wrong Protocol

**Bad**:
```ts
// Using http instead of tel
`http:+1234567890`
```

**Good**:
```ts
`tel:+1234567890`
```

### 4. Not Handling UTF-8

**Bad**:
```ts
// Assuming 1 char = 1 byte
const length = text.length; // Wrong for Arabic/emoji
```

**Good**:
```ts
const length = utf8ByteLength(text); // Correct
```

---

## Future Enhancements

### 1. More Payload Types

- **WhatsApp**: `https://wa.me/1234567890?text=Hello`
- **Twitter**: `https://twitter.com/intent/tweet?text=Hello`
- **Bitcoin**: `bitcoin:1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa`
- **Event**: `BEGIN:VEVENT\nSUMMARY:Meeting\nDTSTART:20240101T120000Z\nEND:VEVENT`

### 2. Custom Payloads

```tsx
<input
  type="text"
  placeholder="Custom payload"
  onChange={(e) => setCustomPayload(e.target.value)}
/>
```

**Feature**: Let users enter any payload (advanced mode).

### 3. Payload Validation Warnings

```tsx
if (payload.length > 1000) {
  return <Warning>Payload is very long — QR code may be hard to scan</Warning>;
}
```

**Feature**: Warn users when payload exceeds recommended length.

---

**Next**: [08-database.md](./08-database.md) — Neon Postgres + Drizzle ORM
