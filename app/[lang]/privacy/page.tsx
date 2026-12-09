import { notFound } from "next/navigation";
import Link from "next/link";
import { Shield, Eye, Database, Lock } from "lucide-react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { isLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";

const sections = [
  {
    icon: Eye,
    title: { en: "What We Collect", ar: "ما نجمعه" },
    content: {
      en: "We collect minimal data: QR code content, scan counts, and basic analytics (country, device). We never collect personal information unless you create an account.",
      ar: "نجمع الحد الأدنى من البيانات: محتوى رمز QR، عدد عمليات المسح، وتحليلات أساسية (البلد، الجهاز). لا نجمع معلومات شخصية إلا إذا أنشأت حساباً.",
    },
  },
  {
    icon: Database,
    title: { en: "How We Store", ar: "كيف نخزن" },
    content: {
      en: "Data is stored securely in Neon Postgres with encryption. We use industry-standard security practices to protect your information.",
      ar: "تُخزن البيانات بأمان في Neon Postgres مع التشفير. نستخدم ممارسات أمنية قياسية لحماية معلوماتك.",
    },
  },
  {
    icon: Lock,
    title: { en: "Your Rights", ar: "حقوقك" },
    content: {
      en: "You can request data deletion at any time. We never sell or share your data with third parties.",
      ar: "يمكنك طلب حذف البيانات في أي وقت. لا نبيع أو نشارك بياناتك مع أطراف ثالثة.",
    },
  },
];

export default async function PrivacyPage({ params }: PageProps<"/[lang]/privacy">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = getDictionary(lang);

  return (
    <>
      <SiteHeader locale={lang} dict={dict.nav} />
      <main id="main" className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
        <div className="mb-12 text-center">
          <div className="mb-6 grid size-20 place-items-center rounded-2xl border-3 border-ink bg-mint mx-auto">
            <Shield className="size-10 text-ink" />
          </div>
          <h1 className="mb-4 text-4xl font-black tracking-tight text-ink uppercase sm:text-5xl">
            {lang === "ar" ? "سياسة الخصوصية" : "Privacy Policy"}
          </h1>
          <p className="text-lg text-ink/80">
            {lang === "ar"
              ? "آخر تحديث: ديسمبر 2026"
              : "Last updated: December 2026"}
          </p>
        </div>

        <div className="space-y-8">
          {sections.map((section, index) => {
            const Icon = section.icon;
            return (
              <div
                key={index}
                className="rounded-3xl border-3 border-ink bg-paper p-6 shadow-brutal"
              >
                <div className="mb-4 flex items-center gap-4">
                  <div className="grid size-12 place-items-center rounded-xl border-2 border-ink bg-orange">
                    <Icon className="size-6 text-ink" />
                  </div>
                  <h2 className="text-2xl font-black uppercase text-ink">
                    {section.title[lang]}
                  </h2>
                </div>
                <p className="text-lg text-ink/80">
                  {section.content[lang]}
                </p>
              </div>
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
