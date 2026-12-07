export type NavLink = {
  label: string;
  href: string;
};

export type ContactLink = {
  label: string;
  href: string;
};

export type FooterGroup = {
  title: string;
  ariaLabel?: string;
  links?: NavLink[];
  address?: string[];
};
