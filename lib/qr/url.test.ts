import { describe, expect, it } from "vitest";
import { validateUrl } from "./url";

describe("validateUrl", () => {
  it("accepts a plain domain and prepends https", () => {
    const result = validateUrl("example.com");
    expect(result.success).toBe(true);
    if (result.success) expect(result.data).toBe("https://example.com");
  });

  it("accepts http and https URLs", () => {
    expect(validateUrl("http://example.com").success).toBe(true);
    expect(validateUrl("https://example.com").success).toBe(true);
  });

  it("rejects javascript: URLs", () => {
    expect(validateUrl("javascript:alert(1)").success).toBe(false);
  });

  it("rejects data: URLs", () => {
    expect(validateUrl("data:text/html,<h1>x</h1>").success).toBe(false);
  });

  it("rejects file: URLs", () => {
    expect(validateUrl("file:///etc/passwd").success).toBe(false);
  });

  it("rejects URLs with credentials", () => {
    expect(validateUrl("https://user:pass@example.com").success).toBe(false);
  });

  it("rejects hostnames without a dot (except localhost)", () => {
    expect(validateUrl("https://localhost").success).toBe(true);
    expect(validateUrl("https://example").success).toBe(false);
  });

  it("rejects empty input", () => {
    expect(validateUrl("").success).toBe(false);
  });

  it("rejects input with control characters", () => {
    expect(validateUrl("https://exam\nple.com").success).toBe(false);
  });
});
