import type { Metadata } from "next";
import HomeV7 from "@/app/components/client/v7/HomeV7";

export const metadata: Metadata = {
  title: "Atelier Imad Syed — Architecture as experience.",
  description:
    "Atelier Imad Syed is an award-winning UAE-based architectural studio creating bespoke, innovative spaces that blend emotion, functionality and timeless design.",
};

const page = () => {
  return <HomeV7 />;
};

export default page;
