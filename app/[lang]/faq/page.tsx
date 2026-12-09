import { notFound } from "next/navigation";
import Link from "next/link";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { isLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";

const faqs = [
  {
    question: {
      en: "Is QR Studio free?",
      ar: "هل QR Studio مجاني؟",
    },
    answer: {
      en: "Yes! QR Studio is completely free with no hidden costs, no sign-up required, and no ads.",
      ar: "نعم! QR Studio مجاني تماماً بدون تكاليف مخفية، بدون تسجيل، وبدون إعلانات.",
    },
  },
  {
    question: {
      en: "What QR types are supported?",
      ar: "ما هي أنواع QR المدعومة؟",
    },
    answer: {
      en: "We support 7 types: URL, Text, Email, Phone, SMS, WiFi, and vCard.",
      ar: "ندعم 7 أنواع: رابط، نص، بريد إلكتروني، هاتف، رسالة نصية، واي فاي، وجهة اتصال.",
    },
  },
  {
    question: {
      en: "Can I customize the QR code design?",
      ar: "هل يمكنني تخصيص تصميم رمز QR؟",
    },
    answer: {
      en: "Yes! You can customize colors, dot style, corner style, size, margin, and error correction level.",
      ar: "نعم! يمكنك تخصيص الألوان ونمط النقاط والزوايا والحجم والهامش ومستوى تصحيح الأخطاء.",
    },
  },
  {
    question: {
      en: "What download formats are available?",
      ar: "ما هي صيغ التنزيل المتاحة؟",
    },
    answer: {
      en: "You can download QR codes as PNG, SVG, or WebP.",
      ar: "يمكنك تنزيل رموز QR بصيغة PNG أو SVG أو WebP.",
    },
  },
  {
    question: {
      en: "Are the QR codes scannable?",
      ar: "هل رموز QR قابلة للمسح؟",
    },
    answer: {
      en: "Yes! All QR codes are tested to ensure they are scannable. Use high contrast colors for best results.",
      ar: "نعم! جميع رموز QR مختبرة لضمان قابليتها للمسح. استخدم ألوان متباينة للحصول على أفضل النتائج.",
    },
  },
  {
    question: {
      en: "Do I need to create an account?",
      ar: "هل أحتاج لإنشاء حساب؟",
    },
    answer: {
      en: "No. You can generate QR codes without creating an account.",
      ar: "لا. يمكنك إنشاء رموز QR بدون إنشاء حساب.",
    },
  },
];

export default async function FaqPage({ params }: PageProps<"/[lang]/faq">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = getDictionary(lang);

  return (
    <>
      <SiteHeader locale={lang} dict={dict.nav} />
      <main id="main" className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
        <div className="mb-12 text-center">
          <h1 className="mb-4 text-4xl font-black tracking-tight text-ink uppercase sm:text-5xl">
            {lang === "ar" ? "الأسئلة الشائعة" : "FAQ"}
          </h1>
          <p className="text-lg text-ink/80">
            {lang === "ar"
              ? "إجابات لأكثر الأسئلة شيوعاً"
              : "Answers to the most common questions"}
          </p>
        </div>

        <div className="space-y-6">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="rounded-3xl border-3 border-ink bg-paper p-6 shadow-brutal"
            >
              <h2 className="mb-3 text-xl font-black uppercase text-ink">
                {faq.question[lang]}
              </h2>
              <p className="text-lg text-ink/80">
                {faq.answer[lang]}
              </p>
            </div>
          ))}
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
