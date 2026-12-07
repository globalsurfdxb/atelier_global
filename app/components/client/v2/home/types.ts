export type HeroHotspot = {
  label: string;
  detail: string;
  href: string;
  /** Position in the hero photograph's pixel space (see hero/geometry.ts). */
  x: number;
  y: number;
  /** Label sits to the left of the dot. */
  left?: boolean;
};

export type HeroData = {
  caption: { title: string; note: string };
  headline: string[];
  steps: string[];
  images: { clay: string; photo: string; photoAlt: string; lines?: string };
  hotspots: HeroHotspot[];
};

export type StatementData = {
  /** Segments of the statement; `accent` segments are set in terracotta. */
  text: { t: string; accent?: boolean }[];
  cta: { text: string; href: string };
};

export type PortfolioProject = {
  name: string;
  location: string;
  image: string;
};

export type PortfolioData = {
  tag: string;
  title: string;
  allProjects: { text: string; href: string };
  openProject: { text: string; href: string };
  projects: PortfolioProject[];
};
