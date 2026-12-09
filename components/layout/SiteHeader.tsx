import Link from "next/link";
import { QrCode } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/get-dictionary";
import { DesktopNav } from "./nav/DesktopNav";
import { MobileNav } from "./nav/MobileNav";
import { LanguageSwitch } from "./nav/LanguageSwitch";

type SiteHeaderProps = {
  locale: Locale;
  dict: Dictionary["nav"];
};

export function SiteHeader({ locale, dict }: SiteHeaderProps) {
  return (
    <header className="sticky top-4 z-50 mx-auto max-w-6xl px-4 sm:px-6">
      <div className="flex items-center justify-between gap-4 rounded-full border-2 border-ink bg-ink px-4 py-2 shadow-brutal">
        <Link
          href={`/${locale}`}
          aria-label={dict.home}
          className="flex items-center gap-2 text-lg font-black tracking-tight text-paper uppercase"
        >
          <span className="grid size-8 place-items-center rounded-lg border-2 border-ink bg-mint text-ink shadow-brutal-sm">
            <QrCode aria-hidden="true" className="size-4" />
          </span>
          <span dir="ltr">QR Studio</span>
        </Link>

        <DesktopNav locale={locale} />

        <div className="flex items-center gap-2">
          <LanguageSwitch
            locale={locale}
            label={dict.switchLanguage}
            otherLanguageName={dict.otherLanguageName}
          />
          <Link
            href={`/${locale}#generator`}
            className="hidden md:block rounded-full border-2 border-ink bg-mint px-4 py-2 font-black uppercase text-ink shadow-brutal-sm transition-all hover:-rotate-2"
          >
            Create QR
          </Link>
          <MobileNav locale={locale} />
        </div>
      </div>
    </header>
  );
}
