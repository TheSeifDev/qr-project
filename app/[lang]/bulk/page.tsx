import { notFound } from "next/navigation";
import Link from "next/link";
import { Upload, FileText, Download } from "lucide-react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { isLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";

const steps = [
  {
    icon: Upload,
    title: { en: "Upload CSV", ar: "ارفع CSV" },
    description: {
      en: "Upload a CSV file with your QR data",
      ar: "ارفع ملف CSV ببيانات QR الخاصة بك",
    },
  },
  {
    icon: FileText,
    title: { en: "Preview", ar: "معاينة" },
    description: {
      en: "Review and customize your QR codes",
      ar: "راجع وصمم رموز QR الخاصة بك",
    },
  },
  {
    icon: Download,
    title: { en: "Download ZIP", ar: "نزّل ZIP" },
    description: {
      en: "Download all QR codes in a ZIP file",
      ar: "نزّل جميع رموز QR في ملف ZIP",
    },
  },
];

export default async function BulkPage({ params }: PageProps<"/[lang]/bulk">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = getDictionary(lang);

  return (
    <>
      <SiteHeader locale={lang} dict={dict.nav} />
      <main id="main" className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="mb-12 text-center">
          <h1 className="mb-4 text-4xl font-black tracking-tight text-ink uppercase sm:text-5xl">
            {lang === "ar" ? "إنشاء مجموعات" : "Bulk Generator"}
          </h1>
          <p className="text-lg text-ink/80">
            {lang === "ar"
              ? "أنشئ مئات رموز QR دفعة واحدة"
              : "Generate hundreds of QR codes at once"}
          </p>
        </div>

        <div className="mb-12 rounded-3xl border-3 border-ink bg-paper p-8 shadow-brutal">
          <h2 className="mb-4 text-2xl font-black uppercase text-ink">
            {lang === "ar" ? "ارفع ملف CSV" : "Upload CSV File"}
          </h2>
          <div className="rounded-2xl border-2 border-dashed border-ink/50 bg-white p-12 text-center">
            <p className="text-lg text-ink/60">
              {lang === "ar"
                ? "اسحب وأفلت ملف CSV هنا"
                : "Drag and drop your CSV file here"}
            </p>
            <button className="mt-4 rounded-full border-3 border-ink bg-mint px-6 py-3 font-black uppercase text-ink shadow-brutal">
              {lang === "ar" ? "اختر ملف" : "Choose File"}
            </button>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div
                key={index}
                className="relative rounded-3xl border-3 border-ink bg-paper p-6 shadow-brutal"
              >
                <div className="absolute -top-4 -left-4 grid size-12 place-items-center rounded-full border-3 border-ink bg-orange font-black text-ink">
                  {index + 1}
                </div>
                <div className="mb-4 mt-4 grid size-16 place-items-center rounded-2xl border-2 border-ink bg-mint">
                  <Icon className="size-8 text-ink" />
                </div>
                <h3 className="mb-2 text-xl font-black uppercase text-ink">
                  {step.title[lang]}
                </h3>
                <p className="text-ink/80">
                  {step.description[lang]}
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
            {lang === "ar" ? "جرب الآن" : "Try It Now"}
          </Link>
        </div>
      </main>
      <SiteFooter locale={lang} />
    </>
  );
}
