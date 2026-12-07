import type { Metadata } from "next";
import LenisProvider from "../components/client/layout/LenisProvider";
import IntroLoader from "../components/client/v2/intro/IntroLoader";
import Header from "../components/client/v2/layout/Header";
import Footer from "../components/client/v2/layout/Footer";

export const metadata: Metadata = {
  title: "Atelier Imad Syed",
  description: "Award-Winning Architectural Consultancy. Dubai",
};

/** Layout for the v2 homepage concept (logo intro, drawing-sheet header/footer). */
export default function V2Layout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <LenisProvider>
      <div className="w-full overflow-x-clip bg-paper font-body text-ink antialiased">
        <a
          href="#main"
          className="absolute -top-20 left-4 z-120 bg-paper px-4 py-3 text-[12px] text-ink focus:top-4"
        >
          Skip to content
        </a>
        <IntroLoader />
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </div>
    </LenisProvider>
  );
}
