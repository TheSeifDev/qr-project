"use client";

import { Languages } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { otherLocale, swapLocaleInPath, type Locale } from "@/lib/i18n/config";

type LanguageSwitcherProps = {
  locale: Locale;
  label: string;
  otherLanguageName: string;
};

export function LanguageSwitcher({ locale, label, otherLanguageName }: LanguageSwitcherProps) {
  const pathname = usePathname();
  const target = otherLocale(locale);

  return (
    <Link
      href={swapLocaleInPath(pathname, target)}
      hrefLang={target}
      className="inline-flex items-center gap-2 rounded-full border-3 border-ink bg-paper px-4 py-2 text-sm font-bold text-ink shadow-brutal-sm transition-transform hover:-translate-y-0.5"
    >
      <Languages aria-hidden="true" className="size-4" />
      <span className="sr-only">{label}: </span>
      <span lang={target}>{otherLanguageName}</span>
    </Link>
  );
}
