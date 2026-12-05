import type { ContactLink, FooterGroup, NavLink } from "./types";

export const logo = {
  dark: "/assets/logos/logo-dark.svg",
  light: "/assets/logos/logo-light.svg",
  alt: "Atelier Imad Syed",
};

export const navLinks: NavLink[] = [
  { label: "Portfolio", href: "#portfolio" },
  { label: "Studio", href: "#" },
  { label: "Journal", href: "#" },
  { label: "Contact", href: "#" },
];

export const contactLinks: ContactLink[] = [
  { label: "+971 4 379 8248", href: "tel:+97143798248" },
  { label: "+971 56 403 0860", href: "tel:+971564030860" },
  { label: "info@atelierimadsyed.com", href: "mailto:info@atelierimadsyed.com" },
];

export const footerData = {
  title: "Let’s Build Together.",
  cta: { text: "Start a Project", href: "#" },
  groups: [
    {
      title: "Studio",
      address: ["Office 1001, SIT Tower,", "Dubai Silicon Oasis,", "Dubai, UAE"],
    },
    {
      title: "Call",
      links: [
        { label: "+971 4 379 8248", href: "tel:+97143798248" },
        { label: "+971 56 403 0860", href: "tel:+971564030860" },
      ],
    },
    {
      title: "Write",
      links: [{ label: "info@atelierimadsyed.com", href: "mailto:info@atelierimadsyed.com" }],
    },
    {
      title: "Quick Links",
      ariaLabel: "Quick links",
      links: [
        { label: "Portfolio", href: "#portfolio" },
        { label: "Studio", href: "#" },
        { label: "Journal", href: "#" },
      ],
    },
    {
      title: "Social",
      ariaLabel: "Social media",
      links: [
        { label: "Instagram", href: "#" },
        { label: "LinkedIn", href: "#" },
        { label: "Facebook", href: "#" },
        { label: "YouTube", href: "#" },
      ],
    },
  ] as FooterGroup[],
  copyright: "© 2026 Atelier Imad Syed.",
  rights: "All rights reserved.",
};
