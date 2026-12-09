import { QrCode } from "lucide-react";
import Link from "next/link";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/get-dictionary";
import { LanguageSwitcher } from "./LanguageSwitcher";

type SiteHeaderProps = {
  locale: Locale;
  dict: Dictionary["nav"];
};

export function SiteHeader({ locale, dict }: SiteHeaderProps) {
  return (
    <header className="relative z-20 mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-5 sm:px-6">
      <Link
        href={`/${locale}`}
        aria-label={dict.home}
        className="flex items-center gap-2 text-xl font-black tracking-tight text-paper uppercase"
      >
        <span className="grid size-10 place-items-center rounded-xl border-3 border-ink bg-mint text-ink shadow-brutal-sm">
          <QrCode aria-hidden="true" className="size-5" />
        </span>
        <span dir="ltr">QR Studio</span>
      </Link>
      <LanguageSwitcher
        locale={locale}
        label={dict.switchLanguage}
        otherLanguageName={dict.otherLanguageName}
      />
    </header>
  );
}
