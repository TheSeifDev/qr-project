import { notFound } from "next/navigation";
import Link from "next/link";
import { Check, X } from "lucide-react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { isLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";

const features = [
  {
    feature: { en: "Free to use", ar: "مجاني" },
    qrStudio: true,
    competitors: true,
  },
  {
    feature: { en: "No ads", ar: "بدون إعلانات" },
    qrStudio: true,
    competitors: false,
  },
  {
    feature: { en: "No sign-up required", ar: "بدون تسجيل" },
    qrStudio: true,
    competitors: false,
  },
  {
    feature: { en: "7 QR types", ar: "7 أنواع QR" },
    qrStudio: true,
    competitors: true,
  },
  {
    feature: { en: "Custom colors", ar: "ألوان مخصصة" },
    qrStudio: true,
    competitors: true,
  },
  {
    feature: { en: "Logo support", ar: "دعم الشعار" },
    qrStudio: false,
    competitors: true,
  },
  {
    feature: { en: "Bulk generation", ar: "إنشاء مجموعات" },
    qrStudio: false,
    competitors: false,
  },
  {
    feature: { en: "Analytics", ar: "تحليلات" },
    qrStudio: false,
    competitors: true,
  },
  {
    feature: { en: "Open source", ar: "مفتوح المصدر" },
    qrStudio: true,
    competitors: false,
  },
  {
    feature: { en: "Privacy-focused", ar: "يركز على الخصوصية" },
    qrStudio: true,
    competitors: false,
  },
];

export default async function ComparePage({ params }: PageProps<"/[lang]/compare">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = getDictionary(lang);

  return (
    <>
      <SiteHeader locale={lang} dict={dict.nav} />
      <main id="main" className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="mb-12 text-center">
          <h1 className="mb-4 text-4xl font-black tracking-tight text-ink uppercase sm:text-5xl">
            {lang === "ar" ? "مقارنة" : "Compare"}
          </h1>
          <p className="text-lg text-ink/80">
            {lang === "ar"
              ? "QR Studio vs المنافسين"
              : "QR Studio vs Competitors"}
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full rounded-3xl border-3 border-ink bg-paper shadow-brutal">
            <thead>
              <tr className="border-b-3 border-ink">
                <th className="p-4 text-left font-black uppercase text-ink">
                  {lang === "ar" ? "الميزة" : "Feature"}
                </th>
                <th className="p-4 text-center font-black uppercase text-ink">
                  QR Studio
                </th>
                <th className="p-4 text-center font-black uppercase text-ink">
                  {lang === "ar" ? "المنافسون" : "Competitors"}
                </th>
              </tr>
            </thead>
            <tbody>
              {features.map((row, index) => (
                <tr
                  key={index}
                  className={index % 2 === 0 ? "bg-paper" : "bg-paper/50"}
                >
                  <td className="p-4 font-bold text-ink">
                    {row.feature[lang]}
                  </td>
                  <td className="p-4 text-center">
                    {row.qrStudio ? (
                      <Check className="mx-auto size-6 text-mint" />
                    ) : (
                      <X className="mx-auto size-6 text-orange" />
                    )}
                  </td>
                  <td className="p-4 text-center">
                    {row.competitors ? (
                      <Check className="mx-auto size-6 text-mint" />
                    ) : (
                      <X className="mx-auto size-6 text-orange" />
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-12 text-center">
          <Link
            href={`/${lang}#generator`}
            className="inline-block rounded-full border-3 border-ink bg-mint px-8 py-4 font-black uppercase text-ink shadow-brutal transition-all hover:-translate-y-1 hover:shadow-brutal-lg"
          >
            {lang === "ar" ? "جرب QR Studio" : "Try QR Studio"}
          </Link>
        </div>
      </main>
      <SiteFooter locale={lang} />
    </>
  );
}
