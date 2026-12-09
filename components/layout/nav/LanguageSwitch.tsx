"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Languages } from "lucide-react";
import { otherLocale, swapLocaleInPath } from "@/lib/i18n/config";

type LanguageSwitchProps = {
  locale: string;
  label: string;
  otherLanguageName: string;
};

export function LanguageSwitch({ locale, label, otherLanguageName }: LanguageSwitchProps) {
  const pathname = usePathname();
  const target = otherLocale(locale as "en" | "ar");
  const href = swapLocaleInPath(pathname, target);

  return (
    <Link
      href={href}
      hrefLang={target}
      aria-label={label}
      className="flex items-center gap-2 rounded-lg border-2 border-ink bg-paper px-3 py-2 font-bold text-ink shadow-brutal-sm transition-all hover:-rotate-2"
    >
      <Languages className="size-4" />
      <span className="sr-only">{label}: </span>
      <span lang={target}>{otherLanguageName}</span>
    </Link>
  );
}
