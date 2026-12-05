export type HeroNavLine = {
  kind: "horizontal" | "diagonal" | "vertical";
  origin?: "from-left" | "from-right";
  angle?: string;
  step: number;
  left: number;
  top: number;
  width?: number;
  height?: number;
};

export type HeroNavItem = {
  label: string;
  href: string;
  labelSide: "label-right" | "label-left" | "label-below";
  step: number;
  left: number;
  top: number;
};

export type HeroData = {
  titleLines: string[];
  tagline: string;
  cta: { text: string; link: string };
  canvasLabel: string;
  overlayOpacity: number;
  frameCount: number;
  frameSize: { width: number; height: number };
  navLines: HeroNavLine[];
  navItems: HeroNavItem[];
};

export type OverviewData = {
  tag: string;
  text: string;
  cta: { text: string; link: string };
  lensImage: string;
  pointerParallax: boolean;
};

export type PortfolioProject = {
  name: string;
  image: string;
  alt: string;
  link: string;
};

export type PortfolioData = {
  tag: string;
  allProjects: { text: string; link: string };
  slideTint: number;
  projects: PortfolioProject[];
};

export type SketchBoxOptions = { tier?: number; nohatch?: boolean; tone?: number; hd?: number };
export type SketchBox = [number, number, number, number, number, number, SketchBoxOptions?];
export type Vec3 = [number, number, number];
export type SketchDetail = [Vec3, Vec3, number, number];

export type SketchModel = {
  seed: number;
  light?: Vec3;
  target: [Vec3, Vec3];
  cam: { yaw: [number, number]; pitch: [number, number]; dist: [number, number] };
  f: [number, number];
  cx: number;
  cy: number;
  aspect: number;
  boxes: SketchBox[];
  details: SketchDetail[];
};
