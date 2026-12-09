import { describe, expect, it } from "vitest";
import { checkContrast, contrastRatio, parseHexColor, relativeLuminance } from "./contrast";

describe("parseHexColor", () => {
  it("parses 3-digit hex", () => {
    expect(parseHexColor("#fff")).toEqual({ r: 255, g: 255, b: 255 });
  });
  it("parses 6-digit hex", () => {
    expect(parseHexColor("#5B3FFF")).toEqual({ r: 91, g: 63, b: 255 });
  });
  it("returns null for invalid", () => {
    expect(parseHexColor("not-a-color")).toBeNull();
  });
});

describe("relativeLuminance", () => {
  it("returns 0 for black and 1 for white", () => {
    expect(relativeLuminance({ r: 0, g: 0, b: 0 })).toBe(0);
    expect(relativeLuminance({ r: 255, g: 255, b: 255 })).toBe(1);
  });
});

describe("contrastRatio", () => {
  it("returns 21:1 for black on white", () => {
    expect(contrastRatio({ r: 0, g: 0, b: 0 }, { r: 255, g: 255, b: 255 })).toBe(21);
  });
  it("is symmetric", () => {
    const a = { r: 100, g: 100, b: 100 };
    const b = { r: 200, g: 200, b: 200 };
    expect(contrastRatio(a, b)).toBe(contrastRatio(b, a));
  });
});

describe("checkContrast", () => {
  it("passes for black on white", () => {
    expect(checkContrast("#000000", "#ffffff")).toEqual({ ok: true, ratio: 21 });
  });
  it("fails when foreground is lighter than background", () => {
    const result = checkContrast("#ffffff", "#000000");
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.reason).toBe("foreground-lighter");
  });
  it("fails when contrast is below 4:1", () => {
    const result = checkContrast("#777777", "#888888");
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.reason).toBe("low-contrast");
  });
  it("returns ratio 0 for invalid colors", () => {
    expect(checkContrast("invalid", "#000")).toEqual({ ok: true, ratio: 0 });
  });
});
