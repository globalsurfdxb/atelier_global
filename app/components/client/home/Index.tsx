import Hero from "./sections/Hero";
import Overview from "./sections/Overview";
import Portfolio from "./sections/Portfolio";
import { heroData, overviewData, portfolioData } from "./data";

const Index = () => {
  return (
    <>
      <Hero data={heroData} />
      <Overview data={overviewData} />
      <Portfolio data={portfolioData} />
    </>
  );
};

export default Index;
