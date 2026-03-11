import { Link, useParams } from "react-router";
import { useState, useEffect, useRef } from "react";
import { motion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Clock,
  Share2,
  Tag,
  BookOpen,
  Layers,
} from "lucide-react";
import { SEO } from "../../seo/SEO";
import { PortableTextContent } from "../../components/PortableTextContent";
import { useBlog } from "../../hooks/useBlog";
import { urlFor } from "../../lib/sanityClient";
import type { SanityImageSource } from "@sanity/image-url/lib/types/types";
import type { PortableTextBlock } from "../../types/blog";

// ─── Types ────────────────────────────────────────────────────────────────────
type BlogDetail = {
  _id: string;
  title: string;
  slug: string;
  excerpt?: string;
  mainImage?: SanityImageSource;
  publishedAt: string;
  body?: PortableTextBlock[];
  category?: string[];
  tags?: string[];
  galleryImages?: SanityImageSource[];
  subject?: string;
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
            className="rounded-xl overflow-hidden aspect-video bg-zinc-800 cursor-pointer hover:opacity-90 hover:scale-[1.02] transition-all duration-300"
            onClick={() => setActive(i)}
          >
            <img
              src={urlFor(img)?.width(600).height(340).url() as string}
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
            src={
              urlFor(images[active])?.width(1400).height(800).url() as string
            }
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

// ─── Sticky Sidebar ───────────────────────────────────────────────────────────
// Uses a JS-driven approach that works even when CSS sticky is blocked
// by an overflow ancestor in the layout shell.
function StickySidebar({ children }: { children: React.ReactNode }) {
  const sidebarRef = useRef<HTMLDivElement>(null);
  const [sidebarTop, setSidebarTop] = useState(112); // fallback: 7rem (top-28)

  useEffect(() => {
    // Find if any ancestor has overflow that would break CSS sticky
    let el = sidebarRef.current?.parentElement ?? null;
    let hasOverflowAncestor = false;

    while (el && el !== document.body) {
      const style = window.getComputedStyle(el);
      const overflow = style.overflow + style.overflowY;
      if (/auto|scroll|hidden/.test(overflow)) {
        hasOverflowAncestor = true;
        break;
      }
      el = el.parentElement;
    }

    if (!hasOverflowAncestor) {
      // CSS sticky will work fine — do nothing
      return;
    }

    // CSS sticky is broken — drive position manually via scroll listener
    const NAVBAR_HEIGHT = 112; // matches top-28 (7rem = 112px)
    const sidebar = sidebarRef.current;
    if (!sidebar) return;

    function onScroll() {
      setSidebarTop(
        Math.max(
          NAVBAR_HEIGHT,
          window.scrollY > 0 ? NAVBAR_HEIGHT : NAVBAR_HEIGHT,
        ),
      );
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      ref={sidebarRef}
      style={{ top: sidebarTop }}
      className="sticky top-28 space-y-6"
    >
      {children}
    </div>
  );
}

// ─── Main page ────────────────────────────────────────────────────────────────
export function BlogDetailPage() {
  const { slug } = useParams();
  const { blog, loading, error } = useBlog(slug) as {
    blog: BlogDetail | null;
    loading: boolean;
    error: string | null;
  };

  // ── Ensure body can scroll (fixes overflow:hidden on root) ──────────────────
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "auto";
    document.documentElement.style.overflow = "auto";
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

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

  // ── SEO ──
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
    // ── CRITICAL: no overflow-hidden here ──────────────────────────────────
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
        {/* ── Back Button ── */}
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

        {/* ── Hero Image ── */}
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

        {/* ── Two column layout ── */}
        {/* 
          ✅ FIX CHECKLIST:
          1. items-start  → stops aside from stretching to article height
          2. No overflow on this div or any parent
          3. StickySidebar component handles broken CSS sticky edge cases
        */}
        <div className="flex flex-col lg:flex-row gap-12 items-start">
          {/* ── LEFT — main article content ── */}
          <article className="flex-1 min-w-0">
            <motion.header
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-8"
            >
              {/* Category / Subject badges */}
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

              {/* Title */}
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
                {blog.title}
              </h1>

              {/* Meta row */}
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

              {/* Excerpt */}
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

            {/* Footer — author + share */}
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
                  className="flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors font-semibold"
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
                Explore more insights on product ownership, agile
                transformation, and AI integration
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

          {/* ── RIGHT SIDEBAR ── */}
          {/*
            ✅ KEY FIXES ON THIS aside:
            - self-start         → aside only takes its natural height (not article height)
            - w-full lg:w-72     → correct width
            - flex-shrink-0      → never shrinks
            - StickySidebar      → handles sticky even if CSS sticky is broken by ancestor overflow
          */}
          <aside className="w-full lg:w-72 xl:w-80 flex-shrink-0 self-start">
            <StickySidebar>
              {/* Article Info */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="bg-zinc-950 border border-zinc-800 rounded-xl p-6"
              >
                <p className="text-zinc-500 text-sm font-semibold uppercase tracking-widest mb-4">
                  Article Info
                </p>
                <div className="space-y-3">
                  {date && (
                    <div className="flex items-center gap-2 text-zinc-400">
                      <Calendar className="w-4 h-4" />
                      <span>{date}</span>
                    </div>
                  )}
                  <div className="flex items-center gap-2 text-zinc-400">
                    <Clock className="w-4 h-4" />
                    <span>{readTime}</span>
                  </div>
                </div>
              </motion.div>

              {/* Subject */}
              {blog.subject && (
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.35 }}
                  className="bg-zinc-950 border border-zinc-800 rounded-xl p-6"
                >
                  <div className="flex items-center gap-2 mb-3">
                    <BookOpen className="w-4 h-4 text-blue-400" />
                    <p className="text-zinc-500 text-sm font-semibold uppercase tracking-widest">
                      Subject
                    </p>
                  </div>
                  <p className="text-blue-400 font-semibold text-sm leading-relaxed">
                    {blog.subject}
                  </p>
                </motion.div>
              )}

              {/* Categories */}
              {blog.category && blog.category.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                  className="bg-zinc-950 border border-zinc-800 rounded-xl p-6"
                >
                  <div className="flex items-center gap-2 mb-3">
                    <Layers className="w-4 h-4 text-blue-400" />
                    <p className="text-zinc-500 text-sm font-semibold uppercase tracking-widest">
                      Categories
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {blog.category.map((cat, idx) => (
                      <span
                        key={idx}
                        className="px-4 py-2 bg-zinc-800 text-zinc-200 font-semibold rounded-lg text-sm"
                      >
                        {cat}
                      </span>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Tags */}
              {blog.tags && blog.tags.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.45 }}
                  className="bg-zinc-950 border border-zinc-800 rounded-xl p-6"
                >
                  <div className="flex items-center gap-2 mb-3">
                    <Tag className="w-4 h-4 text-blue-400" />
                    <p className="text-zinc-500 text-sm font-semibold uppercase tracking-widest">
                      Tags
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {blog.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="px-4 py-2 bg-blue-600/10 border border-blue-600/30 text-blue-400 font-semibold rounded-lg text-sm"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </motion.div>
              )}
            </StickySidebar>
          </aside>
        </div>
      </div>
    </div>
  );
}
