import { describe, expect, it } from "vitest";
import { buildPayload, type PayloadType } from ".";

describe("buildPayload", () => {
  it("builds a URL payload", () => {
    const result = buildPayload("url", { url: "https://example.com" }, "L");
    expect(result).toEqual({ ok: true, data: "https://example.com" });
  });

  it("builds a text payload with Arabic and emoji", () => {
    const result = buildPayload("text", { text: "مرحبا 🌍" }, "L");
    expect(result.ok).toBe(true);
    if (result.ok) expect(result.data).toBe("مرحبا 🌍");
  });

  it("builds an email payload", () => {
    const result = buildPayload("email", { to: "test@example.com", subject: "Hi", body: "Hello" }, "L");
    expect(result.ok).toBe(true);
    if (result.ok) expect(result.data).toBe("mailto:test@example.com?subject=Hi&body=Hello");
  });

  it("builds a phone payload", () => {
    const result = buildPayload("phone", { phone: "+1234567890" }, "L");
    expect(result).toEqual({ ok: true, data: "tel:+1234567890" });
  });

  it("builds an SMS payload", () => {
    const result = buildPayload("sms", { phone: "+1234567890", body: "Hi" }, "L");
    expect(result).toEqual({ ok: true, data: "SMSTO:+1234567890:Hi" });
  });

  it("builds a WiFi payload", () => {
    const result = buildPayload("wifi", { ssid: "MyWiFi", password: "pass123", encryption: "WPA", hidden: false }, "L");
    expect(result.ok).toBe(true);
    if (result.ok) expect(result.data).toBe("WIFI:T:WPA;S:MyWiFi;P:pass123;");
  });

  it("escapes WiFi special characters", () => {
    const result = buildPayload("wifi", { ssid: "WiFi;Net", password: "pass\\word", encryption: "WPA", hidden: false }, "L");
    expect(result.ok).toBe(true);
    if (result.ok) expect(result.data).toContain("S:WiFi\\;Net");
    if (result.ok) expect(result.data).toContain("P:pass\\\\word");
  });

  it("builds a vCard payload", () => {
    const result = buildPayload("vcard", { firstName: "John", lastName: "Doe", phone: "+1234567890" }, "L");
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.data).toContain("BEGIN:VCARD");
      expect(result.data).toContain("FN:John Doe");
      expect(result.data).toContain("END:VCARD");
    }
  });

  it("rejects empty URL", () => {
    const result = buildPayload("url", { url: "" }, "L");
    expect(result.ok).toBe(false);
  });

  it("rejects invalid email", () => {
    const result = buildPayload("email", { to: "not-an-email" }, "L");
    expect(result.ok).toBe(false);
  });

  it("rejects vCard without name or organization", () => {
    const result = buildPayload("vcard", { phone: "+1234567890" }, "L");
    expect(result.ok).toBe(false);
  });

  it("rejects unknown type", () => {
    const result = buildPayload("unknown" as unknown as PayloadType, {}, "L");
    expect(result.ok).toBe(false);
  });
});
