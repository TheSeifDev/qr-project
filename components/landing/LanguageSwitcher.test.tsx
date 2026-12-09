import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { LanguageSwitcher } from "./LanguageSwitcher";

const pathname = vi.hoisted(() => ({ current: "/en" }));

vi.mock("next/navigation", () => ({
  usePathname: () => pathname.current,
}));

describe("LanguageSwitcher", () => {
  beforeEach(() => {
    pathname.current = "/en";
  });

  it("links from English to the Arabic version of the same page", () => {
    render(<LanguageSwitcher locale="en" label="Switch to Arabic" otherLanguageName="العربية" />);
    const link = screen.getByRole("link", { name: /switch to arabic/i });
    expect(link.getAttribute("href")).toBe("/ar");
    expect(link.getAttribute("hreflang")).toBe("ar");
  });

  it("keeps the rest of the path when switching", () => {
    pathname.current = "/ar/manage/abc123XYZ0";
    render(<LanguageSwitcher locale="ar" label="التبديل إلى الإنجليزية" otherLanguageName="English" />);
    expect(screen.getByRole("link").getAttribute("href")).toBe("/en/manage/abc123XYZ0");
  });

  it("includes the visible language name in the accessible name", () => {
    render(<LanguageSwitcher locale="en" label="Switch to Arabic" otherLanguageName="العربية" />);
    const link = screen.getByRole("link");
    expect(link.textContent).toContain("العربية");
    expect(screen.getByText("العربية").getAttribute("lang")).toBe("ar");
  });
});
