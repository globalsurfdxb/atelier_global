import type { Metadata } from "next";
import Index from "@/app/components/client/v2/home/Index";

export const metadata: Metadata = {
  title: "Atelier Imad Syed — Architecture as experience.",
  description:
    "Atelier Imad Syed is an award-winning UAE-based architectural studio creating bespoke, innovative spaces that blend emotion, functionality and timeless design.",
};

const page = () => {
  return <Index />;
};

export default page;
