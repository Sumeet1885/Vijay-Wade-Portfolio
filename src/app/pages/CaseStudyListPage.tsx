import { useState, useEffect, useRef } from "react";
import { Link, useSearchParams } from "react-router";
import { motion } from "motion/react";
import {
  TrendingUp,
  Users,
  Clock,
  CheckCircle,
  Building2,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { SEO } from "../../components/SEO";
import { useCaseStudies } from "../../hooks/useCaseStudies";
import { urlFor } from "../../lib/sanityClient";

/* ─── Types ──────────────────────────────────────────────────────────────── */
type StatItem = { label: string; value: string };

interface CaseStudy {
  _id: string;
  title: string;
  slug: string;
  heroImage?: object;
  publishedAt?: string;
  projectType?: string;
  clientName?: string;
  shortSummary?: string;
  challenges?: string[];
  solution?: string;
  stats?: StatItem[];
}

/* ─── Fallback stats ─────────────────────────────────────────────────────── */
const FALLBACK_STATS: StatItem[] = [
  { label: "Timeline", value: "12 wks" },
  { label: "Team Size", value: "6" },
  { label: "Delivered", value: "On Time" },
  { label: "Impact", value: "High" },
];

/* ─── Intersection observer ──────────────────────────────────────────────── */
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

/* ─── Card ───────────────────────────────────────────────────────────────── */
function CaseStudyCard({ item, index }: { item: CaseStudy; index: number }) {
  const { ref, visible } = useInView();
  const stats = item.stats ?? FALLBACK_STATS;

  const date = item.publishedAt
    ? new Date(item.publishedAt).toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
      })
    : null;

  const parsedSolution = item.solution
    ? item.solution
        .split(/(?:\. +|\n+|; *)/)
        .map((s) => s.trim())
        .filter(Boolean)
        .slice(0, 5)
    : [];

  return (
    <div
      ref={ref}
      className="bg-zinc-950 rounded-2xl overflow-hidden shadow-2xl"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(50px)",
        transition: `opacity 0.8s ${index * 0.2}s ease, transform 0.8s ${index * 0.2}s ease`,
      }}
    >
      <div className="grid lg:grid-cols-2 gap-0">
        {/* ── Image Section ─────────────────────────────────────────── */}
        <div className="relative h-64 lg:h-auto">
          <div className="absolute inset-0">
            {item.heroImage ? (
              <img
                // @ts-ignore
                src={urlFor(item.heroImage)?.width(900).height(700).url()}
                alt={item.title}
                className="w-full h-full object-cover"
                loading="lazy"
              />
            ) : (
              <div className="w-full h-full bg-zinc-800" />
            )}
            <div className="absolute inset-0 bg-gradient-to-r from-zinc-950/90 to-zinc-950/50" />
          </div>
          <div className="absolute inset-0 p-8 flex flex-col justify-end">
            {item.projectType && (
              <div className="inline-flex items-center gap-2 text-blue-400 mb-2">
                <Building2 className="w-5 h-5" />
                <span className="text-sm font-semibold">
                  {item.projectType}
                </span>
              </div>
            )}
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
              {item.title}
            </h3>
          </div>
        </div>

        {/* ── Content Section ───────────────────────────────────────── */}
        <div className="p-8">
          {/* Meta */}
          <div className="flex flex-wrap gap-6 mb-6 pb-6 border-b border-zinc-800">
            {item.clientName && (
              <div className="flex items-center gap-2 text-zinc-300">
                <Users className="w-4 h-4 text-blue-400" />
                <span className="text-sm">{item.clientName}</span>
              </div>
            )}
            {date && (
              <div className="flex items-center gap-2 text-zinc-300">
                <Clock className="w-4 h-4 text-blue-400" />
                <span className="text-sm">{date}</span>
              </div>
            )}
          </div>

          {/* Challenge */}
          {item.shortSummary && (
            <div className="mb-6">
              <h4 className="text-lg font-semibold text-blue-400 mb-2">
                Challenge
              </h4>
              <p className="text-zinc-300 leading-relaxed">
                {item.shortSummary}
              </p>
            </div>
          )}

          {/* Solution */}
          {parsedSolution.length > 0 && (
            <div className="mb-6">
              <h4 className="text-lg font-semibold text-cyan-400 mb-2">
                Solution
              </h4>
              <p className="text-zinc-300 leading-relaxed">
                {parsedSolution.map((s) => s.replace(/\.+$/, "")).join(". ")}.
              </p>
            </div>
          )}

          {/* Results Grid */}
          <div className="grid grid-cols-2 gap-4 mb-6 p-6 bg-zinc-900 rounded-xl">
            {stats.map((s, idx) => (
              <div key={idx} className="text-center">
                <div className="text-3xl font-bold text-blue-400 mb-1">
                  {s.value}
                </div>
                <div className="text-sm text-zinc-400">{s.label}</div>
              </div>
            ))}
          </div>

          {/* Key Outcomes */}
          {item.challenges && item.challenges.length > 0 && (
            <div className="mb-6">
              <h4 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-green-400" />
                Key Outcomes
              </h4>
              <ul className="space-y-2">
                {item.challenges.map((point, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 text-zinc-300"
                  >
                    <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* CTA */}
          <Link
            to={`/case-studies/${item.slug}`}
            className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors font-semibold text-sm mt-2"
          >
            View Case Study
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}

/* ─── Skeleton ───────────────────────────────────────────────────────────── */
function SkeletonCard() {
  return (
    <div className="bg-zinc-950 rounded-2xl overflow-hidden shadow-2xl animate-pulse">
      <div className="grid lg:grid-cols-2 gap-0">
        <div
          className="h-64 lg:h-auto bg-zinc-900"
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

/* ─── Main Page ───────────────────────────────────────────────────────────── */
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
        {/* Header — matches BlogsPage exactly */}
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

        {/* Error */}
        {error && (
          <p className="text-rose-400 text-sm border border-rose-900/40 bg-rose-950/20 rounded-lg px-4 py-3 mb-8">
            {error}
          </p>
        )}

        {/* Cards — stacked full width */}
        <div className="space-y-16 max-w-6xl mx-auto">
          {loading
            ? Array.from({ length: 3 }).map((_, i) => <SkeletonCard key={i} />)
            : caseStudies.map((item, i) => (
                <Link key={item._id} to={`/case-studies/${item.slug}`}>
                  <CaseStudyCard key={item._id} item={item} index={i} />
                </Link>
              ))}
        </div>

        {/* Pagination */}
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
