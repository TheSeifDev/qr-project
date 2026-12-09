import type { ErrorCorrectionLevel } from "qr-code-styling";

export const QR_BYTE_CAPACITY: Record<ErrorCorrectionLevel, number> = {
  L: 2953,
  M: 2331,
  Q: 1663,
  H: 1273,
};

export const LOGO_FORCES_ECL: ErrorCorrectionLevel = "H";
export const MAX_LOGO_IMAGE_SIZE = 0.3;
export const MAX_LOGO_BYTES = 1_048_576;
export const ALLOWED_LOGO_TYPES = [
  "image/png",
  "image/jpeg",
  "image/svg+xml",
  "image/webp",
] as const;

export const FIELD_LIMITS = {
  url: 2048,
  text: 1500,
  emailSubject: 200,
  emailBody: 1000,
  phone: 20,
  smsBody: 500,
  wifiSsid: 64,
  wifiPassword: 64,
  vcardField: 200,
  vcardNote: 500,
} as const;

export function utf8ByteLength(value: string): number {
  return new TextEncoder().encode(value).byteLength;
}
