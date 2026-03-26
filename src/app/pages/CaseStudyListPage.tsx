import { Link, useSearchParams } from "react-router";
import { motion } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { SEO } from "../../seo/SEO";
import { useCaseStudies } from "../../hooks/useCaseStudies";

import { CaseStudyCard } from "../components/ui/CaseStudyCard";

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
          <div className="h-10 w-36 bg-zinc-800 rounded-lg" />
        </div>
      </div>
    </div>
  );
}

export function CaseStudyListPage() {
  const [params, setParams] = useSearchParams();
  const page = Number(params.get("page") || "1");
  const { caseStudies, loading, error } = useCaseStudies(page, 6);
  const hasMore = caseStudies.length >= 6;

  return (
    <div className="min-h-screen bg-zinc-900 pt-24 pb-20">
      <SEO
        title="Case Studies"
        description="Portfolio case studies"
        url={`${window.location.origin}/case-studies`}
      />

      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
            Case Studies
          </h1>
          <div className="w-24 h-1 bg-blue-600 mx-auto mb-6" />
          <p className="text-xl text-zinc-300 max-w-3xl mx-auto">
            Real-world transformations that delivered measurable business impact
          </p>
        </motion.div>

        {error && (
          <p className="text-rose-400 text-sm border border-rose-900/40 bg-rose-950/20 rounded-lg px-4 py-3 mb-8">
            {error}
          </p>
        )}

        <div className="space-y-16 max-w-6xl mx-auto">
          {loading
            ? Array.from({ length: 3 }).map((_, i) => <SkeletonCard key={i} />)
            : caseStudies.map((item, i) => (
                <Link key={item._id} to={`/case-studies/${item.slug}`}>
                  <CaseStudyCard key={item._id} item={item} index={i} />
                </Link>
              ))}
        </div>

        {!loading && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex items-center justify-center gap-4 mt-14 max-w-6xl mx-auto"
          >
            <button
              type="button"
              onClick={() => setParams({ page: String(Math.max(1, page - 1)) })}
              disabled={page === 1}
              className="flex items-center gap-2 px-5 py-2.5 rounded-lg border border-zinc-700 text-zinc-300 hover:border-blue-600 hover:text-blue-400 transition-colors disabled:opacity-30 disabled:cursor-not-allowed font-semibold text-sm"
            >
              <ChevronLeft className="w-4 h-4" />
              Previous
            </button>

            <span className="px-5 py-2.5 rounded-lg bg-blue-600 text-white font-bold text-sm min-w-[80px] text-center">
              Page {page}
            </span>

            <button
              type="button"
              onClick={() => setParams({ page: String(page + 1) })}
              disabled={!hasMore}
              className="flex items-center gap-2 px-5 py-2.5 rounded-lg border border-zinc-700 text-zinc-300 hover:border-blue-600 hover:text-blue-400 transition-colors disabled:opacity-30 disabled:cursor-not-allowed font-semibold text-sm"
            >
              Next
              <ChevronRight className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </div>
    </div>
  );
}
