import type { HeroData, PortfolioData, StatementData } from "./types";

/*
 * Image paths: the concept (index 5.html) referenced its own img/ folder, which
 * was not supplied. Until those files are added, the hero uses frames from the
 * previous scroll sequence and the portfolio uses the existing project shots.
 * Expected concept files → suggested location:
 *   img/lines.png        → /assets/images/home/hero/lines.png   (only shown when WebGL is unavailable)
 *   img/clay.jpg         → /assets/images/home/hero/clay.jpg
 *   img/photo.jpg        → /assets/images/home/hero/photo.jpg   (2400 × 1243; hotspots and the 3D model are aligned to it)
 *   img/p_cemento.jpg, p_veil.jpg, p_desertrose.jpg, p_retreat.jpg → /assets/images/home/portfolio/
 */

export const heroData: HeroData = {
  caption: { title: "Where creativity meets precision.", note: "Scroll to explore" },
  headline: ["Architecture", "as experience."],
  steps: ["Sketch", "Form", "Model", "Reality"],
  images: {
    clay: "/assets/images/home/hero/frames/frame-100.webp",
    photo: "/assets/images/home/hero/frames/frame-140.webp",
    photoAlt: "Villa by Atelier Imad Syed",
  },
  hotspots: [
    { label: "Studio", detail: "Who we are", href: "#studio", x: 528, y: 480 },
    { label: "People", detail: "The team behind the work", href: "#people", x: 1236, y: 504 },
    { label: "Portfolio", detail: "A curated collection of works", href: "#portfolio", x: 1944, y: 684, left: true },
    { label: "Journal", detail: "Stories and insights", href: "#", x: 1290, y: 880 },
  ],
};

export const statementData: StatementData = {
  text: [
    { t: "Atelier Imad Syed", accent: true },
    {
      t: " is an award-winning architectural consultancy — a visionary collective of architects, designers, and engineers united by a shared passion for crafting spaces that ",
    },
    { t: "transcend convention and awaken the senses.", accent: true },
  ],
  cta: { text: "Discover the studio →", href: "#studio" },
};

export const portfolioData: PortfolioData = {
  tag: "Portfolio",
  title: "A curated collection of works",
  allProjects: { text: "View all projects →", href: "#portfolio" },
  openProject: { text: "Open project ↗", href: "#portfolio" },
  projects: [
    { name: "Maison Cemento", location: "Jebel Ali Hills, Dubai", image: "/assets/images/home/portfolio/portfolio-1.jpg" },
    { name: "The Floating Veil", location: "Al Awir First, Dubai", image: "/assets/images/home/portfolio/portfolio-2.jpg" },
    { name: "Desert Rose", location: "Al Warqa'a, Dubai", image: "/assets/images/home/portfolio/portfolio-3.jpg" },
    { name: "A Mid-Century Retreat", location: "Al Rahmaniya, Sharjah", image: "/assets/images/home/portfolio/portfolio-4.jpg" },
  ],
};
