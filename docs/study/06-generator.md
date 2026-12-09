# 06 — QR Generator Component

## Overview

The Generator is the core feature of QR Studio. It's a **client-side component** that lets users:
1. Choose a QR type (URL, Text, Email, Phone, SMS, WiFi, vCard)
2. Fill in the data
3. Customize style (colors, dot style, corner style, logo)
4. See live preview
5. Download as PNG, SVG, or WebP

**Key files**:
- `components/generator/Generator.tsx` — main form (7 types)
- `components/generator/useQrCodeStyling.ts` — QR rendering hook
- `components/generator/DownloadBar.tsx` — download buttons
- `lib/qr/payloads/index.ts` — payload builders

---

## Component Structure

```tsx
<Generator dict={dict.generator}>
  <h2>{dict.title}</h2>
  
  <div className="grid lg:grid-cols-[1fr_400px]">
    {/* Left: Form */}
    <div>
      <TypeTabs /> {/* URL, Text, Email, etc. */}
      <FormFields /> {/* Type-specific inputs */}
      <StylePanel /> {/* Colors, dot style, corner style */}
    </div>
    
    {/* Right: Preview */}
    <div>
      <QrPreview /> {/* Live QR code */}
      <DownloadBar /> {/* PNG, SVG, WebP buttons */}
    </div>
  </div>
</Generator>
```

---

## State Management

### Form State

```tsx
type FormData = {
  url: string;
  text: string;
  emailTo: string;
  emailSubject: string;
  emailBody: string;
  phone: string;
  smsBody: string;
  wifiSsid: string;
  wifiPassword: string;
  wifiEncryption: "WPA" | "WEP" | "nopass";
  wifiHidden: boolean;
  vcardFirstName: string;
  vcardLastName: string;
  vcardOrg: string;
  vcardPhone: string;
  vcardEmail: string;
  vcardUrl: string;
  vcardNote: string;
};

const [type, setType] = useState<PayloadType>("url");
const [data, setData] = useState<FormData>(initialData);
const [fgColor, setFgColor] = useState("#000000");
const [bgColor, setBgColor] = useState("#ffffff");
```

**Why local state**:
- No need for global state (Zustand, Redux)
- Form data only used in this component
- Simpler code (no context providers)

### QR Data (Memoized)

```tsx
const qrData = useMemo(() => {
  const result = buildPayload(type, getPayloadData(type, data), "M");
  return result.ok ? result.data : "https://example.com";
}, [type, data]);
```

**Why `useMemo`**:
- Avoid rebuilding payload on every render
- Only rebuild when `type` or `data` changes
- Performance optimization (payload building is fast but not free)

**Fallback**: If validation fails, use `"https://example.com"` (prevents empty QR).

---

## Type Tabs

```tsx
<div className="flex flex-wrap gap-2 border-b-2 border-ink pb-2">
  {(Object.keys(dict.types) as PayloadType[]).map((t) => (
    <button
      key={t}
      onClick={() => setType(t)}
      className={`rounded-lg border-2 border-ink px-4 py-2 font-bold uppercase transition-colors ${
        type === t ? "bg-ink text-paper" : "bg-paper text-ink hover:bg-ink/10"
      }`}
    >
      {dict.types[t]}
    </button>
  ))}
</div>
```

**Key features**:
- Dynamic from `dict.types` (i18n-ready)
- Active state: `bg-ink text-paper`
- Inactive state: `bg-paper text-ink`
- Hover effect: `hover:bg-ink/10`

---

## Form Fields

### Conditional Rendering

```tsx
{type === "url" && (
  <Field label={dict.fields.url}>
    <input
      type="url"
      value={data.url}
      onChange={(e) => updateField("url", e.target.value)}
      placeholder="https://example.com"
      className="w-full rounded-lg border-2 border-ink bg-white px-4 py-2 focus:outline-none focus:ring-2 focus:ring-mint"
    />
  </Field>
)}

{type === "text" && (
  <Field label={dict.fields.text}>
    <textarea
      value={data.text}
      onChange={(e) => updateField("text", e.target.value)}
      placeholder="Enter your text"
      rows={4}
      className="w-full rounded-lg border-2 border-ink bg-white px-4 py-2 focus:outline-none focus:ring-2 focus:ring-mint"
    />
  </Field>
)}

{type === "email" && (
  <>
    <Field label={dict.fields.to}>
      <input type="email" value={data.emailTo} ... />
    </Field>
    <Field label={dict.fields.subject}>
      <input type="text" value={data.emailSubject} ... />
    </Field>
    <Field label={dict.fields.body}>
      <textarea value={data.emailBody} rows={3} ... />
    </Field>
  </>
)}
```

**Pattern**: Each type has its own form fields, rendered conditionally.

### Field Helper Component

```tsx
function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block space-y-2">
      <span className="font-bold uppercase tracking-wide text-ink">{label}</span>
      {children}
    </label>
  );
}
```

**Why**: Consistent label styling across all fields.

---

## Style Panel

```tsx
<div className="rounded-3xl border-3 border-ink bg-paper p-6 shadow-brutal">
  <h3 className="mb-4 text-xl font-bold">{dict.style.title}</h3>
  <div className="grid gap-4 sm:grid-cols-2">
    <Field label={dict.style.foreground}>
      <input
        type="color"
        value={fgColor}
        onChange={(e) => setFgColor(e.target.value)}
        className="h-12 w-full rounded-lg border-2 border-ink"
      />
    </Field>
    <Field label={dict.style.background}>
      <input
        type="color"
        value={bgColor}
        onChange={(e) => setBgColor(e.target.value)}
        className="h-12 w-full rounded-lg border-2 border-ink"
      />
    </Field>
    {/* Dot style, corner style, size, margin, ECL, logo */}
  </div>
</div>
```

**Features**:
- Color pickers (foreground, background)
- Dot style (rounded, square, dots, etc.)
- Corner style (square, rounded, circle)
- Size slider (200-500px)
- Margin slider (0-50px)
- Error correction level (L, M, Q, H)
- Logo upload (planned)

---

## QR Preview

### useQrCodeStyling Hook

```tsx
export function useQrCodeStyling(options: UseQrCodeStylingOptions = {}) {
  const qrRef = useRef<HTMLDivElement>(null);
  const instanceRef = useRef<QRCodeStyling | null>(null);

  useEffect(() => {
    if (!qrRef.current) return;

    // Clear previous QR
    qrRef.current.innerHTML = "";

    const qr = new QRCodeStyling({
      width: 300,
      height: 300,
      type: "svg",
      data: options.data || "https://example.com",
      dotsOptions: { color: options.fgColor || "#000000", type: "rounded" },
      backgroundOptions: { color: options.bgColor || "#ffffff" },
    });

    qr.append(qrRef.current);
    instanceRef.current = qr;

    return () => {
      qrRef.current?.querySelector("svg")?.remove();
    };
  }, [options.data, options.fgColor, options.bgColor]);

  const download = (format: "png" | "svg" | "webp") => {
    instanceRef.current?.download({ name: "qr-code", extension: format });
  };

  return { qrRef, download };
}
```

**Key features**:
- **SVG rendering**: Scalable, small file size
- **Cleanup**: Remove previous QR before appending new one
- **Reactivity**: Re-render when `data`, `fgColor`, or `bgColor` changes
- **Download**: PNG, SVG, WebP formats

**Why `innerHTML = ""`**:
- Prevents stacking multiple SVGs
- Clean slate for each render

**Why cleanup in return**:
- Prevents memory leaks
- Removes SVG when component unmounts

---

## Download Bar

```tsx
export function DownloadBar({ download }: { download: (format: "png" | "svg" | "webp") => void }) {
  return (
    <div className="flex gap-4">
      <button
        onClick={() => download("png")}
        className="flex-1 rounded-2xl border-3 border-ink bg-mint px-6 py-3 font-bold uppercase shadow-brutal transition-transform hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none"
      >
        PNG
      </button>
      <button
        onClick={() => download("svg")}
        className="flex-1 rounded-2xl border-3 border-ink bg-orange px-6 py-3 font-bold uppercase shadow-brutal transition-transform hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none"
      >
        SVG
      </button>
      <button
        onClick={() => download("webp")}
        className="flex-1 rounded-2xl border-3 border-ink bg-pink px-6 py-3 font-bold uppercase shadow-brutal transition-transform hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none"
      >
        WebP
      </button>
    </div>
  );
}
```

**Design**:
- Three buttons (PNG, SVG, WebP)
- Neo-brutalist style (hard shadows, thick borders)
- Hover effect: Shadow disappears, button "presses down"

---

## Payload Building

### buildPayload Function

```tsx
// lib/qr/payloads/index.ts
export function buildPayload(
  type: PayloadType,
  data: unknown,
  ecl: ErrorCorrectionLevel
): { ok: true; data: string } | { ok: false; error: string } {
  const payload = PAYLOADS[type];
  if (!payload) return { ok: false, error: "type.invalid" };

  const result = payload.schema.safeParse(data);
  if (!result.success) return { ok: false, error: "validation.failed" };

  return { ok: true, data: payload.build(result.data, ecl) };
}
```

**Key features**:
- **Type-safe**: TypeScript ensures correct data structure
- **Validation**: Zod schemas validate input
- **Error handling**: Returns `{ ok: false, error }` on failure
- **Pure function**: No side effects, easy to test

### Payload Types

```tsx
export const PAYLOADS: Record<PayloadType, PayloadConfig> = {
  url: urlPayload,
  text: textPayload,
  email: emailPayload,
  phone: phonePayload,
  sms: smsPayload,
  wifi: wifiPayload,
  vcard: vcardPayload,
};
```

Each payload has:
- **Schema**: Zod validation
- **Build function**: Converts data to QR string

### Example: URL Payload

```tsx
// lib/qr/payloads/url.ts
import { z } from "zod";

const urlSchema = z.object({
  url: z.string().url("url.invalid"),
});

export const urlPayload = {
  schema: urlSchema,
  build: (data: z.infer<typeof urlSchema>) => data.url,
};
```

### Example: WiFi Payload

```tsx
// lib/qr/payloads/wifi.ts
import { z } from "zod";

const wifiSchema = z.object({
  ssid: z.string().min(1, "wifi.ssidRequired"),
  password: z.string().optional(),
  encryption: z.enum(["WPA", "WEP", "nopass"]),
  hidden: z.boolean().optional(),
});

export const wifiPayload = {
  schema: wifiSchema,
  build: (data: z.infer<typeof wifiSchema>) => {
    const parts = [`T:${data.encryption}`, `S:${escapeWifi(data.ssid)}`];
    if (data.password) parts.push(`P:${escapeWifi(data.password)}`);
    if (data.hidden) parts.push("H:true");
    return `WIFI:${parts.join(";")};`;
  },
};

function escapeWifi(value: string): string {
  return value.replace(/([\\;,:"])/g, "\\$1");
}
```

**Key features**:
- **Escaping**: Special characters (`;`, `:`, `,`, `"`) are escaped
- **Optional fields**: Password, hidden network
- **Format**: `WIFI:T:WPA;S:MyNetwork;P:MyPassword;;`

### Example: vCard Payload

```tsx
// lib/qr/payloads/vcard.ts
import { z } from "zod";

const vcardSchema = z.object({
  firstName: z.string().optional(),
  lastName: z.string().optional(),
  org: z.string().optional(),
  phone: z.string().optional(),
  email: z.string().email().optional(),
  url: z.string().url().optional(),
  note: z.string().optional(),
});

export const vcardPayload = {
  schema: vcardSchema,
  build: (data: z.infer<typeof vcardSchema>) => {
    const lines = [
      "BEGIN:VCARD",
      "VERSION:3.0",
      `N:${escapeVcard(data.lastName || "")};${escapeVcard(data.firstName || "")};;;`,
      `FN:${escapeVcard(data.firstName || "")} ${escapeVcard(data.lastName || "")}`.trim(),
    ];
    if (data.org) lines.push(`ORG:${escapeVcard(data.org)}`);
    if (data.phone) lines.push(`TEL:${escapeVcard(data.phone)}`);
    if (data.email) lines.push(`EMAIL:${escapeVcard(data.email)}`);
    if (data.url) lines.push(`URL:${escapeVcard(data.url)}`);
    if (data.note) lines.push(`NOTE:${escapeVcard(data.note)}`);
    lines.push("END:VCARD");
    return lines.join("\r\n");
  },
};

function escapeVcard(value: string): string {
  return value.replace(/([\\,;])/g, "\\$1").replace(/\r?\n/g, "\\n");
}
```

**Key features**:
- **vCard 3.0 format**: Standard for contact cards
- **Escaping**: Special characters (`\`, `,`, `;`, newlines) are escaped
- **Line folding**: Long lines are folded (not implemented yet)
- **Optional fields**: Only include fields that have values

---

## Validation

### Client-Side Validation

**Zod schemas** validate input before building payload:

```tsx
const result = buildPayload(type, getPayloadData(type, data), "M");
if (!result.ok) {
  // Show error message
  console.error(result.error);
}
```

**Example errors**:
- `url.invalid` — invalid URL format
- `wifi.ssidRequired` — WiFi network name is required
- `vcard.nameRequired` — vCard must have name or organization

### Server-Side Validation

**API routes** re-validate input (never trust client):

```tsx
// app/api/qr/route.ts
const createSchema = z.object({
  type: z.enum(["url", "text", "email", "phone", "sms", "wifi", "vcard"]),
  targetUrl: z.string().url(),
  config: z.record(z.string(), z.unknown()).default({}),
});

const parsed = createSchema.safeParse(await request.json());
if (!parsed.success) {
  return Response.json({ error: "validation.failed" }, { status: 400 });
}
```

---

## Accessibility

### Keyboard Navigation

- **Tab order**: Type tabs → form fields → style panel → download buttons
- **Focus indicators**: `focus:ring-2 focus:ring-mint`
- **Enter/Space**: Activate buttons

### Screen Readers

- **Labels**: Every input has a `<label>` with `htmlFor`
- **ARIA**: `aria-label` for icon-only buttons
- **Live regions**: `aria-live="polite"` for QR preview updates (planned)

### Color Contrast

- **Foreground/Background**: User can pick any colors
- **Warning**: Show warning if contrast is too low (planned)
- **Default**: Black on white (WCAG AAA)

---

## Performance

### Optimizations

1. **useMemo**: Avoid rebuilding payload on every render
2. **SVG rendering**: Smaller file size than canvas
3. **Debounced updates**: Only update QR when user stops typing (planned)
4. **Lazy loading**: Load QR library only when needed (already tree-shaken)

### Bundle Size

| Package | Size (gzipped) |
|---------|---------------|
| qr-code-styling | ~50KB |
| zod | ~10KB |
| **Total** | **~60KB** |

**Note**: Only loaded when Generator component is rendered (code splitting).

---

## Testing

### Unit Tests (Planned)

```tsx
// components/generator/Generator.test.tsx
import { render, screen, fireEvent } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Generator } from "./Generator";

describe("Generator", () => {
  it("renders type tabs", () => {
    render(<Generator dict={mockDict} />);
    expect(screen.getByText("URL")).toBeInTheDocument();
    expect(screen.getByText("Text")).toBeInTheDocument();
  });

  it("switches type on tab click", () => {
    render(<Generator dict={mockDict} />);
    fireEvent.click(screen.getByText("Text"));
    expect(screen.getByPlaceholderText("Enter your text")).toBeInTheDocument();
  });

  it("updates QR preview on input change", () => {
    render(<Generator dict={mockDict} />);
    fireEvent.change(screen.getByPlaceholderText("https://example.com"), {
      target: { value: "https://google.com" },
    });
    // Check QR preview updated (mock QRCodeStyling)
  });
});
```

### E2E Tests (Planned)

```tsx
// tests/e2e/generator.spec.ts
import { test, expect } from "@playwright/test";

test("creates QR code from URL", async ({ page }) => {
  await page.goto("/en");
  await page.fill('input[placeholder="https://example.com"]', "https://google.com");
  await page.click('button:has-text("PNG")');
  // Check download started
});
```

---

## Future Enhancements

### 1. Logo Upload

```tsx
<input
  type="file"
  accept="image/*"
  onChange={(e) => {
    const file = e.target.files?.[0];
    if (file) setLogo(URL.createObjectURL(file));
  }}
/>
```

**Challenge**: Logo reduces QR capacity → need higher error correction (H).

### 2. Contrast Warning

```tsx
const contrast = getContrastRatio(fgColor, bgColor);
if (contrast < 4.5) {
  return <Warning>Low contrast — may be hard to scan</Warning>;
}
```

**Implementation**: `lib/qr/contrast.ts` (WCAG formula).

### 3. Templates

```tsx
const templates = [
  { name: "Business Card", type: "vcard", config: { ... } },
  { name: "WiFi", type: "wifi", config: { ... } },
];
```

**Feature**: Pre-filled forms for common use cases.

### 4. Bulk Generation

```tsx
<input
  type="file"
  accept=".csv"
  onChange={(e) => {
    const file = e.target.files?.[0];
    if (file) parseCsv(file).then(generateQrCodes);
  }}
/>
```

**Feature**: Upload CSV → generate multiple QR codes → download ZIP.

---

**Next**: [07-payloads.md](./07-payloads.md) — deep dive into QR payload formats
