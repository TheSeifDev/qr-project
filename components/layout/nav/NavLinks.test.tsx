import { describe, expect, it } from "vitest";
import { NAV_LINKS } from "./NavLinks";
import { readdirSync, existsSync } from "fs";
import { join } from "path";

describe("NavLinks", () => {
  it("has no orphan pages (every page in app/ is in NavLinks)", () => {
    const appDir = join(process.cwd(), "app");
    const pages = getPages(appDir);
    
    const navHrefs = new Set(
      NAV_LINKS.map((link) => link.href).filter((href) => href.startsWith("/"))
    );
    
    // Normalize hrefs (remove trailing slashes, handle [slug] patterns)
    const normalizedNavHrefs = new Set(
      Array.from(navHrefs).map((href) => normalizeHref(href))
    );
    
    const orphans: string[] = [];
    
    for (const page of pages) {
      const normalizedPage = normalizeHref(page);
      
      // Skip dynamic routes with [slug] (they're covered by parent routes)
      if (normalizedPage.includes("[") && normalizedPage.includes("]")) {
        continue;
      }
      
      // Skip API routes
      if (normalizedPage.startsWith("/api/")) {
        continue;
      }
      
      // Skip [lang] routes (they're handled by i18n)
      if (normalizedPage.startsWith("/[lang]") || normalizedPage.startsWith("/:lang")) {
        continue;
      }
      
      // Remove /[lang] prefix for comparison (pages are under /[lang] but nav links don't include it)
      const pageWithoutLang = normalizedPage.replace(/^\/:lang/, "");
      
      // Check if page is in nav
      if (!normalizedNavHrefs.has(pageWithoutLang)) {
        orphans.push(page);
      }
    }
    
    expect(orphans).toEqual([]);
  });

  it("has no dead links (every ready link points to existing route)", () => {
    const appDir = join(process.cwd(), "app");
    const pages = getPages(appDir);
    
    // Remove /[lang] prefix from pages (nav links don't include it)
    const normalizedPages = new Set(
      pages.map((page) => normalizeHref(page).replace(/^\/:lang/, ""))
    );
    
    const deadLinks: string[] = [];
    
    for (const link of NAV_LINKS) {
      if (!link.ready) continue;
      if (!link.href.startsWith("/")) continue; // Skip anchors and external links
      if (link.href === "/") continue; // Skip root
      if (link.href.includes("#")) continue; // Skip anchor links
      
      const normalizedHref = normalizeHref(link.href);
      
      // Skip dynamic routes (they're handled by parent routes)
      if (normalizedHref.includes("[") && normalizedHref.includes("]")) {
        continue;
      }
      
      // Check if route exists
      if (!normalizedPages.has(normalizedHref)) {
        deadLinks.push(link.href);
      }
    }
    
    expect(deadLinks).toEqual([]);
  });

  it("has valid placement for every link", () => {
    for (const link of NAV_LINKS) {
      expect(["header", "footer", "none"]).toContain(link.placement);
    }
  });

  it("has valid footerSection for footer links", () => {
    const footerLinks = NAV_LINKS.filter((link) => link.placement === "footer");
    
    for (const link of footerLinks) {
      expect(["learn", "legal", "support", "company"]).toContain(link.footerSection);
    }
  });

  it("has unique IDs", () => {
    const ids = NAV_LINKS.map((link) => link.id);
    const uniqueIds = new Set(ids);
    expect(uniqueIds.size).toBe(ids.length);
  });

  it("has unique hrefs (except for footer duplicates)", () => {
    const nonFooterLinks = NAV_LINKS.filter((link) => link.placement !== "footer");
    const hrefs = nonFooterLinks.map((link) => link.href);
    const uniqueHrefs = new Set(hrefs);
    expect(uniqueHrefs.size).toBe(hrefs.length);
  });
});

function getPages(dir: string, prefix = ""): string[] {
  if (!existsSync(dir)) return [];
  
  const entries = readdirSync(dir, { withFileTypes: true });
  const pages: string[] = [];
  
  for (const entry of entries) {
    const fullPath = join(dir, entry.name);
    const relativePath = prefix ? `${prefix}/${entry.name}` : entry.name;
    
    if (entry.isDirectory()) {
      // Skip special directories
      if (entry.name === "api" || entry.name === "node_modules") continue;
      
      pages.push(...getPages(fullPath, relativePath));
    } else if (entry.name === "page.tsx" || entry.name === "page.ts") {
      // Convert path to route
      const route = `/${relativePath.replace("/page.tsx", "").replace("/page.ts", "")}`;
      pages.push(route === "/" ? "/" : route);
    }
  }
  
  return pages;
}

function normalizeHref(href: string): string {
  return href
    .replace(/\/$/, "") // Remove trailing slash
    .replace(/\/index$/, "") // Remove /index
    .replace(/\[lang\]/, ":lang") // Normalize [lang] to :lang
    .replace(/\[slug\]/, ":slug") // Normalize [slug] to :slug
    .replace(/\[type\]/, ":type") // Normalize [type] to :type
    || "/";
}
