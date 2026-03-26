import { urlFor } from "../../../lib/sanityClient";
import {
  TrendingUp,
  Users,
  Clock,
  CheckCircle,
  Building2,
  ArrowRight,
} from "lucide-react";
import {useEffect,useState,useRef} from "react"

type StatItem = { label: string; value: string };


type CaseStudy = {
  _id: string;
  title: string;
  slug: string;
  publishedAt?: string;
  projectType?: string;
  clientName?: string;
  shortSummary?: string;
  challenges?: string[];
  solution?: string;
  heroImage?: object;
  stats?: StatItem[];
};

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

export function CaseStudyCard({ item, index }: { item: CaseStudy; index: number }) {
  const { ref, visible } = useInView();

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
      {/* ══════════════════════════════════════════
          MOBILE LAYOUT  (< lg)
      ══════════════════════════════════════════ */}

      {/* Image — full bleed, 16:9, badge only */}
      <div className="lg:hidden w-full" style={{ aspectRatio: "16/9" }}>
        {item.heroImage ? (
          <div className="relative w-full h-full">
            <img
              src={urlFor(item.heroImage)?.url()}
              alt={item.title}
              className="absolute inset-0 w-full h-full object-cover object-center"
              loading="lazy"
            />
            {/* Subtle top fade so badge is readable */}
            <div className="absolute inset-0 bg-gradient-to-b from-zinc-950/50 to-transparent" />

            {/* Badge only — top-left */}
            {item.projectType && (
              <div className="absolute top-4 left-4">
                <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-zinc-950/60 backdrop-blur-sm border border-blue-400/30">
                  <Building2 className="w-3.5 h-3.5 text-blue-400" />
                  <span className="text-xs font-semibold text-blue-400">
                    {item.projectType}
                  </span>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="w-full h-full bg-zinc-800 flex items-start p-4">
            {item.projectType && (
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-zinc-900 border border-blue-400/30">
                <Building2 className="w-3.5 h-3.5 text-blue-400" />
                <span className="text-xs font-semibold text-blue-400">
                  {item.projectType}
                </span>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Mobile content panel — title first, then rest */}
      <div className="lg:hidden p-6">
        {/* Title */}
        <h3 className="text-xl font-bold text-white mb-4">{item.title}</h3>

        {/* Meta */}
        <div className="flex flex-wrap gap-4 mb-5 pb-5 border-b border-zinc-800">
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

        {item.shortSummary && (
          <div className="mb-5">
            <h4 className="text-base font-semibold text-blue-400 mb-2">Challenge</h4>
            <p className="text-zinc-300 leading-relaxed line-clamp-3 text-sm">
              {item.shortSummary}
            </p>
          </div>
        )}

        {parsedSolution.length > 0 && (
          <div className="mb-5">
            <h4 className="text-base font-semibold text-cyan-400 mb-2">Solution</h4>
            <p className="text-zinc-300 leading-relaxed line-clamp-3 text-sm">
              {parsedSolution.map((s) => s.replace(/\.+$/, "")).join(". ")}.
            </p>
          </div>
        )}

        {item.challenges && item.challenges.length > 0 && (
          <div>
            <h4 className="text-base font-semibold text-white mb-3 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-green-400" />
              Key Outcomes
            </h4>
            <ul className="space-y-2">
              {item.challenges.map((point, idx) => (
                <li key={idx} className="flex items-start gap-3 text-zinc-300">
                  <CheckCircle className="w-4 h-4 text-green-400 flex-shrink-0 mt-0.5" />
                  <span className="text-sm">{point}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* ══════════════════════════════════════════
          DESKTOP LAYOUT  (>= lg)
      ══════════════════════════════════════════ */}
      <div className="hidden lg:grid lg:grid-cols-2 gap-0 min-h-[420px]">

        {/* Left — pure image, badge only, zero text overlay */}
        <div className="relative w-full h-full min-h-[420px]">
          {item.heroImage ? (
            <>
              <img
                src={urlFor(item.heroImage)?.url()}
                alt={item.title}
                className="absolute inset-0 w-full h-full object-cover object-center"
                loading="lazy"
              />
              {/* Thin right-edge fade to blend into content panel */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-zinc-950/60" />
              {/* Subtle top fade for badge legibility */}
              <div className="absolute inset-0 bg-gradient-to-b from-zinc-950/40 to-transparent" />
            </>
          ) : (
            <div className="absolute inset-0 bg-zinc-800" />
          )}

          {/* Badge — top-left, pill with backdrop so it floats over any image */}
          {item.projectType && (
            <div className="absolute top-5 left-5">
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-zinc-950/60 backdrop-blur-sm border border-blue-400/30">
                <Building2 className="w-3.5 h-3.5 text-blue-400" />
                <span className="text-xs font-semibold text-blue-400 tracking-wide">
                  {item.projectType}
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Right — all text content including title */}
        <div className="p-8 flex flex-col justify-between">
          <div>
            {/* Title lives here now — always readable, never over image */}
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-5 leading-tight">
              {item.title}
            </h3>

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

            {item.shortSummary && (
              <div className="mb-6">
                <h4 className="text-lg font-semibold text-blue-400 mb-2">Challenge</h4>
                <p className="text-zinc-300 leading-relaxed line-clamp-4">
                  {item.shortSummary}
                </p>
              </div>
            )}

            {parsedSolution.length > 0 && (
              <div className="mb-6">
                <h4 className="text-lg font-semibold text-cyan-400 mb-2">Solution</h4>
                <p className="text-zinc-300 leading-relaxed line-clamp-4">
                  {parsedSolution.map((s) => s.replace(/\.+$/, "")).join(". ")}.
                </p>
              </div>
            )}
          </div>

          {item.challenges && item.challenges.length > 0 && (
            <div>
              <h4 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-green-400" />
                Key Outcomes
              </h4>
              <ul className="space-y-2">
                {item.challenges.map((point, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-zinc-300">
                    <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}