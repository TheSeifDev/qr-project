import { describe, expect, it } from "vitest";
import { NAV_LINKS, getReadyLinks, getToolLinks } from "./NavLinks";

describe("NavLinks", () => {
  it("exports NAV_LINKS array", () => {
    expect(NAV_LINKS).toBeInstanceOf(Array);
    expect(NAV_LINKS.length).toBeGreaterThan(0);
  });

  it("each link has required fields", () => {
    NAV_LINKS.forEach((link) => {
      expect(link).toHaveProperty("id");
      expect(link).toHaveProperty("label");
      expect(link).toHaveProperty("href");
      expect(link).toHaveProperty("ready");
      expect(link.label).toHaveProperty("en");
      expect(link.label).toHaveProperty("ar");
    });
  });

  it("getReadyLinks returns only ready links", () => {
    const ready = getReadyLinks();
    ready.forEach((link) => {
      expect(link.ready).toBe(true);
    });
  });

  it("getToolLinks returns only tool group links", () => {
    const tools = getToolLinks();
    tools.forEach((link) => {
      expect(link.group).toBe("tools");
      expect(link.ready).toBe(true);
    });
  });
});
