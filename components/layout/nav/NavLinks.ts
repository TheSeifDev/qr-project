export type NavPlacement = "header" | "footer" | "none";

export type NavLink = {
  id: string;
  label: { en: string; ar: string };
  href: string;
  ready: boolean;
  placement: NavPlacement;
  group?: string;
  footerSection?: "learn" | "legal" | "support" | "company";
};

export const NAV_LINKS: NavLink[] = [
  // Header - Primary (user journeys)
  { id: "generator", label: { en: "Generator", ar: "المنشئ" }, href: "/#generator", ready: true, placement: "header" },
  { id: "types", label: { en: "Types", ar: "الأنواع" }, href: "/types", ready: false, placement: "header" },
  { id: "templates", label: { en: "Templates", ar: "القوالب" }, href: "/templates", ready: false, placement: "header" },
  { id: "manage", label: { en: "Manage", ar: "إدارة" }, href: "/manage", ready: false, placement: "header" },
  
  // Header - Tools menu
  {
    id: "tools",
    label: { en: "Tools", ar: "أدوات" },
    href: "#",
    ready: false,
    placement: "header",
    group: "tools",
  },
  { id: "inspect", label: { en: "Inspect", ar: "فحص" }, href: "/inspect", ready: false, placement: "header", group: "tools" },
  { id: "bulk", label: { en: "Bulk", ar: "مجموعات" }, href: "/bulk", ready: false, placement: "header", group: "tools" },
  { id: "how-it-works", label: { en: "How it works", ar: "كيف يعمل" }, href: "/how-it-works", ready: false, placement: "header", group: "tools" },
  
  // Footer - Learn
  { id: "faq", label: { en: "FAQ", ar: "أسئلة" }, href: "/faq", ready: false, placement: "footer", footerSection: "learn" },
  { id: "compare", label: { en: "Compare", ar: "مقارنة" }, href: "/compare", ready: false, placement: "footer", footerSection: "learn" },
  { id: "how-it-works-footer", label: { en: "How it works", ar: "كيف يعمل" }, href: "/how-it-works", ready: false, placement: "footer", footerSection: "learn" },
  
  // Footer - Legal
  { id: "privacy", label: { en: "Privacy", ar: "الخصوصية" }, href: "/privacy", ready: false, placement: "footer", footerSection: "legal" },
  { id: "terms", label: { en: "Terms", ar: "الشروط" }, href: "/terms", ready: false, placement: "footer", footerSection: "legal" },
  
  // Footer - Support
  { id: "report", label: { en: "Report", ar: "إبلاغ" }, href: "/report", ready: false, placement: "footer", footerSection: "support" },
  
  // Footer - Company
  { id: "about", label: { en: "About", ar: "عنّا" }, href: "/about", ready: false, placement: "footer", footerSection: "company" },
  { id: "contact", label: { en: "Contact", ar: "تواصل" }, href: "/contact", ready: false, placement: "footer", footerSection: "company" },
  
  // Not linked globally (reached through flows)
  { id: "create-url", label: { en: "Create URL", ar: "إنشاء رابط" }, href: "/create/url", ready: false, placement: "none" },
  { id: "create-text", label: { en: "Create Text", ar: "إنشاء نص" }, href: "/create/text", ready: false, placement: "none" },
  { id: "create-email", label: { en: "Create Email", ar: "إنشاء بريد" }, href: "/create/email", ready: false, placement: "none" },
  { id: "create-phone", label: { en: "Create Phone", ar: "إنشاء هاتف" }, href: "/create/phone", ready: false, placement: "none" },
  { id: "create-sms", label: { en: "Create SMS", ar: "إنشاء رسالة" }, href: "/create/sms", ready: false, placement: "none" },
  { id: "create-wifi", label: { en: "Create WiFi", ar: "إنشاء واي فاي" }, href: "/create/wifi", ready: false, placement: "none" },
  { id: "create-vcard", label: { en: "Create vCard", ar: "إنشاء جهة اتصال" }, href: "/create/vcard", ready: false, placement: "none" },
  { id: "manage-slug", label: { en: "Manage QR", ar: "إدارة QR" }, href: "/manage/[slug]", ready: false, placement: "none" },
  { id: "redirect-slug", label: { en: "Redirect", ar: "تحويل" }, href: "/r/[slug]", ready: false, placement: "none" },
];

export function getReadyLinks(): NavLink[] {
  return NAV_LINKS.filter((link) => link.ready);
}

export function getToolLinks(): NavLink[] {
  return NAV_LINKS.filter((link) => link.group === "tools" && link.ready);
}

export function getHeaderLinks(): NavLink[] {
  return NAV_LINKS.filter((link) => link.placement === "header" && link.ready && !link.group);
}

export function getFooterLinks(): NavLink[] {
  return NAV_LINKS.filter((link) => link.placement === "footer" && link.ready);
}

export function getFooterSection(section: "learn" | "legal" | "support" | "company"): NavLink[] {
  return NAV_LINKS.filter((link) => link.footerSection === section && link.ready);
}
