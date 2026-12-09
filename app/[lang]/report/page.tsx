import { notFound } from "next/navigation";
import Link from "next/link";
import { AlertTriangle, Mail } from "lucide-react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { isLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";

export default async function ReportPage({ params }: PageProps<"/[lang]/report">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = getDictionary(lang);

  return (
    <>
      <SiteHeader locale={lang} dict={dict.nav} />
      <main id="main" className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
        <div className="mb-12 text-center">
          <div className="mb-6 grid size-20 place-items-center rounded-2xl border-3 border-ink bg-orange mx-auto">
            <AlertTriangle className="size-10 text-ink" />
          </div>
          <h1 className="mb-4 text-4xl font-black tracking-tight text-ink uppercase sm:text-5xl">
            {lang === "ar" ? "إبلاغ عن إساءة" : "Report Abuse"}
          </h1>
          <p className="text-lg text-ink/80">
            {lang === "ar"
              ? "ساعدنا في الحفاظ على أمان QR Studio"
              : "Help us keep QR Studio safe"}
          </p>
        </div>

        <div className="rounded-3xl border-3 border-ink bg-paper p-8 shadow-brutal">
          <h2 className="mb-6 text-2xl font-black uppercase text-ink">
            {lang === "ar" ? "أبلغ عن محتوى ضار" : "Report Harmful Content"}
          </h2>
          
          <div className="space-y-6">
            <div>
              <label className="mb-2 block font-bold uppercase text-ink">
                {lang === "ar" ? "عنوان URL المشبوه" : "Suspicious URL"}
              </label>
              <input
                type="url"
                placeholder="https://example.com"
                className="w-full rounded-xl border-2 border-ink bg-white px-4 py-3 focus:outline-none focus:ring-2 focus:ring-mint"
              />
            </div>

            <div>
              <label className="mb-2 block font-bold uppercase text-ink">
                {lang === "ar" ? "نوع الإساءة" : "Type of Abuse"}
              </label>
              <select className="w-full rounded-xl border-2 border-ink bg-white px-4 py-3 focus:outline-none focus:ring-2 focus:ring-mint">
                <option value="malware">
                  {lang === "ar" ? "برامج ضارة" : "Malware"}
                </option>
                <option value="phishing">
                  {lang === "ar" ? "تصيد" : "Phishing"}
                </option>
                <option value="spam">
                  {lang === "ar" ? "بريد مزعج" : "Spam"}
                </option>
                <option value="other">
                  {lang === "ar" ? "أخرى" : "Other"}
                </option>
              </select>
            </div>

            <div>
              <label className="mb-2 block font-bold uppercase text-ink">
                {lang === "ar" ? "الوصف" : "Description"}
              </label>
              <textarea
                rows={4}
                placeholder={lang === "ar" ? "اشرح المشكلة..." : "Describe the issue..."}
                className="w-full rounded-xl border-2 border-ink bg-white px-4 py-3 focus:outline-none focus:ring-2 focus:ring-mint"
              />
            </div>

            <button className="w-full rounded-full border-3 border-ink bg-mint px-8 py-4 font-black uppercase text-ink shadow-brutal transition-all hover:-translate-y-1 hover:shadow-brutal-lg">
              {lang === "ar" ? "إرسال البلاغ" : "Submit Report"}
            </button>
          </div>
        </div>

        <div className="mt-8 rounded-3xl border-3 border-ink bg-paper p-6 shadow-brutal">
          <div className="flex items-start gap-4">
            <div className="grid size-12 place-items-center rounded-xl border-2 border-ink bg-orange shrink-0">
              <Mail className="size-6 text-ink" />
            </div>
            <div>
              <h3 className="mb-2 text-xl font-black uppercase text-ink">
                {lang === "ar" ? "اتصل بنا مباشرة" : "Contact Us Directly"}
              </h3>
              <p className="text-ink/80">
                {lang === "ar"
                  ? "للحالات العاجلة، راسلنا على: report@qrstudio.com"
                  : "For urgent cases, email us at: report@qrstudio.com"}
              </p>
            </div>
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
