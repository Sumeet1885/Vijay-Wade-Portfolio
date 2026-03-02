import { Hero } from "../components/Hero";
import { About } from "../components/About";
import { Services } from "../components/Services";
import { CaseStudies } from "../components/CaseStudies";
import { ProductSnippets } from "../components/ProductSnippets";
import { BlogSnippets } from "../components/BlogSnippets";
import { RecommendationsSection } from "../components/RecommendationsSection";
import { useHandleScrollOnLoad } from "../hooks/useScrollToSection";

export function Home() {
  useHandleScrollOnLoad();
  return (
    <>
      <Hero />
      <About />
      <Services />
      <CaseStudies />
      <ProductSnippets />
      <BlogSnippets />
      <RecommendationsSection />
    </>
  );
}
