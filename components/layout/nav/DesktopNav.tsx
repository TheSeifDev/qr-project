"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { NAV_LINKS } from "./NavLinks";

export function DesktopNav({ locale }: { locale: string }) {
  const pathname = usePathname();

  const headerLinks = NAV_LINKS.filter(
    (link) => link.placement === "header" && link.ready && !link.group
  );
  const toolLinks = NAV_LINKS.filter(
    (link) => link.placement === "header" && link.ready && link.group === "tools"
  );

  return (
    <nav aria-label="Main navigation" className="hidden md:flex items-center gap-1">
      {headerLinks.map((link) => {
        const isActive = pathname === link.href || (link.href.startsWith("/#") && pathname === "/");
        return (
          <Link
            key={link.id}
            href={link.href}
            aria-current={isActive ? "page" : undefined}
            className={`rounded-lg border-2 border-ink px-3 py-2 font-bold uppercase transition-all hover:-rotate-2 hover:text-mint ${
              isActive ? "bg-ink text-paper" : "bg-transparent text-paper"
            }`}
          >
            {link.label[locale as "en" | "ar"]}
          </Link>
        );
      })}

      {toolLinks.length > 0 && (
        <div className="relative group">
          <button className="rounded-lg border-2 border-ink px-3 py-2 font-bold uppercase bg-transparent text-paper hover:-rotate-2 hover:text-mint">
            Tools
          </button>
          <div className="absolute top-full left-0 hidden group-hover:block pt-0">
            <div className="rounded-lg border-2 border-ink bg-ink p-2 shadow-brutal mt-1">
              {toolLinks.map((link) => (
                <Link
                  key={link.id}
                  href={link.href}
                  className="block rounded px-3 py-2 font-bold uppercase text-paper hover:bg-mint hover:text-ink"
                >
                  {link.label[locale as "en" | "ar"]}
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
