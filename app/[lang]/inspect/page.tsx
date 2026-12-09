import { notFound } from "next/navigation";
import Link from "next/link";
import { Shield, AlertTriangle, CheckCircle } from "lucide-react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { isLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";

const features = [
  {
    icon: Shield,
    title: { en: "Safety Check", ar: "فحص الأمان" },
    description: {
      en: "Verify the QR code links to a safe URL",
      ar: "تحقق من أن رمز QR يربط بعنوان URL آمن",
    },
  },
  {
    icon: AlertTriangle,
    title: { en: "Content Warning", ar: "تحذير المحتوى" },
    description: {
      en: "Detect potentially harmful or suspicious content",
      ar: "اكتشف المحتوى الضار أو المشبوه",
    },
  },
  {
    icon: CheckCircle,
    title: { en: "Scannability", ar: "قابلية المسح" },
    description: {
      en: "Check if the QR code is easy to scan",
      ar: "تحقق من سهولة مسح رمز QR",
    },
  },
];

export default async function InspectPage({ params }: PageProps<"/[lang]/inspect">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = getDictionary(lang);

  return (
    <>
      <SiteHeader locale={lang} dict={dict.nav} />
      <main id="main" className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="mb-12 text-center">
          <h1 className="mb-4 text-4xl font-black tracking-tight text-ink uppercase sm:text-5xl">
            {lang === "ar" ? "فحص رمز QR" : "Inspect QR Code"}
          </h1>
          <p className="text-lg text-ink/80">
            {lang === "ar"
              ? "تحقق من أمان وقابلية مسح رمز QR"
              : "Verify the safety and scannability of a QR code"}
          </p>
        </div>

        <div className="mb-12 rounded-3xl border-3 border-ink bg-paper p-8 shadow-brutal">
          <h2 className="mb-4 text-2xl font-black uppercase text-ink">
            {lang === "ar" ? "ارفع رمز QR" : "Upload QR Code"}
          </h2>
          <div className="rounded-2xl border-2 border-dashed border-ink/50 bg-white p-12 text-center">
            <p className="text-lg text-ink/60">
              {lang === "ar"
                ? "اسحب وأفلت صورة رمز QR هنا"
                : "Drag and drop your QR code image here"}
            </p>
            <button className="mt-4 rounded-full border-3 border-ink bg-mint px-6 py-3 font-black uppercase text-ink shadow-brutal">
              {lang === "ar" ? "اختر صورة" : "Choose Image"}
            </button>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="rounded-3xl border-3 border-ink bg-paper p-6 shadow-brutal"
              >
                <div className="mb-4 grid size-16 place-items-center rounded-2xl border-2 border-ink bg-orange">
                  <Icon className="size-8 text-ink" />
                </div>
                <h3 className="mb-2 text-xl font-black uppercase text-ink">
                  {feature.title[lang]}
                </h3>
                <p className="text-ink/80">
                  {feature.description[lang]}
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
            {lang === "ar" ? "أنشئ رمز QR" : "Create QR Code"}
          </Link>
        </div>
      </main>
      <SiteFooter locale={lang} />
    </>
  );
}
