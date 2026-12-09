export type NavLink = {
  id: string;
  label: { en: string; ar: string };
  href: string;
  ready: boolean;
  group?: string;
};

export const NAV_LINKS: NavLink[] = [
  { id: "generator", label: { en: "Generator", ar: "المنشئ" }, href: "/#generator", ready: true },
  { id: "types", label: { en: "Types", ar: "الأنواع" }, href: "/types", ready: false },
  { id: "templates", label: { en: "Templates", ar: "القوالب" }, href: "/templates", ready: false },
  {
    id: "tools",
    label: { en: "Tools", ar: "أدوات" },
    href: "#",
    ready: false,
    group: "tools",
  },
  { id: "inspect", label: { en: "Inspect", ar: "فحص" }, href: "/inspect", ready: false, group: "tools" },
  { id: "bulk", label: { en: "Bulk", ar: "مجموعات" }, href: "/bulk", ready: false, group: "tools" },
  { id: "how-it-works", label: { en: "How it works", ar: "كيف يعمل" }, href: "/how-it-works", ready: false, group: "tools" },
  { id: "faq", label: { en: "FAQ", ar: "أسئلة" }, href: "/faq", ready: false },
  { id: "manage", label: { en: "Manage", ar: "إدارة" }, href: "/manage", ready: false },
];

export function getReadyLinks(): NavLink[] {
  return NAV_LINKS.filter((link) => link.ready);
}

export function getToolLinks(): NavLink[] {
  return NAV_LINKS.filter((link) => link.group === "tools" && link.ready);
}
