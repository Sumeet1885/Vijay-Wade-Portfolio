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
} from "lucide-react";
import { SEO } from "../../components/SEO";
import { PortableTextContent } from "../../components/PortableTextContent";
import { useAiProduct } from "../../hooks/useAiProduct";
import { urlFor } from "../../lib/sanityClient";
import type { SanityImageSource } from "@sanity/image-url/lib/types/types";
import type { PortableTextBlock } from "../../types/blog";

// ─── Types ────────────────────────────────────────────────────────────────────
type AiProductDetail = {
  _id: string;
  title: string;
  slug: string;
  productName?: string;
  productType?: string;
  productPurpose?: string;
  shortSummary?: string;
  heroImage?: SanityImageSource;
  galleryImages?: SanityImageSource[];
  technologiesUsed?: string[];
  productUrl?: string;
  publishedAt: string;
  body?: PortableTextBlock[];
  challenges?: string[];
  solutions?: string[];
  isPopular?: boolean;
  seoTitle?: string;
  seoDescription?: string;
  seoImage?: SanityImageSource;
};

// ─── Gallery with lightbox ────────────────────────────────────────────────────
function Gallery({ images }: { images: SanityImageSource[] }) {
  const [active, setActive] = useState<number | null>(null);

  return (
    <>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        {images.map((img, i) => (
          <div
            key={i}
            className="rounded-xl overflow-hidden aspect-video bg-zinc-800 cursor-pointer hover:opacity-90 transition-opacity"
            onClick={() => setActive(i)}
          >
            <img
              // @ts-ignore
              src={urlFor(img)?.width(600).height(340).url()}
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
                className={`h-1.5 rounded-full transition-all ${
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
        {/* back */}
        <div className="h-4 w-36 bg-zinc-800 rounded-full mb-8" />
        {/* header */}
        <div className="mb-12 space-y-4">
          <div className="flex gap-3">
            <div className="h-8 w-28 bg-zinc-800 rounded-full" />
            <div className="h-8 w-24 bg-zinc-800 rounded-full" />
          </div>
          <div className="h-10 w-2/3 bg-zinc-800 rounded-full" />
          <div className="h-6 w-1/3 bg-zinc-800 rounded-full" />
          <div className="flex gap-6">
            <div className="h-4 w-32 bg-zinc-800 rounded-full" />
            <div className="h-4 w-24 bg-zinc-800 rounded-full" />
          </div>
          <div className="space-y-2">
            <div className="h-4 w-full bg-zinc-800 rounded-full" />
            <div className="h-4 w-5/6 bg-zinc-800 rounded-full" />
          </div>
        </div>
        {/* image */}
        <div className="w-full aspect-video bg-zinc-800 rounded-2xl mb-12" />
        {/* outcomes */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="bg-zinc-800 rounded-xl h-32" />
          ))}
        </div>
        {/* challenges / solutions */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div className="bg-zinc-800 rounded-xl h-56" />
          <div className="bg-zinc-800 rounded-xl h-56" />
        </div>
      </div>
    </div>
  );
}

// ─── Main page ────────────────────────────────────────────────────────────────
export function ProductDetailPage() {
  const { slug } = useParams();
  const { aiProduct, loading, error } = useAiProduct(slug) as {
    aiProduct: AiProductDetail | null;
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
            to="/ai-products"
            className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to All Products
          </Link>
        </div>
      </div>
    );

  // ── Not found ──
  if (!aiProduct)
    return (
      <div className="min-h-screen bg-zinc-900 flex items-center justify-center px-4">
        <div className="text-center space-y-4">
          <p className="text-zinc-400 text-lg">Product not found.</p>
          <Link
            to="/ai-products"
            className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to All Products
          </Link>
        </div>
      </div>
    );

  // ── SEO ──
  const seoTitle = aiProduct.seoTitle || aiProduct.title;
  const seoDescription =
    aiProduct.seoDescription || aiProduct.shortSummary || "";
  const seoImage = urlFor(aiProduct.seoImage || aiProduct.heroImage)
    ?.width(1200)
    .height(630)
    .url();
  const url = `${window.location.origin}/ai-products/${aiProduct.slug}`;

  const date = aiProduct.publishedAt
    ? new Date(aiProduct.publishedAt).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : null;

  const heroImageUrl = aiProduct.heroImage
    ? (urlFor(aiProduct.heroImage) as any)?.width(1200).height(640).url()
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
          headline: aiProduct.title,
          datePublished: aiProduct.publishedAt,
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
            to="/ai-products"
            className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to All Products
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
                AI POWERED
              </div>
              {aiProduct.productType && (
                <span className="px-4 py-2 bg-zinc-800 text-zinc-200 text-sm font-semibold rounded-full">
                  {aiProduct.productType}
                </span>
              )}
              {aiProduct.isPopular && (
                <span className="px-4 py-2 bg-amber-400/10 border border-amber-400/30 text-amber-400 text-sm font-semibold rounded-full">
                  ✦ Popular
                </span>
              )}
            </div>

            {/* Title */}
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              {aiProduct.title}
            </h1>

            {/* Product name subtitle */}
            {aiProduct.productName &&
              aiProduct.productName !== aiProduct.title && (
                <p className="text-xl text-zinc-400 mb-3">
                  {aiProduct.productName}
                </p>
              )}

            {/* Purpose / tagline */}
            {aiProduct.productPurpose && (
              <p className="text-2xl text-cyan-400 mb-6 font-semibold">
                {aiProduct.productPurpose}
              </p>
            )}

            {/* Meta row */}
            <div className="flex flex-wrap items-center gap-6 text-zinc-400 mb-6">
              {date && (
                <div className="flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-blue-400" />
                  <span>{date}</span>
                </div>
              )}
            </div>

            {/* Short summary */}
            {aiProduct.shortSummary && (
              <p className="text-xl text-zinc-300 leading-relaxed">
                {aiProduct.shortSummary}
              </p>
            )}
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
                alt={aiProduct.title}
                className="w-full h-auto object-cover"
                style={{ maxHeight: "560px" }}
              />
            </motion.div>
          )}

          {/* ── Body / Overview ── */}
          {aiProduct.body && aiProduct.body.length > 0 && (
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
              <div className="text-zinc-300 text-lg leading-relaxed">
                <PortableTextContent blocks={aiProduct.body} />
              </div>
            </motion.section>
          )}

          {/* ── Challenges & Solutions ── */}
          {((aiProduct.challenges && aiProduct.challenges.length > 0) ||
            (aiProduct.solutions && aiProduct.solutions.length > 0)) && (
            <div className="grid md:grid-cols-2 gap-8 mb-12">
              {/* Challenges */}
              {aiProduct.challenges && aiProduct.challenges.length > 0 && (
                <motion.section
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  className="bg-zinc-950 border border-zinc-800 rounded-xl p-8"
                >
                  <div className="flex items-center gap-2 mb-6">
                    <Target className="w-6 h-6 text-red-400" />
                    <h2 className="text-2xl font-bold text-white">
                      Challenges
                    </h2>
                  </div>
                  <ul className="space-y-3">
                    {aiProduct.challenges.map((challenge, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-3 text-zinc-300"
                      >
                        <div className="w-2 h-2 bg-red-400 rounded-full mt-2 flex-shrink-0" />
                        <span>{challenge}</span>
                      </li>
                    ))}
                  </ul>
                </motion.section>
              )}

              {/* Solutions */}
              {aiProduct.solutions && aiProduct.solutions.length > 0 && (
                <motion.section
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  className="bg-zinc-950 border border-zinc-800 rounded-xl p-8"
                >
                  <div className="flex items-center gap-2 mb-6">
                    <Lightbulb className="w-6 h-6 text-yellow-400" />
                    <h2 className="text-2xl font-bold text-white">Solutions</h2>
                  </div>
                  <ul className="space-y-3">
                    {aiProduct.solutions.map((solution, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-3 text-zinc-300"
                      >
                        <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                        <span>{solution}</span>
                      </li>
                    ))}
                  </ul>
                </motion.section>
              )}
            </div>
          )}

          {/* ── Technologies ── */}
          {aiProduct.technologiesUsed &&
            aiProduct.technologiesUsed.length > 0 && (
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
                  {aiProduct.technologiesUsed.map((tech, idx) => (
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
          {aiProduct.galleryImages && aiProduct.galleryImages.length > 0 && (
            <motion.section
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="mb-12"
            >
              <div className="flex items-center gap-2 mb-6">
                <TrendingUp className="w-6 h-6 text-green-400" />
                <h2 className="text-3xl font-bold text-white">Gallery</h2>
              </div>
              <Gallery images={aiProduct.galleryImages} />
            </motion.section>
          )}

          {/* ── CTA ── */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mt-12 p-8 bg-gradient-to-r from-blue-600/20 to-cyan-600/20 border border-blue-600/30 rounded-2xl text-center"
          >
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
              Want to Build Similar AI Solutions?
            </h3>
            <p className="text-zinc-300 mb-6 text-lg">
              Let's discuss how I can help bring your AI product vision to life
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/#contact"
                className="inline-flex items-center gap-2 px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors font-semibold text-lg"
              >
                Get In Touch
                <ArrowRight className="w-5 h-5" />
              </Link>
              {aiProduct.productUrl && (
                <a
                  href={aiProduct.productUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-zinc-800 hover:bg-zinc-700 text-white rounded-lg transition-colors font-semibold text-lg"
                >
                  <Sparkles className="w-5 h-5 text-cyan-400" />
                  Launch Product
                </a>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
