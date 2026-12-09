import { QrCode } from "lucide-react";
import { notFound } from "next/navigation";
import { Hero } from "@/components/landing/Hero";
import { SiteHeader } from "@/components/landing/SiteHeader";
import { isLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";

export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = getDictionary(lang);

  return (
    <>
      <SiteHeader locale={lang} dict={dict.nav} />
      <main>
        <Hero
          dict={dict.hero}
          qr={<QrCode aria-hidden="true" strokeWidth={1.5} className="size-3/4 text-ink" />}
        />
        <section
          id="generator"
          aria-labelledby="generator-title"
          className="mx-auto max-w-6xl scroll-mt-6 px-4 pb-24 sm:px-6"
        >
          <h2
            id="generator-title"
            className="text-4xl font-black tracking-tight text-paper uppercase sm:text-5xl rtl:font-bold rtl:tracking-normal"
          >
            {dict.generator.title}
          </h2>
        </section>
      </main>
    </>
  );
}
