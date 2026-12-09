import { notFound } from "next/navigation";
import Link from "next/link";
import { QrCode, Edit, Trash2, BarChart3 } from "lucide-react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { isLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";

const features = [
  {
    icon: Edit,
    title: { en: "Edit Target", ar: "عدل الهدف" },
    description: {
      en: "Change the destination URL anytime",
      ar: "غير عنوان URL الوجهة في أي وقت",
    },
  },
  {
    icon: BarChart3,
    title: { en: "View Analytics", ar: "شاهد التحليلات" },
    description: {
      en: "Track scans, locations, and devices",
      ar: "تتبع عمليات المسح والمواقع والأجهزة",
    },
  },
  {
    icon: Trash2,
    title: { en: "Delete QR", ar: "احذف QR" },
    description: {
      en: "Remove QR codes you no longer need",
      ar: "احذف رموز QR التي لم تعد تحتاجها",
    },
  },
];

export default async function ManagePage({ params }: PageProps<"/[lang]/manage">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = getDictionary(lang);

  return (
    <>
      <SiteHeader locale={lang} dict={dict.nav} />
      <main id="main" className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="mb-12 text-center">
          <h1 className="mb-4 text-4xl font-black tracking-tight text-ink uppercase sm:text-5xl">
            {lang === "ar" ? "إدارة رموز QR" : "Manage QR Codes"}
          </h1>
          <p className="text-lg text-ink/80">
            {lang === "ar"
              ? "أنشئ حساب لإدارة رموز QR الديناميكية"
              : "Create an account to manage dynamic QR codes"}
          </p>
        </div>

        <div className="mb-12 rounded-3xl border-3 border-ink bg-paper p-8 shadow-brutal">
          <div className="grid size-20 place-items-center rounded-2xl border-2 border-ink bg-mint mx-auto mb-6">
            <QrCode className="size-10 text-ink" />
          </div>
          <h2 className="mb-4 text-center text-2xl font-black uppercase text-ink">
            {lang === "ar" ? "سجل الدخول" : "Sign In"}
          </h2>
          <p className="mb-6 text-center text-ink/80">
            {lang === "ar"
              ? "سجل الدخول لإدارة رموز QR الديناميكية الخاصة بك"
              : "Sign in to manage your dynamic QR codes"}
          </p>
          <div className="flex justify-center gap-4">
            <button className="rounded-full border-3 border-ink bg-mint px-8 py-3 font-black uppercase text-ink shadow-brutal">
              {lang === "ar" ? "تسجيل الدخول" : "Sign In"}
            </button>
            <button className="rounded-full border-3 border-ink bg-paper px-8 py-3 font-black uppercase text-ink shadow-brutal">
              {lang === "ar" ? "إنشاء حساب" : "Sign Up"}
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
            {lang === "ar" ? "أنشئ QR مجاني" : "Create Free QR"}
          </Link>
        </div>
      </main>
      <SiteFooter locale={lang} />
    </>
  );
}
