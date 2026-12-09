import { notFound } from "next/navigation";
import Link from "next/link";
import { Palette, Star, Heart, Zap } from "lucide-react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { isLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";

const templates = [
  {
    id: "classic",
    icon: Palette,
    title: { en: "Classic", ar: "كلاسيكي" },
    description: {
      en: "Simple black and white design, perfect for professional use",
      ar: "تصميم بسيط بالأبيض والأسود، مثالي للاستخدام المهني",
    },
    colors: { fg: "#000000", bg: "#ffffff" },
  },
  {
    id: "neon",
    icon: Zap,
    title: { en: "Neon", ar: "نيون" },
    description: {
      en: "Bold purple and mint colors for a modern look",
      ar: "ألوان بنفسجي ونعناعي جريئة لمظهر عصري",
    },
    colors: { fg: "#5B3FFF", bg: "#5FD38D" },
  },
  {
    id: "sunset",
    icon: Star,
    title: { en: "Sunset", ar: "غروب" },
    description: {
      en: "Warm orange and pink tones for a friendly vibe",
      ar: "ألوان برتقالي ووردي دافئة لجو ودود",
    },
    colors: { fg: "#EB6A3A", bg: "#E58BE6" },
  },
  {
    id: "ocean",
    icon: Heart,
    title: { en: "Ocean", ar: "محيط" },
    description: {
      en: "Cool blue tones for a calm and professional feel",
      ar: "ألوان زرقاء هادئة لمظهر احترافي ومريح",
    },
    colors: { fg: "#0066CC", bg: "#E6F3FF" },
  },
];

export default async function TemplatesPage({ params }: PageProps<"/[lang]/templates">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = getDictionary(lang);

  return (
    <>
      <SiteHeader locale={lang} dict={dict.nav} />
      <main id="main" className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="mb-12 text-center">
          <h1 className="mb-4 text-4xl font-black tracking-tight text-ink uppercase sm:text-5xl">
            {lang === "ar" ? "القوالب" : "Templates"}
          </h1>
          <p className="text-lg text-ink/80">
            {lang === "ar"
              ? "اختر قالب جاهز وابدأ فوراً"
              : "Choose a ready-made template and start instantly"}
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {templates.map((template) => {
            const Icon = template.icon;
            return (
              <Link
                key={template.id}
                href={`/${lang}#generator`}
                className="group rounded-3xl border-3 border-ink bg-paper p-6 shadow-brutal transition-all hover:-translate-y-1 hover:shadow-brutal-lg"
              >
                <div
                  className="mb-4 grid size-16 place-items-center rounded-2xl border-2 border-ink"
                  style={{ backgroundColor: template.colors.bg }}
                >
                  <Icon className="size-8" style={{ color: template.colors.fg }} />
                </div>
                <h2 className="mb-2 text-2xl font-black uppercase text-ink">
                  {template.title[lang]}
                </h2>
                <p className="text-ink/80">
                  {template.description[lang]}
                </p>
              </Link>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <Link
            href={`/${lang}#generator`}
            className="inline-block rounded-full border-3 border-ink bg-mint px-8 py-4 font-black uppercase text-ink shadow-brutal transition-all hover:-translate-y-1 hover:shadow-brutal-lg"
          >
            {lang === "ar" ? "ابدأ الآن" : "Start Now"}
          </Link>
        </div>
      </main>
      <SiteFooter locale={lang} />
    </>
  );
}
