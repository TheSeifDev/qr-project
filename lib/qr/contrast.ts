export type ContrastResult =
  | { ok: true; ratio: number }
  | { ok: false; ratio: number; reason: "low-contrast" | "foreground-lighter" };

const HEX = /^#?([0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/i;

export function parseHexColor(value: string): { r: number; g: number; b: number } | null {
  const match = HEX.exec(value.trim());
  if (!match) return null;
  let hex = match[1].toLowerCase();
  if (hex.length === 3) hex = hex.split("").map((c) => c + c).join("");
  const r = parseInt(hex.slice(0, 2), 16);
  const g = parseInt(hex.slice(2, 4), 16);
  const b = parseInt(hex.slice(4, 6), 16);
  return { r, g, b };
}

function channel(c: number): number {
  const s = c / 255;
  return s <= 0.04045 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
}

export function relativeLuminance(color: { r: number; g: number; b: number }): number {
  return 0.2126 * channel(color.r) + 0.7152 * channel(color.g) + 0.0722 * channel(color.b);
}

export function contrastRatio(a: { r: number; g: number; b: number }, b: { r: number; g: number; b: number }): number {
  const la = relativeLuminance(a);
  const lb = relativeLuminance(b);
  const [light, dark] = la >= lb ? [la, lb] : [lb, la];
  return (light + 0.05) / (dark + 0.05);
}

export function checkContrast(foreground: string, background: string): ContrastResult {
  const fg = parseHexColor(foreground);
  const bg = parseHexColor(background);
  if (!fg || !bg) return { ok: true, ratio: 0 };
  const ratio = contrastRatio(fg, bg);
  const fgLum = relativeLuminance(fg);
  const bgLum = relativeLuminance(bg);
  if (fgLum > bgLum) return { ok: false, ratio, reason: "foreground-lighter" };
  if (ratio < 4) return { ok: false, ratio, reason: "low-contrast" };
  return { ok: true, ratio };
}
