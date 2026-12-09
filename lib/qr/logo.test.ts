import { describe, expect, it } from "vitest";
import { sanitizeFilename, validateLogoFile } from "./logo";

describe("validateLogoFile", () => {
  it("accepts PNG", () => {
    const file = new File([""], "logo.png", { type: "image/png" });
    expect(validateLogoFile(file)).toBeNull();
  });

  it("rejects invalid type", () => {
    const file = new File([""], "logo.gif", { type: "image/gif" });
    expect(validateLogoFile(file)).toBe("invalidType");
  });

  it("rejects oversized file", () => {
    const file = new File(["x".repeat(1_048_577)], "logo.png", { type: "image/png" });
    expect(validateLogoFile(file)).toBe("tooLarge");
  });
});

describe("sanitizeFilename", () => {
  it("lowercases and removes special chars", () => {
    expect(sanitizeFilename("My QR Code!")).toBe("my-qr-code");
  });

  it("returns default for empty", () => {
    expect(sanitizeFilename("")).toBe("qr-code");
  });
});
