import Link from "next/link";
import { QrCode } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import { getFooterSection } from "./nav/NavLinks";

type SiteFooterProps = {
  locale: Locale;
};

export function SiteFooter({ locale }: SiteFooterProps) {
  const learnLinks = getFooterSection("learn");
  const legalLinks = getFooterSection("legal");
  const supportLinks = getFooterSection("support");
  const companyLinks = getFooterSection("company");

  return (
    <footer className="border-t-3 border-ink bg-ink mt-16">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Learn */}
          <div>
            <h3 className="mb-4 text-lg font-black uppercase text-paper">Learn</h3>
            <ul className="space-y-2">
              {learnLinks.map((link) => (
                <li key={link.id}>
                  <Link
                    href={link.href}
                    className="text-paper/80 hover:text-mint transition-colors"
                  >
                    {link.label[locale]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="mb-4 text-lg font-black uppercase text-paper">Legal</h3>
            <ul className="space-y-2">
              {legalLinks.map((link) => (
                <li key={link.id}>
                  <Link
                    href={link.href}
                    className="text-paper/80 hover:text-mint transition-colors"
                  >
                    {link.label[locale]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="mb-4 text-lg font-black uppercase text-paper">Support</h3>
            <ul className="space-y-2">
              {supportLinks.map((link) => (
                <li key={link.id}>
                  <Link
                    href={link.href}
                    className="text-paper/80 hover:text-mint transition-colors"
                  >
                    {link.label[locale]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="mb-4 text-lg font-black uppercase text-paper">Company</h3>
            <ul className="space-y-2">
              {companyLinks.map((link) => (
                <li key={link.id}>
                  <Link
                    href={link.href}
                    className="text-paper/80 hover:text-mint transition-colors"
                  >
                    {link.label[locale]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t-2 border-ink/50 pt-8 md:flex-row">
          <div className="flex items-center gap-2">
            <span className="grid size-8 place-items-center rounded-lg border-2 border-ink bg-mint text-ink shadow-brutal-sm">
              <QrCode aria-hidden="true" className="size-4" />
            </span>
            <span className="text-lg font-black uppercase text-paper" dir="ltr">
              QR Studio
            </span>
          </div>
          <p className="text-sm text-paper/60">
            © 2026 QR Studio. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
