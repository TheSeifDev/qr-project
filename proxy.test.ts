import { NextRequest } from "next/server";
import { describe, expect, it } from "vitest";
import { config, proxy } from "./proxy";

function request(path: string, acceptLanguage?: string) {
  const headers = new Headers();
  if (acceptLanguage) headers.set("accept-language", acceptLanguage);
  return new NextRequest(new URL(path, "http://localhost:3000"), { headers });
}

describe("proxy", () => {
  it("redirects the root to the preferred locale", () => {
    const response = proxy(request("/", "ar-EG,ar;q=0.9"));
    expect(response.status).toBe(307);
    expect(response.headers.get("location")).toBe("http://localhost:3000/ar");
  });

  it("falls back to English without a supported language", () => {
    const response = proxy(request("/", "de-DE"));
    expect(response.headers.get("location")).toBe("http://localhost:3000/en");
  });

  it("keeps the path and query when adding the locale", () => {
    const response = proxy(request("/manage/abc?x=1"));
    expect(response.headers.get("location")).toBe("http://localhost:3000/en/manage/abc?x=1");
  });

  it("passes through paths that already have a locale", () => {
    const response = proxy(request("/ar/manage/abc"));
    expect(response.headers.get("location")).toBeNull();
    expect(response.headers.get("x-middleware-next")).toBe("1");
  });
});

describe("proxy matcher", () => {
  const matcher = new RegExp(`^${config.matcher[0]}$`);

  it.each(["/", "/en", "/manage/abc", "/ar/manage/abc"])("runs on %s", (path) => {
    expect(matcher.test(path)).toBe(true);
  });

  it.each(["/api/qr", "/r/abc123XYZ0", "/_next/static/x.js", "/favicon.ico", "/robots.txt"])(
    "skips %s",
    (path) => {
      expect(matcher.test(path)).toBe(false);
    },
  );
});
