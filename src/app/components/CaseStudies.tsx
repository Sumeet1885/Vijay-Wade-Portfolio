import { Link } from "react-router";
import { useEffect, useRef, useState } from "react";
import { usePopularCaseStudies } from "../../hooks/useCaseStudies";
import {
  ArrowRight,
} from "lucide-react";

import {CaseStudyCard} from "./ui/CaseStudyCard"

function useInView(threshold = 0.2) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, visible };
}







function SkeletonCard() {
  return (
    <div className="bg-zinc-950 rounded-2xl overflow-hidden shadow-2xl animate-pulse">
      <div className="grid lg:grid-cols-2 gap-0">
        <div
          className="aspect-video lg:h-auto bg-zinc-900"
          style={{ minHeight: "400px" }}
        />
        <div className="p-8 flex flex-col gap-5">
          <div className="flex gap-6 pb-6 border-b border-zinc-800">
            <div className="h-4 w-28 bg-zinc-800 rounded-full" />
            <div className="h-4 w-20 bg-zinc-800 rounded-full" />
          </div>
          <div className="h-5 w-24 bg-zinc-800 rounded-full" />
          <div className="space-y-2">
            <div className="h-3 w-full bg-zinc-800 rounded-full" />
            <div className="h-3 w-5/6 bg-zinc-800 rounded-full" />
          </div>
          <div className="h-5 w-24 bg-zinc-800 rounded-full" />
          <div className="space-y-2">
            <div className="h-3 w-full bg-zinc-800 rounded-full" />
            <div className="h-3 w-4/5 bg-zinc-800 rounded-full" />
          </div>
          <div className="grid grid-cols-2 gap-4 p-6 bg-zinc-900 rounded-xl">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="flex flex-col items-center gap-2">
                <div className="h-8 w-16 bg-zinc-800 rounded-full" />
                <div className="h-3 w-20 bg-zinc-800 rounded-full" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function CaseStudies() {
  const { caseStudies, loading, error } = usePopularCaseStudies();
  const { ref, visible } = useInView(0.2);

  return (
    <section id="case-studies" className="py-20 bg-zinc-900">
      <div className="container mx-auto px-4 lg:px-8">
        <div
          ref={ref}
          className="text-center mb-16"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(50px)",
            transition: "opacity 0.8s ease, transform 0.8s ease",
          }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Case Studies
          </h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto mb-6" />
          <p className="text-xl text-zinc-300 max-w-3xl mx-auto">
            Real-world transformations that delivered measurable business impact
          </p>
        </div>

        {loading && (
          <div className="space-y-16">
            <SkeletonCard />
            <SkeletonCard />
          </div>
        )}

        {error && (
          <p className="text-rose-400 text-sm border border-rose-900/40 bg-rose-950/20 rounded-lg px-4 py-3">
            {error}
          </p>
        )}
        <div className="space-y-16">
          {caseStudies.map((item, index) => (
            <Link key={item._id} to={`/case-studies/${item.slug}`}>
              <CaseStudyCard key={item._id} item={item} index={index} />
            </Link>
          ))}
        </div>

        {!loading && caseStudies.length > 0 && (
          <div
            className="mt-16 text-center"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? "translateY(0)" : "translateY(30px)",
              transition: "opacity 0.8s 0.8s ease, transform 0.8s 0.8s ease",
            }}
          >
            <div className="inline-flex flex-col items-center gap-4 bg-gradient-to-r from-blue-600/20 to-cyan-600/20 border border-blue-600/30 rounded-2xl p-8">
              <h3 className="text-2xl md:text-3xl font-bold text-white">
                 Want to See More Success Stories?
              </h3>
              <p className="text-zinc-300 text-lg max-w-2xl">
                Explore how we’ve helped organizations achieve real results through proven strategies and innovative solutions.
              </p>
              <Link
                to="/case-studies"
                className="inline-flex items-center gap-2 px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors font-semibold text-lg"
              >
                All Case Studies
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
