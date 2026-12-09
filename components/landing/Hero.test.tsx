import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ar } from "@/lib/i18n/dictionaries/ar";
import { en } from "@/lib/i18n/dictionaries/en";
import { Hero } from "./Hero";

describe("Hero", () => {
  it("renders the full headline as one accessible heading", () => {
    render(<Hero dict={en.hero} qr={<span>qr</span>} />);
    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("Your QR starts here");
  });

  it("boxes one word and highlights another", () => {
    render(<Hero dict={en.hero} qr={<span>qr</span>} />);
    const heading = screen.getByRole("heading", { level: 1 });
    expect(within(heading).getByText("QR").className).toContain("border-4");
    expect(within(heading).getByText("here").className).toContain("text-mint");
  });

  it("links the explore pill to the generator section", () => {
    render(<Hero dict={en.hero} qr={<span>qr</span>} />);
    expect(screen.getByRole("link", { name: /explore now/i }).getAttribute("href")).toBe(
      "#generator",
    );
  });

  it("frames the QR slot inside the Scan Me card", () => {
    render(<Hero dict={en.hero} qr={<span>qr-slot</span>} />);
    const figure = screen.getByRole("figure");
    expect(within(figure).getByText("qr-slot")).toBeTruthy();
    expect(within(figure).getByText("Scan Me")).toBeTruthy();
  });

  it("hides decorative ribbons from assistive tech", () => {
    const { container } = render(<Hero dict={en.hero} qr={<span>qr</span>} />);
    const tracks = container.querySelectorAll("[data-marquee]");
    expect(tracks).toHaveLength(2);
    tracks.forEach((track) => {
      expect(track.closest("[aria-hidden='true']")).not.toBeNull();
    });
  });

  it("keeps content visible when reduced motion is preferred", () => {
    render(<Hero dict={en.hero} qr={<span>qr</span>} />);
    const items = document.querySelectorAll<HTMLElement>("[data-hero-item]");
    expect(items.length).toBeGreaterThan(0);
    items.forEach((item) => {
      expect(item.style.opacity).toBe("");
      expect(item.style.visibility).toBe("");
    });
  });

  it("renders the Arabic copy", () => {
    render(<Hero dict={ar.hero} qr={<span>qr</span>} />);
    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("رمز QR يبدأ هنا");
    expect(screen.getByRole("link", { name: /استكشف الآن/ })).toBeTruthy();
  });
});
