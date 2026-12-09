import { describe, expect, it } from "vitest";
import { getDirection, isLocale, negotiateLocale, otherLocale, swapLocaleInPath } from "./config";

describe("negotiateLocale", () => {
  it.each([
    [null, "en"],
    ["", "en"],
    ["ar-EG,ar;q=0.9,en;q=0.8", "ar"],
    ["en-US,en;q=0.9,ar;q=0.8", "en"],
    ["fr-FR,fr;q=0.9", "en"],
    ["fr-FR,ar;q=0.5", "ar"],
    ["en;q=0.4, ar;q=0.9", "ar"],
    ["ar;q=0, en;q=0.1", "en"],
    ["AR", "ar"],
    ["*", "en"],
    ["ar;q=abc", "en"],
  ])("maps %j to %s", (header, expected) => {
    expect(negotiateLocale(header)).toBe(expected);
  });
});

describe("isLocale", () => {
  it("accepts supported locales only", () => {
    expect(isLocale("en")).toBe(true);
    expect(isLocale("ar")).toBe(true);
    expect(isLocale("fr")).toBe(false);
    expect(isLocale("")).toBe(false);
    expect(isLocale("EN")).toBe(false);
  });
});

describe("getDirection", () => {
  it("returns rtl for Arabic and ltr for English", () => {
    expect(getDirection("ar")).toBe("rtl");
    expect(getDirection("en")).toBe("ltr");
  });
});

describe("otherLocale", () => {
  it("toggles between the two locales", () => {
    expect(otherLocale("en")).toBe("ar");
    expect(otherLocale("ar")).toBe("en");
  });
});

describe("swapLocaleInPath", () => {
  it.each([
    ["/en", "ar", "/ar"],
    ["/ar", "en", "/en"],
    ["/en/manage/abc123", "ar", "/ar/manage/abc123"],
    ["/", "ar", "/ar"],
    ["/manage/abc", "en", "/en/manage/abc"],
  ] as const)("swaps %s to %s", (path, target, expected) => {
    expect(swapLocaleInPath(path, target)).toBe(expected);
  });
});
