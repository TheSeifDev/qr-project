export const en = {
  meta: {
    title: "QR Studio — Free QR code generator",
    description:
      "Create styled QR codes for links, text, WiFi, contacts and more. Free, fast, no sign-up and no ads.",
  },
  nav: {
    home: "QR Studio home",
    switchLanguage: "Switch to Arabic",
    otherLanguageName: "العربية",
  },
  hero: {
    headline: [
      { text: "Your" },
      { text: "QR", style: "boxed" as const },
      { text: "starts" },
      { text: "here", style: "accent" as const },
    ],
    subtitle:
      "Free, fast and ad-free. Pick a type, style it, check it scans, then download it.",
    explore: "Explore Now",
    ribbon: "Start Now",
    scanMe: "Scan Me",
  },
  generator: {
    title: "Build your QR code",
  },
};

export type Dictionary = typeof en;
