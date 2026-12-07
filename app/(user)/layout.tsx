import type { Metadata } from "next";
import LenisProvider from "../components/client/layout/LenisProvider";
import Header from "../components/client/layout/Header";
import Footer from "../components/client/layout/Footer";
import IntroLoader from "../components/client/intro/IntroLoader";

export const metadata: Metadata = {
  title: "Atelier Imad Syed",
  description: "Award-Winning Architectural Consultancy. Dubai",
};

export default function UserLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <LenisProvider>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <IntroLoader />
      <Header />
      <main id="main">{children}</main>
      <Footer />
    </LenisProvider>
  );
}
