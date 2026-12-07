export type Link = {
  label: string;
  href: string;
};

export type FooterCell =
  | { title: string; kind: "text"; lines: string[] }
  | { title: string; kind: "links"; links: Link[] }
  | { title: string; kind: "social"; links: (Link & { ariaLabel: string })[] };
