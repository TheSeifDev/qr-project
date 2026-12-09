import { notFound } from "next/navigation";
import Link from "next/link";
import { QrCode, Palette, Download, Share2 } from "lucide-react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { isLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";

const steps = [
  {
    icon: QrCode,
    title: { en: "Choose Type", ar: "اختر النوع" },
    description: {
      en: "Pick from URL, Text, Email, Phone, SMS, WiFi, or vCard",
      ar: "اختر من رابط، نص، بريد، هاتف، رسالة، واي فاي، أو جهة اتصال",
    },
  },
  {
    icon: Palette,
    title: { en: "Customize Design", ar: "صمم الشكل" },
    description: {
      en: "Change colors, dot style, corner style, and add your logo",
      ar: "غير الألوان ونمط النقاط والزوايا وأضف شعارك",
    },
  },
  {
    icon: Download,
    title: { en: "Download", ar: "نزّل" },
    description: {
      en: "Download your QR code as PNG, SVG, or WebP",
      ar: "نزّل رمز QR بصيغة PNG أو SVG أو WebP",
    },
  },
  {
    icon: Share2,
    title: { en: "Share", ar: "شارك" },
    description: {
      en: "Print it, share it online, or use it anywhere",
      ar: "اطبعه أو شاركه أونلاين أو استخدمه في أي مكان",
    },
  },
];

export default async function HowItWorksPage({ params }: PageProps<"/[lang]/how-it-works">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = getDictionary(lang);

  return (
    <>
      <SiteHeader locale={lang} dict={dict.nav} />
      <main id="main" className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="mb-12 text-center">
          <h1 className="mb-4 text-4xl font-black tracking-tight text-ink uppercase sm:text-5xl">
            {lang === "ar" ? "كيف يعمل" : "How It Works"}
          </h1>
          <p className="text-lg text-ink/80">
            {lang === "ar"
              ? "4 خطوات بسيطة لإنشاء رمز QR الخاص بك"
              : "4 simple steps to create your QR code"}
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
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
                <h2 className="mb-2 text-xl font-black uppercase text-ink">
                  {step.title[lang]}
                </h2>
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
