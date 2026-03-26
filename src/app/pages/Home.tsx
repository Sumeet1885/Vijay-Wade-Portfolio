import { lazy, Suspense, useEffect } from "react";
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
    const scrollTarget = sessionStorage.getItem("scrollTarget");

    if (!scrollTarget) {
      // Normal home load — go to top
      window.scrollTo(0, 0);
      return;
    }

    // Consume the target immediately so it doesn't fire again on re-mount
    sessionStorage.removeItem("scrollTarget");

    if (scrollTarget === "contact") {
      // Contact needs all lazy sections loaded first
      window.scrollTo({ top: document.body.scrollHeight, behavior: "instant" });

      let lastHeight = document.body.scrollHeight;
      let stableCount = 0;

      const waitForStable = () => {
        const currentHeight = document.body.scrollHeight;
        window.scrollTo({ top: currentHeight, behavior: "instant" });

        if (currentHeight === lastHeight) {
          stableCount++;
        } else {
          stableCount = 0;
          lastHeight = currentHeight;
        }

        if (stableCount >= 3) {
          const el = document.getElementById("contact");
          if (el) {
            const top = el.getBoundingClientRect().top + window.scrollY - 30;
            window.scrollTo({ top: 0, behavior: "instant" });
            requestAnimationFrame(() => {
              window.scrollTo({ top, behavior: "smooth" });
            });
          }
        } else {
          setTimeout(waitForStable, 150);
        }
      };

      setTimeout(waitForStable, 100);
      return;
    }

    // For all other sections: retry until the lazy element appears in the DOM
    const tryScroll = (attemptsLeft: number) => {
      const el = document.getElementById(scrollTarget);
      if (el) {
        const top = el.getBoundingClientRect().top + window.scrollY - 30;
        window.scrollTo({ top, behavior: "smooth" });
      } else if (attemptsLeft > 0) {
        setTimeout(() => tryScroll(attemptsLeft - 1), 200);
      }
    };

    // Delay to let lazy components begin rendering
    setTimeout(() => tryScroll(15), 300);
  }, []); // runs once on mount — that's exactly what we need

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