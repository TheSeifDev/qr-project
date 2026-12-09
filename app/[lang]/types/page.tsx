import { notFound } from "next/navigation";
import Link from "next/link";
import { Globe, FileText, Mail, Phone, MessageSquare, Wifi, User } from "lucide-react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { isLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";

const qrTypes = [
  {
    id: "url",
    icon: Globe,
    title: { en: "URL", ar: "رابط" },
    description: {
      en: "Link to any website or web page",
      ar: "رابط لأي موقع أو صفحة ويب",
    },
  },
  {
    id: "text",
    icon: FileText,
    title: { en: "Text", ar: "نص" },
    description: {
      en: "Plain text message or information",
      ar: "رسالة نصية أو معلومات",
    },
  },
  {
    id: "email",
    icon: Mail,
    title: { en: "Email", ar: "بريد إلكتروني" },
    description: {
      en: "Pre-filled email with subject and body",
      ar: "بريد إلكتروني جاهز مع الموضوع والمحتوى",
    },
  },
  {
    id: "phone",
    icon: Phone,
    title: { en: "Phone", ar: "هاتف" },
    description: {
      en: "Phone number for quick calling",
      ar: "رقم هاتف للاتصال السريع",
    },
  },
  {
    id: "sms",
    icon: MessageSquare,
    title: { en: "SMS", ar: "رسالة نصية" },
    description: {
      en: "Pre-filled SMS message",
      ar: "رسالة نصية جاهزة",
    },
  },
  {
    id: "wifi",
    icon: Wifi,
    title: { en: "WiFi", ar: "واي فاي" },
    description: {
      en: "WiFi network credentials for easy connection",
      ar: "بيانات شبكة الواي فاي للاتصال السهل",
    },
  },
  {
    id: "vcard",
    icon: User,
    title: { en: "vCard", ar: "جهة اتصال" },
    description: {
      en: "Contact card with name, phone, email, and more",
      ar: "بطاقة اتصال بالاسم والهاتف والبريد والمزيد",
    },
  },
];

export default async function TypesPage({ params }: PageProps<"/[lang]/types">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = getDictionary(lang);

  return (
    <>
      <SiteHeader locale={lang} dict={dict.nav} />
      <main id="main" className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="mb-12 text-center">
          <h1 className="mb-4 text-4xl font-black tracking-tight text-ink uppercase sm:text-5xl">
            {lang === "ar" ? "أنواع QR" : "QR Types"}
          </h1>
          <p className="text-lg text-ink/80">
            {lang === "ar"
              ? "اختر نوع QR code اللي يناسب احتياجك"
              : "Choose the QR code type that fits your needs"}
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {qrTypes.map((type) => {
            const Icon = type.icon;
            return (
              <Link
                key={type.id}
                href={`/${lang}#generator`}
                className="group rounded-3xl border-3 border-ink bg-paper p-6 shadow-brutal transition-all hover:-translate-y-1 hover:shadow-brutal-lg"
              >
                <div className="mb-4 grid size-16 place-items-center rounded-2xl border-2 border-ink bg-mint">
                  <Icon className="size-8 text-ink" />
                </div>
                <h2 className="mb-2 text-2xl font-black uppercase text-ink">
                  {type.title[lang]}
                </h2>
                <p className="text-ink/80">
                  {type.description[lang]}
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
