import type { Metadata } from "next";
import LenisProvider from "../components/client/layout/LenisProvider";
import Header from "../components/client/layout/Header";
import Footer from "../components/client/layout/Footer";
import IntroAnimation from "../components/client/animations/IntroAnimation";

export const metadata: Metadata = {
  title: "Atelier Imad Syed",
  description: "Award-Winning Architectural Consultancy. Dubai",
};

export default function UserLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <LenisProvider>
      <div id="top" className="w-full font-geist text-primary bg-white antialiased">
        <a
          href="#main"
          className="absolute left-4 -top-20 z-300 bg-white text-primary px-4 py-3 text-12 focus:top-24"
        >
          Skip to content
        </a>
        <IntroAnimation />
        <Header />
        <main id="main" className="static">
          {children}
        </main>
        <Footer />
      </div>
    </LenisProvider>
  );
}
