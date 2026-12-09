import { QrCode } from "lucide-react";
import { notFound } from "next/navigation";
import { Hero } from "@/components/landing/Hero";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { Generator } from "@/components/generator/Generator";
import { isLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";

export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = getDictionary(lang);

  return (
    <>
      <SiteHeader locale={lang} dict={dict.nav} />
      <main id="main">
        <Hero
          dict={dict.hero}
          qr={<QrCode aria-hidden="true" strokeWidth={1.5} className="size-3/4 text-ink" />}
        />
        <Generator dict={dict.generator} />
      </main>
      <SiteFooter locale={lang} />
    </>
  );
}
