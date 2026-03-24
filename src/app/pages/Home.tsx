import { lazy, Suspense, useEffect, useState, useRef } from "react";
import { useHandleScrollOnLoad } from "../hooks/useScrollToSection";
import { SEO } from "../../seo/SEO";
import { personSchema, websiteSchema } from "../../seo/schema/schemas";

import { Hero } from "../components/Hero";

const About = lazy(() =>
  import("../components/About").then((m) => ({ default: m.About })),
);
const Services = lazy(() =>
  import("../components/Services").then((m) => ({ default: m.Services })),
);
const CaseStudies = lazy(() =>
  import("../components/CaseStudies").then((m) => ({ default: m.CaseStudies })),
);
const ProductSnippets = lazy(() =>
  import("../components/ProductSnippets").then((m) => ({
    default: m.ProductSnippets,
  })),
);
const BlogSnippets = lazy(() =>
  import("../components/BlogSnippets").then((m) => ({
    default: m.BlogSnippets,
  })),
);
const ExploreSection = lazy(() =>
  import("../components/ExploreSection").then((m) => ({
    default: m.ExploreSection,
  })),
);
const RecommendationsSection = lazy(() =>
  import("../components/RecommendationsSection").then((m) => ({
    default: m.RecommendationsSection,
  })),
);

function LazySection({ children, minHeight = "50vh" }: { children: React.ReactNode, minHeight?: string }) {
  const [visited, setVisited] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVisited(true);
          obs.disconnect();
        }
      },
      { rootMargin: "200px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div ref={ref} style={{ minHeight }}>
      {visited ? children : null}
    </div>
  );
}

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

export default function Home() {
  useHandleScrollOnLoad();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <SEO {...MetaData} schema={[personSchema, websiteSchema]} />

      <Hero />
      <Suspense fallback={<div style={{ height: "400px" }} />}>
        <About />
        <LazySection minHeight="80vh">
          <Services />
        </LazySection>
        <LazySection>
          <CaseStudies />
        </LazySection>
        <LazySection>
          <ProductSnippets />
        </LazySection>
        <LazySection>
          <BlogSnippets />
        </LazySection>
        <LazySection>
          <ExploreSection />
        </LazySection>
        <LazySection>
          <RecommendationsSection />
        </LazySection>
      </Suspense>
    </>
  );
}
