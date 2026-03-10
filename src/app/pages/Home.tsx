import { Hero } from "../components/Hero";
import { About } from "../components/About";
import { Services } from "../components/Services";
import { CaseStudies } from "../components/CaseStudies";
import { ProductSnippets } from "../components/ProductSnippets";
import { BlogSnippets } from "../components/BlogSnippets";
import { RecommendationsSection } from "../components/RecommendationsSection";
import { useHandleScrollOnLoad } from "../hooks/useScrollToSection";
import { ExploreSection } from "../components/ExploreSection";
import { SEO } from "../../seo/SEO";
import { personSchema } from "../../seo/schema/schemas";
import { websiteSchema } from "../../seo/schema/schemas";

const MetaData = {
  title: "Vijay Wade | Agile Coach & Founder — India",
  description:
    "Founder at AgileWaters Consulting & Recrui8. 20+ years helping teams build better products through Agile coaching, leadership mentoring, and transformation.",
  keywords:
    "Agile Coach India, Agile Consultant, Scrum Master, Kanban Trainer, Leadership Mentor, Organizational Agility",
  image: "https://yourdomain.com/og/home.jpg",
  url: `${window.location.origin}/`,
  type: "website",
};

export function Home() {
  useHandleScrollOnLoad();
  return (
    <>
      <SEO {...MetaData} schema={[personSchema, websiteSchema]} />
      <Hero />
      <About />
      <Services />
      <CaseStudies />
      <ProductSnippets />
      <BlogSnippets />
      <ExploreSection />

      <RecommendationsSection />
    </>
  );
}
