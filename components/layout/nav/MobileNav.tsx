"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { NAV_LINKS } from "./NavLinks";

export function MobileNav({ locale }: { locale: string }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const headerLinks = NAV_LINKS.filter(
    (link) => link.placement === "header" && link.ready
  );
  const footerLinks = NAV_LINKS.filter(
    (link) => link.placement === "footer" && link.ready
  );

  const handleClose = () => setOpen(false);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="md:hidden rounded-lg border-2 border-ink bg-paper p-2 text-ink shadow-brutal-sm"
        aria-label="Open menu"
      >
        <Menu className="size-6" />
      </button>

      {open && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div className="absolute inset-0 bg-brand" />
          <div className="relative flex h-full flex-col p-6">
            <div className="flex items-center justify-between">
              <span className="text-xl font-black uppercase text-paper">QR Studio</span>
              <button
                onClick={handleClose}
                className="rounded-lg border-2 border-ink bg-paper p-2 text-ink shadow-brutal-sm"
                aria-label="Close menu"
              >
                <X className="size-6" />
              </button>
            </div>

            <nav aria-label="Mobile navigation" className="mt-8 flex flex-col gap-4">
              {/* Primary header links */}
              {headerLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.id}
                    href={link.href}
                    onClick={handleClose}
                    aria-current={isActive ? "page" : undefined}
                    className={`rounded-xl border-2 border-ink px-6 py-4 text-2xl font-black uppercase transition-all ${
                      isActive ? "bg-ink text-paper" : "bg-paper text-ink hover:bg-mint"
                    }`}
                  >
                    {link.label[locale as "en" | "ar"]}
                  </Link>
                );
              })}

              {/* Secondary footer links */}
              {footerLinks.length > 0 && (
                <div className="mt-8 border-t-2 border-ink/50 pt-8">
                  <div className="flex flex-wrap gap-2">
                    {footerLinks.map((link) => (
                      <Link
                        key={link.id}
                        href={link.href}
                        onClick={handleClose}
                        className="rounded-lg border-2 border-ink bg-paper/10 px-4 py-2 text-sm font-bold uppercase text-paper hover:bg-mint hover:text-ink"
                      >
                        {link.label[locale as "en" | "ar"]}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </nav>

            <div className="mt-auto">
              <div className="rounded-xl border-2 border-ink bg-mint p-4 text-center font-black uppercase text-ink shadow-brutal">
                Start Now
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
