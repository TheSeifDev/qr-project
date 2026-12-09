import { notFound } from "next/navigation";
import Link from "next/link";
import { Heart, Code, Users, Zap } from "lucide-react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { isLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";

const values = [
  {
    icon: Heart,
    title: { en: "Free Forever", ar: "مجاني للأبد" },
    description: {
      en: "No hidden costs, no premium plans, no ads",
      ar: "بدون تكاليف مخفية، بدون خطط مدفوعة، بدون إعلانات",
    },
  },
  {
    icon: Code,
    title: { en: "Open Source", ar: "مفتوح المصدر" },
    description: {
      en: "Built with transparency, contributions welcome",
      ar: "مبني بشفافية، المساهمات مرحب بها",
    },
  },
  {
    icon: Users,
    title: { en: "Privacy First", ar: "الخصوصية أولاً" },
    description: {
      en: "Minimal data collection, no tracking",
      ar: "جمع بيانات محدود، بدون تتبع",
    },
  },
  {
    icon: Zap,
    title: { en: "Fast & Simple", ar: "سريع وبسيط" },
    description: {
      en: "Create QR codes in seconds, no sign-up",
      ar: "أنشئ رموز QR في ثوانٍ، بدون تسجيل",
    },
  },
];

export default async function AboutPage({ params }: PageProps<"/[lang]/about">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = getDictionary(lang);

  return (
    <>
      <SiteHeader locale={lang} dict={dict.nav} />
      <main id="main" className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="mb-12 text-center">
          <h1 className="mb-4 text-4xl font-black tracking-tight text-ink uppercase sm:text-5xl">
            {lang === "ar" ? "عن QR Studio" : "About QR Studio"}
          </h1>
          <p className="text-lg text-ink/80 max-w-2xl mx-auto">
            {lang === "ar"
              ? "QR Studio هو مولد رموز QR مجاني ومفتوح المصدر، مصمم ليكون سريعاً وبسيطاً وبدون إعلانات"
              : "QR Studio is a free, open-source QR code generator designed to be fast, simple, and ad-free"}
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-12">
          {values.map((value, index) => {
            const Icon = value.icon;
            return (
              <div
                key={index}
                className="rounded-3xl border-3 border-ink bg-paper p-6 shadow-brutal"
              >
                <div className="mb-4 grid size-16 place-items-center rounded-2xl border-2 border-ink bg-mint">
                  <Icon className="size-8 text-ink" />
                </div>
                <h3 className="mb-2 text-xl font-black uppercase text-ink">
                  {value.title[lang]}
                </h3>
                <p className="text-ink/80">
                  {value.description[lang]}
                </p>
              </div>
            );
          })}
        </div>

        <div className="rounded-3xl border-3 border-ink bg-paper p-8 shadow-brutal text-center">
          <h2 className="mb-4 text-3xl font-black uppercase text-ink">
            {lang === "ar" ? "تقنيات حديثة" : "Modern Tech Stack"}
          </h2>
          <p className="mb-6 text-lg text-ink/80">
            {lang === "ar"
              ? "مبني بأحدث التقنيات: Next.js, React, TypeScript, Tailwind CSS"
              : "Built with modern technologies: Next.js, React, TypeScript, Tailwind CSS"}
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {["Next.js", "React", "TypeScript", "Tailwind", "GSAP", "Neon"].map((tech) => (
              <span
                key={tech}
                className="rounded-full border-2 border-ink bg-orange px-4 py-2 font-bold uppercase text-ink"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-12 text-center">
          <Link
            href={`/${lang}#generator`}
            className="inline-block rounded-full border-3 border-ink bg-mint px-8 py-4 font-black uppercase text-ink shadow-brutal transition-all hover:-translate-y-1 hover:shadow-brutal-lg"
          >
            {lang === "ar" ? "جرب الآن" : "Try It Now"}
          </Link>
        </div>
      </main>
      <SiteFooter locale={lang} />
    </>
  );
}
