import { Link, useParams } from "react-router";
import { useState, useEffect, useRef } from "react";
import { motion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Clock,
  Share2,
  ChevronRight,
  Twitter,
  Linkedin,
  Check,
  Link2,
} from "lucide-react";
import { SEO } from "../../seo/SEO";
import { PortableTextContent } from "../../components/PortableTextContent";
import { useBlog } from "../../hooks/useBlog";
import { urlFor } from "../../lib/sanityClient";
import type { SanityImageSource } from "@sanity/image-url/lib/types/types";
import type { PortableTextBlock } from "../../types/blog";

type BlogDetail = {
  _id: string;
  title: string;
  slug: string;
  excerpt?: string;
  mainImage?: SanityImageSource;
  publishedAt: string;
  body?: PortableTextBlock[];
  category: string[];
  tags: string[];
  galleryImages?: SanityImageSource[];
  subject?: string;
  isPopular?: boolean;
  seoTitle?: string;
  seoDescription?: string;
  seoImage?: SanityImageSource;
};

// ─── Gallery ────────────────────────────────────────────────────────────────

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
              src={urlFor(img)?.width(600).height(340).url()}
              alt={`Gallery ${i + 1}`}
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
        ))}
      </div>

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

// ─── Sidebar ────────────────────────────────────────────────────────────────

/**
 * Sidebar is:
 * - Hidden on mobile/tablet (hidden lg:flex)
 * - Sticky within the article column using position:sticky + a fixed height
 *   set dynamically to (viewport - top offset) so it never overflows the
 *   viewport.  overflow-y:auto lets it scroll independently when its content
 *   is taller than the viewport slice.
 */
function Sidebar({
  tags,
  category,
}: {
  tags: string[];
  category: string | string[];
}) {
  const [copied, setCopied] = useState(false);

  const copyLink = () => {
    navigator.clipboard.writeText(window.location.href).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const enc =
    typeof window !== "undefined"
      ? encodeURIComponent(window.location.href)
      : "";
  const tweetUrl = `https://twitter.com/intent/tweet?url=${enc}`;
  const linkedinUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${enc}`;

  // Normalise so we always work with a string
  const primaryCategory = Array.isArray(category) ? category[0] : category;

  // ── Card shell – matches bg-zinc-900 main container with a subtle lift ──
  const cardClass = [
    "rounded-2xl border border-zinc-700/60",
    "bg-zinc-800/60 backdrop-blur-sm",
    "shadow-[0_2px_16px_rgba(0,0,0,0.35)]",
    "p-5",
  ].join(" ");

  return (
    <aside
      aria-label="Article sidebar"
      className={[
        // Hidden below lg
        "hidden lg:flex flex-col gap-5",
        // Fixed width – never shrinks
        "w-[272px] shrink-0",
        // Sticky scroll behaviour
        "sticky top-10",
        // Height = viewport minus the top offset so it never overflows
        "max-h-[calc(100vh-5rem)]",
        // Internal scroll when content is taller than available space
        "overflow-y-auto",
        // Hide the scrollbar visually (still scrollable)
        "[scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
      ].join(" ")}
    >
      {/* Category */}
      {primaryCategory && (
        <div className={cardClass}>
          <p className="text-[10px] font-bold uppercase tracking-widest mb-3 text-zinc-500">
            Category
          </p>
          <span className="inline-flex items-center text-xs font-semibold tracking-widest uppercase px-3.5 py-1.5 rounded-full text-white bg-blue-600">
            {primaryCategory}
          </span>
        </div>
      )}

      {/* Tags */}
      {Array.isArray(tags) && tags.length > 0 && (
        <div className={cardClass}>
          <p className="text-[10px] font-bold uppercase tracking-widest mb-3 text-zinc-500">
            Tags
          </p>
          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center text-xs font-medium px-2.5 py-1 rounded-full border border-blue-500/25 bg-blue-500/10 text-blue-300 cursor-default transition-transform duration-150 hover:-translate-y-0.5"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Share */}
      <div className={cardClass}>
        <p className="text-[10px] font-bold uppercase tracking-widest mb-4 text-zinc-500">
          Share Article
        </p>
        <div className="flex flex-col gap-2.5">
          <a
            href={tweetUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Share on Twitter"
            className={[
              "flex items-center gap-2.5 text-sm font-medium",
              "px-4 py-2.5 rounded-xl",
              "border border-zinc-700 bg-zinc-900/50 text-zinc-400 no-underline",
              "transition-all duration-150",
              "hover:border-sky-500/60 hover:text-sky-400 hover:bg-sky-500/10",
            ].join(" ")}
          >
            <Twitter size={15} />
            <span className="flex-1">Twitter / X</span>
            <ChevronRight size={13} className="opacity-40" />
          </a>

          <a
            href={linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Share on LinkedIn"
            className={[
              "flex items-center gap-2.5 text-sm font-medium",
              "px-4 py-2.5 rounded-xl",
              "border border-zinc-700 bg-zinc-900/50 text-zinc-400 no-underline",
              "transition-all duration-150",
              "hover:border-blue-500/60 hover:text-blue-400 hover:bg-blue-500/10",
            ].join(" ")}
          >
            <Linkedin size={15} />
            <span className="flex-1">LinkedIn</span>
            <ChevronRight size={13} className="opacity-40" />
          </a>

          <button
            onClick={copyLink}
            aria-label="Copy article link"
            className={[
              "flex items-center gap-2.5 text-sm font-medium w-full",
              "px-4 py-2.5 rounded-xl border",
              "transition-all duration-150",
              copied
                ? "bg-blue-500/10 border-blue-500/60 text-blue-400"
                : "bg-zinc-900/50 border-zinc-700 text-zinc-400 hover:border-blue-500/60 hover:text-blue-400 hover:bg-blue-500/10",
            ].join(" ")}
          >
            {copied ? <Check size={15} /> : <Link2 size={15} />}
            <span className="flex-1">{copied ? "Copied!" : "Copy Link"}</span>
          </button>
        </div>
      </div>

      {/* Bottom padding so last card doesn't sit flush against the scroll edge */}
      <div className="h-2 shrink-0" />
    </aside>
  );
}

// ─── Loading Skeleton ────────────────────────────────────────────────────────

function LoadingSkeleton() {
  return (
    <div className="min-h-screen bg-zinc-900 pt-24 pb-20 animate-pulse">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="h-4 w-40 bg-zinc-800 rounded-full mb-8" />
        <article className="max-w-4xl mx-auto space-y-6">
          <div className="flex gap-3">
            <div className="h-8 w-24 bg-zinc-800 rounded-full" />
            <div className="h-8 w-20 bg-zinc-800 rounded-full" />
          </div>
          <div className="h-12 w-4/5 bg-zinc-800 rounded-full" />
          <div className="flex gap-6">
            <div className="h-4 w-32 bg-zinc-800 rounded-full" />
            <div className="h-4 w-24 bg-zinc-800 rounded-full" />
          </div>
          <div className="h-5 w-full bg-zinc-800 rounded-full" />
          <div className="h-5 w-5/6 bg-zinc-800 rounded-full" />
          <div className="w-full aspect-video bg-zinc-800 rounded-2xl" />
          <div className="space-y-3 pt-4">
            {[100, 95, 88, 100, 72, 90, 80].map((w, i) => (
              <div
                key={i}
                className="h-4 bg-zinc-800 rounded-full"
                style={{ width: `${w}%` }}
              />
            ))}
          </div>
        </article>
      </div>
    </div>
  );
}

// ─── Main Page ───────────────────────────────────────────────────────────────

export function BlogDetailPage() {
  const { slug } = useParams();
  const { blog, loading, error } = useBlog(slug) as {
    blog: BlogDetail | null;
    loading: boolean;
    error: string | null;
  };

  if (loading) return <LoadingSkeleton />;

  if (error)
    return (
      <div className="min-h-screen bg-zinc-900 flex items-center justify-center px-4">
        <div className="text-center space-y-6">
          <p className="text-rose-400 text-sm border border-rose-900/40 bg-rose-950/20 rounded-lg px-5 py-3">
            {error}
          </p>
          <Link
            to="/blogs"
            className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to All Articles
          </Link>
        </div>
      </div>
    );

  if (!blog)
    return (
      <div className="min-h-screen bg-zinc-900 flex items-center justify-center px-4">
        <div className="text-center space-y-4">
          <p className="text-zinc-400 text-lg">Post not found.</p>
          <Link
            to="/blogs"
            className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to All Articles
          </Link>
        </div>
      </div>
    );

  const seoTitle = blog.seoTitle || blog.title;
  const seoDescription = blog.seoDescription || blog.excerpt || "";
  const seoImage = urlFor(blog.seoImage || blog.mainImage)
    ?.width(1200)
    .height(630)
    .url();
  const url = `${window.location.origin}/blogs/${blog.slug}`;

  const date = blog.publishedAt
    ? new Date(blog.publishedAt).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : null;

  const wordCount = blog.body
    ? blog.body
        .flatMap((b: any) => b.children ?? [])
        .map((c: any) => c.text ?? "")
        .join(" ")
        .split(/\s+/)
        .filter(Boolean).length
    : 0;
  const readTime = `${Math.max(1, Math.ceil(wordCount / 200))} min read`;

  const heroImageUrl = blog.mainImage
    ? (urlFor(blog.mainImage) as any)?.width(1200).height(640).url()
    : null;

  const primaryCategory =
    blog.subject || (blog.category && blog.category[0]) || null;

  return (
    // ── Root: bg-zinc-900 matches the app's main dark canvas ──
    <div className="min-h-screen bg-zinc-900 pt-24 pb-20">
      <SEO
        title={seoTitle}
        description={seoDescription}
        image={seoImage}
        url={url}
        type="article"
        structuredData={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: blog.title,
          datePublished: blog.publishedAt,
          description: seoDescription,
          image: seoImage,
          url,
        }}
      />

      <div className="container mx-auto px-4 lg:px-8">
        {/* Back link */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <Link
            to="/blogs"
            className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to All Articles
          </Link>
        </motion.div>

        {/* Hero image */}
        {heroImageUrl && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mb-12 rounded-2xl overflow-hidden"
          >
            <img
              src={heroImageUrl}
              alt={blog.title}
              className="w-full h-auto object-cover"
              style={{ maxHeight: "560px" }}
            />
          </motion.div>
        )}

        {/*
          ── Two-column layout ──────────────────────────────────────────────
          • article  → flex-1, scrolls normally with the page
          • Sidebar  → sticky, self-contained scroll, hidden on mobile
          • items-start prevents the sidebar from stretching to article height
        */}
        <div className="flex flex-col lg:flex-row items-start gap-12">

          {/* ── Main article column ──────────────────────────────────────── */}
          <article className="flex-1 min-w-0">
            <motion.header
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-8"
            >
              {/* Category badges */}
              <div className="mb-4 flex flex-wrap gap-2">
                {primaryCategory && (
                  <span className="px-4 py-2 bg-blue-600 text-white text-sm font-semibold rounded-full">
                    {primaryCategory}
                  </span>
                )}
                {blog.category &&
                  blog.category
                    .filter((_, i) => i > 0 || blog.subject)
                    .map((cat, i) => (
                      <span
                        key={i}
                        className="px-4 py-2 bg-zinc-800 text-zinc-200 text-sm font-semibold rounded-full"
                      >
                        {cat}
                      </span>
                    ))}
                {blog.isPopular && (
                  <span className="px-4 py-2 bg-amber-400/10 border border-amber-400/30 text-amber-400 text-sm font-semibold rounded-full">
                    ✦ Popular
                  </span>
                )}
              </div>

              <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
                {blog.title}
              </h1>

              <div className="flex flex-wrap items-center gap-6 text-zinc-400 mb-6">
                {date && (
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    <span>{date}</span>
                  </div>
                )}
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  <span>{readTime}</span>
                </div>
              </div>

              {blog.excerpt && (
                <p className="text-xl text-zinc-300 leading-relaxed">
                  {blog.excerpt}
                </p>
              )}
            </motion.header>

            {/* Body */}
            {blog.body && blog.body.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="prose prose-invert prose-lg max-w-none mb-12"
              >
                <div className="text-zinc-300 leading-relaxed space-y-6">
                  <PortableTextContent blocks={blog.body} />
                </div>
              </motion.div>
            )}

            {/* Gallery */}
            {blog.galleryImages && blog.galleryImages.length > 0 && (
              <motion.section
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="mb-12"
              >
                <h2 className="text-2xl font-bold text-white mb-6">Gallery</h2>
                <Gallery images={blog.galleryImages} />
              </motion.section>
            )}

            {/* Author footer */}
            <motion.footer
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="mt-16 pt-8 border-t border-zinc-800"
            >
              <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
                <div className="text-center sm:text-left">
                  <p className="text-zinc-400 mb-2">Written by</p>
                  <p className="text-white font-semibold text-lg">Vijay Wade</p>
                  <p className="text-zinc-400 text-sm">
                    Product Owner &amp; Agile Consultant
                  </p>
                </div>
                <button
                  onClick={() => {
                    if (navigator.share) {
                      navigator.share({
                        title: blog.title,
                        text: blog.excerpt || "",
                        url: window.location.href,
                      });
                    } else {
                      navigator.clipboard.writeText(window.location.href);
                    }
                  }}
                  className="lg:hidden flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors font-semibold"
                >
                  <Share2 className="w-4 h-4" />
                  Share Article
                </button>
              </div>
            </motion.footer>

            {/* More Articles CTA */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="mt-12 p-8 bg-gradient-to-r from-blue-600/20 to-cyan-600/20 border border-blue-600/30 rounded-2xl text-center"
            >
              <h3 className="text-2xl font-bold text-white mb-4">
                Enjoyed This Article?
              </h3>
              <p className="text-zinc-300 mb-6">
                Explore more insights on product ownership, agile transformation,
                and AI integration
              </p>
              <Link
                to="/blogs"
                className="inline-flex items-center gap-2 px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors font-semibold"
              >
                View All Articles
                <ArrowRight className="w-5 h-5" />
              </Link>
            </motion.div>
          </article>

          {/* ── Sticky sidebar (desktop only) ───────────────────────────── */}
          <Sidebar
            tags={blog.tags ?? []}
            category={blog.category ?? []}
          />
        </div>
      </div>
    </div>
  );
}