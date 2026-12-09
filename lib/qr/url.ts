import { z } from "zod";

const CONTROL = /[\x00-\x1f\x7f]/;
const UNSAFE_SCHEME = /^(javascript|data|file|vbscript):/i;

export const urlSchema = z
  .string()
  .min(1, "url.required")
  .refine((v) => !CONTROL.test(v), "url.control")
  .transform((v) => v.trim())
  .refine(
    (v) => {
      const lower = v.toLowerCase();
      if (UNSAFE_SCHEME.test(lower)) return false;
      if (!/^[a-z][a-z0-9+.-]*:\/\//i.test(v) && !/^\/\//.test(v) && !v.includes(":")) return true;
      if (/^[a-z][a-z0-9+.-]*:\/\//i.test(v)) {
        const scheme = v.split(":")[0].toLowerCase();
        return scheme === "http" || scheme === "https";
      }
      return true;
    },
    { message: "url.scheme" },
  )
  .transform((v) => {
    if (/^[a-z][a-z0-9+.-]*:\/\//i.test(v)) return v;
    if (/^\/\//.test(v)) return `https:${v}`;
    return `https://${v}`;
  })
  .refine(
    (v) => {
      try {
        const u = new URL(v);
        if (u.username || u.password) return false;
        const host = u.hostname.toLowerCase();
        if (!host.includes(".") && host !== "localhost") return false;
        return true;
      } catch {
        return false;
      }
    },
    { message: "url.invalid" },
  );

export type ValidatedUrl = z.infer<typeof urlSchema>;

export function validateUrl(value: string) {
  return urlSchema.safeParse(value);
}
