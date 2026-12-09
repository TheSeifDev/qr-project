import { ALLOWED_LOGO_TYPES, MAX_LOGO_BYTES } from "./limits";

export type LogoError = "tooLarge" | "invalidType" | "readFailed";

export function validateLogoFile(file: File): LogoError | null {
  if (!ALLOWED_LOGO_TYPES.includes(file.type as (typeof ALLOWED_LOGO_TYPES)[number])) return "invalidType";
  if (file.size > MAX_LOGO_BYTES) return "tooLarge";
  return null;
}

export function readLogoAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = () => reject(new Error("readFailed"));
    reader.readAsDataURL(file);
  });
}

export function sanitizeFilename(name: string): string {
  return name.toLowerCase().replace(/[^a-z0-9_-]+/g, "-").replace(/^-+|-+$/g, "") || "qr-code";
}
