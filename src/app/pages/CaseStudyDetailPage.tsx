import { Link, useParams } from "react-router";
import { useState } from "react";
import { motion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle,
  Lightbulb,
  Target,
  TrendingUp,
  Zap,
  Sparkles,
  Calendar,
  Users,
  Globe,
  BarChart2,
  Building2,
  Briefcase,
  Clock,
} from "lucide-react";
import { SEO } from "../../components/SEO";
import { PortableTextContent } from "../../components/PortableTextContent";
import { useCaseStudy } from "../../hooks/useCaseStudy";
import { urlFor } from "../../lib/sanityClient";
import type { SanityImageSource } from "@sanity/image-url/lib/types/types";
import type { PortableTextBlock } from "../../types/blog";

// ─── Types ────────────────────────────────────────────────────────────────────
type Stats = Record<string, string | number>;

type CaseStudyDetail = {
  _id: string;
  title: string;
  slug: string;
  clientName?: string;
  projectType?: string;
  industry?: string;
  shortSummary?: string;
  heroImage?: SanityImageSource;
  galleryImages?: SanityImageSource[];
  technologiesUsed?: string[];
  projectUrl?: string;
  publishedAt: string;
  body?: PortableTextBlock[];
  challenges?: string[];
  solutions?: string[];
  stats?: Stats;
  isPopular?: boolean;
  seoTitle?: string;
  seoDescription?: string;
  seoImage?: SanityImageSource;
};

const STAT_KEYS = [
  { key: "impact", label: "Impact", icon: TrendingUp },
  { key: "role", label: "Role", icon: Briefcase },
  { key: "teamMembers", label: "Team Member", icon: Users },
  { key: "workTime", label: "Work Hour", icon: Clock },
];

// ─── Gallery with lightbox ────────────────────────────────────────────────────
function Gallery({ images }: { images: SanityImageSource[] }) {
  const [active, setActive] = useState<number | null>(null);

  return (
    <>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        {images.map((img, i) => (
          <div
            key={i}
            className="rounded-xl overflow-hidden aspect-video bg-zinc-800 cursor-pointer hover:opacity-90 hover:scale-[1.02] transition-all duration-300"
            onClick={() => setActive(i)}
          >
            <img
              // @ts-ignore
              src={urlFor(img)?.width(700).height(400).url()}
              alt={`Gallery ${i + 1}`}
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
        ))}
      </div>

      {/* Lightbox */}
      {active !== null && (
        <div
          className="fixed inset-0 bg-zinc-950/95 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => setActive(null)}
        >
          <button
            className="absolute top-5 right-5 text-zinc-400 hover:text-white text-sm transition-colors"
            onClick={() => setActive(null)}
          >
            ✕ Close
          </button>
          <img
            // @ts-ignore
            src={urlFor(images[active])?.width(1400).height(800).url()}
            alt={`Gallery ${active + 1}`}
            className="max-w-full max-h-[85vh] rounded-2xl object-contain"
            onClick={(e) => e.stopPropagation()}
          />
          <div className="absolute bottom-6 flex items-center gap-2">
            {images.map((_, i) => (
              <button
                key={i}
                onClick={(e) => {
                  e.stopPropagation();
                  setActive(i);
                }}
                className={`h-1.5 rounded-full transition-all duration-200 ${
                  i === active ? "bg-blue-400 w-4" : "bg-zinc-600 w-1.5"
                }`}
              />
            ))}
          </div>
        </div>
      )}
    </>
  );
}

// ─── Loading skeleton ─────────────────────────────────────────────────────────
function LoadingSkeleton() {
  return (
    <div className="min-h-screen bg-zinc-900 pt-24 pb-20 animate-pulse">
      <div className="container mx-auto px-4 lg:px-8 max-w-6xl">
        <div className="h-4 w-36 bg-zinc-800 rounded-full mb-8" />
        <div className="mb-12 space-y-4">
          <div className="flex gap-3">
            <div className="h-8 w-28 bg-zinc-800 rounded-full" />
            <div className="h-8 w-24 bg-zinc-800 rounded-full" />
          </div>
          <div className="h-10 w-3/4 bg-zinc-800 rounded-full" />
          <div className="h-6 w-1/2 bg-zinc-800 rounded-full" />
          <div className="flex gap-6">
            <div className="h-4 w-32 bg-zinc-800 rounded-full" />
            <div className="h-4 w-28 bg-zinc-800 rounded-full" />
          </div>
          <div className="space-y-2">
            <div className="h-4 w-full bg-zinc-800 rounded-full" />
            <div className="h-4 w-5/6 bg-zinc-800 rounded-full" />
            <div className="h-4 w-4/6 bg-zinc-800 rounded-full" />
          </div>
        </div>
        <div className="w-full aspect-video bg-zinc-800 rounded-2xl mb-12" />
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div className="bg-zinc-800 rounded-xl h-56" />
          <div className="bg-zinc-800 rounded-xl h-56" />
        </div>
        <div className="flex flex-wrap gap-3 mb-12">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="h-9 w-24 bg-zinc-800 rounded-lg" />
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Main page ────────────────────────────────────────────────────────────────
export function CaseStudyDetailPage() {
  const { slug } = useParams();
  const { caseStudy, loading, error } = useCaseStudy(slug) as {
    caseStudy: CaseStudyDetail | null;
    loading: boolean;
    error: string | null;
  };

  // ── Loading ──
  if (loading) return <LoadingSkeleton />;

  // ── Error ──
  if (error)
    return (
      <div className="min-h-screen bg-zinc-900 flex items-center justify-center px-4">
        <div className="text-center space-y-6">
          <p className="text-rose-400 text-sm border border-rose-900/40 bg-rose-950/20 rounded-lg px-5 py-3">
            {error}
          </p>
          <Link
            to="/case-studies"
            className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Case Studies
          </Link>
        </div>
      </div>
    );

  // ── Not found ──
  if (!caseStudy)
    return (
      <div className="min-h-screen bg-zinc-900 flex items-center justify-center px-4">
        <div className="text-center space-y-4">
          <p className="text-zinc-400 text-lg">Case study not found.</p>
          <Link
            to="/case-studies"
            className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Case Studies
          </Link>
        </div>
      </div>
    );

  // ── SEO ──
  const seoTitle = caseStudy.seoTitle || caseStudy.title;
  const seoDescription =
    caseStudy.seoDescription || caseStudy.shortSummary || "";
  const seoImage = urlFor(caseStudy.seoImage || caseStudy.heroImage)
    ?.width(1200)
    .height(630)
    .url();
  const url = `${window.location.origin}/case-studies/${caseStudy.slug}`;

  const date = caseStudy.publishedAt
    ? new Date(caseStudy.publishedAt).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : null;

  const heroImageUrl = caseStudy.heroImage
    ? (urlFor(caseStudy.heroImage) as any)?.width(1200).height(640).url()
    : null;

  return (
    <div className="min-h-screen bg-zinc-900 pt-24 pb-20">
      <SEO
        title={seoTitle}
        description={seoDescription}
        image={seoImage}
        url={url}
        type="article"
        structuredData={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: caseStudy.title,
          datePublished: caseStudy.publishedAt,
          description: seoDescription,
          image: seoImage,
          url,
        }}
      />

      <div className="container mx-auto px-4 lg:px-8">
        {/* ── Back Button ── */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <Link
            to="/case-studies"
            className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to All Case Studies
          </Link>
        </motion.div>

        <div className="max-w-6xl mx-auto">
          {/* ── Header ── */}
          <motion.header
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            {/* Badges */}
            <div className="flex flex-wrap gap-3 mb-4">
              <div className="flex items-center gap-1.5 px-4 py-2 bg-gradient-to-r from-blue-600 to-cyan-600 text-white text-sm font-bold rounded-full">
                <Sparkles className="w-4 h-4" />
                CASE STUDY
              </div>
              {caseStudy.projectType && (
                <span className="px-4 py-2 bg-zinc-800 text-zinc-200 text-sm font-semibold rounded-full">
                  {caseStudy.projectType}
                </span>
              )}
              {caseStudy.isPopular && (
                <span className="px-4 py-2 bg-amber-400/10 border border-amber-400/30 text-amber-400 text-sm font-semibold rounded-full">
                  ✦ Featured
                </span>
              )}
            </div>

            {/* Title */}
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              {caseStudy.title}
            </h1>

            {/* Short summary as tagline */}
            {caseStudy.shortSummary && (
              <p className="text-2xl text-cyan-400 mb-6 font-semibold leading-snug">
                {caseStudy.shortSummary}
              </p>
            )}

            {/* Meta row — client, date, projectType, industry */}
            <div className="flex flex-wrap items-center gap-6 text-zinc-400 mb-6">
              {caseStudy.clientName && (
                <div className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-blue-400" />
                  <span className="text-white font-semibold">
                    {caseStudy.clientName}
                  </span>
                </div>
              )}
              {date && (
                <div className="flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-blue-400" />
                  <span>{date}</span>
                </div>
              )}
              {caseStudy.projectType && (
                <div className="flex items-center gap-2">
                  <Zap className="w-5 h-5 text-blue-400" />
                  <span>{caseStudy.projectType}</span>
                </div>
              )}
              {/* ── Industry ── */}
              {caseStudy.industry && (
                <div className="flex items-center gap-2">
                  <Building2 className="w-5 h-5 text-blue-400" />
                  <span className="text-white font-semibold">
                    {caseStudy.industry}
                  </span>
                </div>
              )}
            </div>
          </motion.header>

          {/* ── Hero Image ── */}
          {heroImageUrl && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mb-12 rounded-2xl overflow-hidden"
            >
              <img
                src={heroImageUrl}
                alt={caseStudy.title}
                className="w-full h-auto object-cover"
                style={{ maxHeight: "560px" }}
              />
            </motion.div>
          )}

          {/* ── Body / Full write-up ── */}
          {caseStudy.body && caseStudy.body.length > 0 && (
            <motion.section
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="mb-12"
            >
              <div className="flex items-center gap-2 mb-6">
                <Zap className="w-6 h-6 text-blue-400" />
                <h2 className="text-3xl font-bold text-white">Overview</h2>
              </div>
              <div className="text-zinc-300 text-lg leading-relaxed bg-zinc-950 border border-zinc-800 rounded-xl p-8">
                <PortableTextContent blocks={caseStudy.body} />
              </div>
            </motion.section>
          )}

          {/* ── Project Stats ── */}
          {caseStudy.stats && STAT_KEYS.length > 0 && (
            <motion.section
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mb-12"
            >
              <div className="flex items-center gap-2 mb-6">
                <BarChart2 className="w-6 h-6 text-blue-400" />
                <h2 className="text-2xl font-bold text-white">
                  Project Results
                </h2>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
                {STAT_KEYS.map(({ key, label, icon: Icon }, idx) => (
                  <div
                    key={key}
                    className="relative bg-zinc-900 border border-zinc-800 rounded-2xl p-5 text-center overflow-hidden hover:border-zinc-700 transition-colors duration-200"
                  >
                    {/* Top accent line */}
                    <div className="absolute top-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-blue-500/50 to-transparent" />

                    {/* Icon */}
                    <div className="flex justify-center mb-4">
                      <div className="w-9 h-9 rounded-xl bg-zinc-800 border border-zinc-700 flex items-center justify-center">
                        <Icon className="w-4 h-4 text-zinc-400" />
                      </div>
                    </div>

                    {/* Value */}
                    <div className="text-2xl font-bold text-white mb-1 leading-none tracking-tight">
                      {caseStudy.stats[key]}
                    </div>

                    {/* Divider */}
                    <div className="w-6 h-px bg-zinc-700 mx-auto my-2" />

                    {/* Label */}
                    <div className="text-zinc-500 text-xs font-medium uppercase tracking-widest">
                      {label}
                    </div>
                  </div>
                ))}
              </div>
            </motion.section>
          )}

          {/* ── Challenges + Solutions ── */}
          {(caseStudy.challenges?.length || caseStudy.solutions?.length) && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.32 }}
              className="grid md:grid-cols-2 gap-8 mb-12"
            >
              {/* ── Challenges ── */}
              {caseStudy.challenges && caseStudy.challenges.length > 0 && (
                <section className="bg-zinc-950 border border-zinc-800 rounded-xl p-8">
                  <div className="flex items-center gap-2 mb-6">
                    <Target className="w-6 h-6 text-red-400" />
                    <h2 className="text-2xl font-bold text-white">
                      Challenges
                    </h2>
                    <span className="ml-auto text-xs text-zinc-600 font-semibold">
                      {String(caseStudy.challenges.length).padStart(2, "0")}
                    </span>
                  </div>
                  <ul className="space-y-3">
                    {caseStudy.challenges.map((challenge, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-3 text-zinc-300"
                      >
                        <div className="w-2 h-2 bg-red-400 rounded-full mt-2 flex-shrink-0" />
                        <span>{challenge}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {/* ── Solutions / Key Points ── */}
              {caseStudy.solutions && caseStudy.solutions.length > 0 && (
                <section className="bg-zinc-950 border border-zinc-800 rounded-xl p-8">
                  <div className="flex items-center gap-2 mb-6">
                    <Lightbulb className="w-6 h-6 text-yellow-400" />
                    <h2 className="text-2xl font-bold text-white">
                      Key Points
                    </h2>
                    <span className="ml-auto text-xs text-zinc-600 font-semibold">
                      {String(caseStudy.solutions.length).padStart(2, "0")}
                    </span>
                  </div>
                  <ul className="space-y-3">
                    {caseStudy.solutions.map((solution, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-3 text-zinc-300"
                      >
                        <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                        <span>{solution}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              )}
            </motion.div>
          )}

          {/* ── Technologies ── */}
          {caseStudy.technologiesUsed &&
            caseStudy.technologiesUsed.length > 0 && (
              <motion.section
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="mb-12"
              >
                <h2 className="text-2xl font-bold text-white mb-4">
                  Technologies Used
                </h2>
                <div className="flex flex-wrap gap-3">
                  {caseStudy.technologiesUsed.map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-4 py-2 bg-blue-600/10 border border-blue-600/30 text-blue-400 font-semibold rounded-lg"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.section>
            )}

          {/* ── Gallery ── */}
          {caseStudy.galleryImages && caseStudy.galleryImages.length > 0 && (
            <motion.section
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="mb-12"
            >
              <div className="flex items-center gap-2 mb-6">
                <TrendingUp className="w-6 h-6 text-green-400" />
                <h2 className="text-3xl font-bold text-white">Gallery</h2>
                <span className="ml-2 text-sm text-zinc-500 font-semibold">
                  {caseStudy.galleryImages.length} images
                </span>
              </div>
              <Gallery images={caseStudy.galleryImages} />
            </motion.section>
          )}

          {/* ── CTA ── */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.55 }}
            className="mt-12 p-8 bg-gradient-to-r from-blue-600/20 to-cyan-600/20 border border-blue-600/30 rounded-2xl text-center"
          >
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
              Want to Achieve Similar Results?
            </h3>
            <p className="text-zinc-300 mb-6 text-lg">
              Let's discuss how these proven methodologies can transform your
              organisation
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/#contact"
                className="inline-flex items-center gap-2 px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors font-semibold text-lg"
              >
                Get In Touch
                <ArrowRight className="w-5 h-5" />
              </Link>
              {caseStudy.projectUrl && (
                <a
                  href={caseStudy.projectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-zinc-800 hover:bg-zinc-700 text-white rounded-lg transition-colors font-semibold text-lg"
                >
                  <Globe className="w-5 h-5 text-cyan-400" />
                  View Live Project
                </a>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
