import type { FooterCell, Link } from "./types";

export const logo = {
  dark: "/assets/logos/logo-dark.svg",
  light: "/assets/logos/logo-light.svg",
  alt: "Atelier Imad Syed",
};

export const navLinks: Link[] = [
  { label: "Portfolio", href: "#portfolio" },
  { label: "Studio", href: "#studio" },
  { label: "Journal", href: "#" },
  { label: "Contact", href: "#contact" },
];

export const studioAddress = ["Office 1001, SIT Tower", "Dubai Silicon Oasis, Dubai, UAE"];

export const contactLinks: Link[] = [
  { label: "+971 4 379 8248", href: "tel:+97143798248" },
  { label: "+971 56 403 0860", href: "tel:+971564030860" },
  { label: "info@atelierimadsyed.com", href: "mailto:info@atelierimadsyed.com" },
];

export const footerData: {
  tag: string;
  title: string;
  cta: { lines: string[]; href: string };
  cells: FooterCell[];
  legal: string;
} = {
  tag: "Contact",
  title: "Let’s Build Together.",
  cta: { lines: ["Start a", "project"], href: "mailto:info@atelierimadsyed.com" },
  cells: [
    { title: "Studio", kind: "text", lines: studioAddress },
    { title: "Call", kind: "links", links: contactLinks.slice(0, 2) },
    { title: "Write", kind: "links", links: contactLinks.slice(2) },
    {
      title: "Instagram",
      kind: "social",
      links: [
        {
          label: "@atelierimadsyed",
          href: "https://www.instagram.com/atelierimadsyed/",
          ariaLabel: "Atelier Imad Syed on Instagram",
        },
        {
          label: "@imadsyed",
          href: "https://www.instagram.com/imadsyed/",
          ariaLabel: "Imad Syed on Instagram",
        },
      ],
    },
  ],
  legal: "© 2026 Atelier Imad Syed. All rights reserved.",
};
