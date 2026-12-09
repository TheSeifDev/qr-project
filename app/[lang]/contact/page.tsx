import { notFound } from "next/navigation";
import Link from "next/link";
import { Mail, MessageSquare, Send } from "lucide-react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { isLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";

const methods = [
  {
    icon: Mail,
    title: { en: "Email", ar: "بريد إلكتروني" },
    description: {
      en: "For general inquiries",
      ar: "للاستفسارات العامة",
    },
    contact: "hello@qrstudio.com",
  },
  {
    icon: MessageSquare,
    title: { en: "GitHub", ar: "جيت هب" },
    description: {
      en: "For bug reports and feature requests",
      ar: "لتقارير الأخطاء وطلبات الميزات",
    },
    contact: "github.com/qrstudio",
  },
  {
    icon: Send,
    title: { en: "Social Media", ar: "وسائل التواصل" },
    description: {
      en: "Follow us for updates",
      ar: "تابعنا للتحديثات",
    },
    contact: "@qrstudio",
  },
];

export default async function ContactPage({ params }: PageProps<"/[lang]/contact">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = getDictionary(lang);

  return (
    <>
      <SiteHeader locale={lang} dict={dict.nav} />
      <main id="main" className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="mb-12 text-center">
          <h1 className="mb-4 text-4xl font-black tracking-tight text-ink uppercase sm:text-5xl">
            {lang === "ar" ? "تواصل معنا" : "Contact Us"}
          </h1>
          <p className="text-lg text-ink/80">
            {lang === "ar"
              ? "نحن هنا لمساعدتك"
              : "We're here to help"}
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3 mb-12">
          {methods.map((method, index) => {
            const Icon = method.icon;
            return (
              <div
                key={index}
                className="rounded-3xl border-3 border-ink bg-paper p-6 shadow-brutal text-center"
              >
                <div className="mb-4 grid size-16 place-items-center rounded-2xl border-2 border-ink bg-mint mx-auto">
                  <Icon className="size-8 text-ink" />
                </div>
                <h3 className="mb-2 text-xl font-black uppercase text-ink">
                  {method.title[lang]}
                </h3>
                <p className="mb-4 text-ink/80">
                  {method.description[lang]}
                </p>
                <p className="font-bold text-ink">{method.contact}</p>
              </div>
            );
          })}
        </div>

        <div className="rounded-3xl border-3 border-ink bg-paper p-8 shadow-brutal">
          <h2 className="mb-6 text-2xl font-black uppercase text-ink text-center">
            {lang === "ar" ? "أرسل رسالة" : "Send a Message"}
          </h2>
          
          <div className="space-y-6 max-w-2xl mx-auto">
            <div className="grid gap-6 md:grid-cols-2">
              <div>
                <label className="mb-2 block font-bold uppercase text-ink">
                  {lang === "ar" ? "الاسم" : "Name"}
                </label>
                <input
                  type="text"
                  className="w-full rounded-xl border-2 border-ink bg-white px-4 py-3 focus:outline-none focus:ring-2 focus:ring-mint"
                />
              </div>
              <div>
                <label className="mb-2 block font-bold uppercase text-ink">
                  {lang === "ar" ? "البريد الإلكتروني" : "Email"}
                </label>
                <input
                  type="email"
                  className="w-full rounded-xl border-2 border-ink bg-white px-4 py-3 focus:outline-none focus:ring-2 focus:ring-mint"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block font-bold uppercase text-ink">
                {lang === "ar" ? "الموضوع" : "Subject"}
              </label>
              <input
                type="text"
                className="w-full rounded-xl border-2 border-ink bg-white px-4 py-3 focus:outline-none focus:ring-2 focus:ring-mint"
              />
            </div>

            <div>
              <label className="mb-2 block font-bold uppercase text-ink">
                {lang === "ar" ? "الرسالة" : "Message"}
              </label>
              <textarea
                rows={6}
                className="w-full rounded-xl border-2 border-ink bg-white px-4 py-3 focus:outline-none focus:ring-2 focus:ring-mint"
              />
            </div>

            <button className="w-full rounded-full border-3 border-ink bg-mint px-8 py-4 font-black uppercase text-ink shadow-brutal transition-all hover:-translate-y-1 hover:shadow-brutal-lg">
              {lang === "ar" ? "إرسال" : "Send Message"}
            </button>
          </div>
        </div>

        <div className="mt-12 text-center">
          <Link
            href={`/${lang}#generator`}
            className="inline-block rounded-full border-3 border-ink bg-mint px-8 py-4 font-black uppercase text-ink shadow-brutal transition-all hover:-translate-y-1 hover:shadow-brutal-lg"
          >
            {lang === "ar" ? "العودة للرئيسية" : "Back to Home"}
          </Link>
        </div>
      </main>
      <SiteFooter locale={lang} />
    </>
  );
}
