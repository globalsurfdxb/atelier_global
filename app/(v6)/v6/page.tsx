import type { Metadata } from "next";
import HomeV6 from "@/app/components/client/v6/HomeV6";

export const metadata: Metadata = {
  title: "Atelier Imad Syed — Architecture as experience.",
  description:
    "Atelier Imad Syed is an award-winning UAE-based architectural studio creating bespoke, innovative spaces that blend emotion, functionality and timeless design.",
};

const page = () => {
  return <HomeV6 />;
};

export default page;
