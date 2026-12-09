"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { NAV_LINKS } from "./NavLinks";

export function MobileNav({ locale }: { locale: string }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const readyLinks = NAV_LINKS.filter((link) => link.ready);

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
              {readyLinks.map((link) => {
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
