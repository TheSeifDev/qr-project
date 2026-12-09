import { notFound } from "next/navigation";
import Link from "next/link";
import { FileText, CheckCircle, AlertCircle } from "lucide-react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { isLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";

const sections = [
  {
    icon: CheckCircle,
    title: { en: "Acceptable Use", ar: "الاستخدام المقبول" },
    content: {
      en: "You agree to use QR Studio only for lawful purposes. Do not create QR codes that link to malicious, illegal, or harmful content.",
      ar: "توافق على استخدام QR Studio فقط لأغراض قانونية. لا تنشئ رموز QR تربط بمحتوى ضار أو غير قانوني.",
    },
  },
  {
    icon: AlertCircle,
    title: { en: "Disclaimer", ar: "إخلاء المسؤولية" },
    content: {
      en: "QR Studio is provided 'as is' without warranties. We are not responsible for any damages arising from the use of our service.",
      ar: "يُقدم QR Studio 'كما هو' بدون ضمانات. لسنا مسؤولين عن أي أضرار تنشأ عن استخدام خدمتنا.",
    },
  },
  {
    icon: FileText,
    title: { en: "Intellectual Property", ar: "الملكية الفكرية" },
    content: {
      en: "The QR Studio name and logo are trademarks. The source code is open source under the MIT License.",
      ar: "اسم وشعار QR Studio علامات تجارية. الكود المصدري مفتوح المصدر تحت ترخيص MIT.",
    },
  },
];

export default async function TermsPage({ params }: PageProps<"/[lang]/terms">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = getDictionary(lang);

  return (
    <>
      <SiteHeader locale={lang} dict={dict.nav} />
      <main id="main" className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
        <div className="mb-12 text-center">
          <div className="mb-6 grid size-20 place-items-center rounded-2xl border-3 border-ink bg-orange mx-auto">
            <FileText className="size-10 text-ink" />
          </div>
          <h1 className="mb-4 text-4xl font-black tracking-tight text-ink uppercase sm:text-5xl">
            {lang === "ar" ? "شروط الاستخدام" : "Terms of Use"}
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
                  <div className="grid size-12 place-items-center rounded-xl border-2 border-ink bg-mint">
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
