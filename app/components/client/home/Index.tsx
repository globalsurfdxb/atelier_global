import Hero from "./sections/Hero";
import Statement from "./sections/Statement";
import Portfolio from "./sections/Portfolio";
import { heroData, portfolioData, statementData } from "./data";

const Index = () => {
  return (
    <>
      <Hero data={heroData} />
      <Statement data={statementData} />
      <Portfolio data={portfolioData} />
    </>
  );
};

export default Index;
