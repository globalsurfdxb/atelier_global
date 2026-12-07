import type { Metadata, Viewport } from "next";
import { Architects_Daughter, Krona_One, Montserrat } from "next/font/google";
import "@/app/globals.css";

const krona = Krona_One({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-body",
  display: "swap",
});

// Used only to letter the hand-drawn floor plan in the hero canvas.
const architects = Architects_Daughter({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-sketch",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  title: "Atelier Imad Syed",
  description:
    "Atelier Imad Syed is an award-winning UAE-based architectural studio creating bespoke, innovative spaces that blend emotion, functionality and timeless design.",
  robots: {
    index: false,
    follow: false,
    googleBot: { index: false, follow: false },
  },
};

export const viewport: Viewport = { colorScheme: "light" };

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${krona.variable} ${montserrat.variable} ${architects.variable}`}>
      <body>{children}</body>
    </html>
  );
}
