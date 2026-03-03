import { Link, useParams } from "react-router";
import { useEffect, useRef, useState } from "react";
import { SEO } from "../../components/SEO";
import { PortableTextContent } from "../../components/PortableTextContent";
import { useAiProduct } from "../../hooks/useAiProduct";
import { urlFor } from "../../lib/sanityClient";
import type { SanityImageSource } from "@sanity/image-url/lib/types/types";
import type { PortableTextBlock } from "../../types/blog";

// ─── Font injection ───────────────────────────────────────────────────────────
const fontLink = document.createElement("link");
fontLink.rel = "stylesheet";
fontLink.href =
  "https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500&display=swap";
if (!document.head.querySelector('[href*="Syne"]'))
  document.head.appendChild(fontLink);

const injectCSS = `
  . { font-family: 'Syne', sans-serif; }
  .    { font-family: 'DM Sans', sans-serif; }

  @keyframes pd-fadeUp {
    from { opacity: 0; transform: translateY(24px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes pd-fadeIn {
    from { opacity: 0; }
    to   { opacity: 1; }
  }
  @keyframes pd-lineGrow {
    from { width: 0; }
    to   { width: 100%; }
  }
  @keyframes pd-dotBlink {
    0%, 100% { opacity: 1; }
    50%       { opacity: 0.2; }
  }
  @keyframes pd-scanDown {
    0%   { transform: translateY(-100%); opacity: 0.6; }
    100% { transform: translateY(200%);  opacity: 0; }
  }

  .pd-dot { animation: pd-dotBlink 2.2s ease-in-out infinite; }

  /* Staggered hero entrance */
  .pd-hero-1 { animation: pd-fadeUp 0.6s 0.1s ease both; }
  .pd-hero-2 { animation: pd-fadeUp 0.6s 0.2s ease both; }
  .pd-hero-3 { animation: pd-fadeUp 0.6s 0.3s ease both; }
  .pd-hero-4 { animation: pd-fadeUp 0.6s 0.4s ease both; }
  .pd-hero-5 { animation: pd-fadeUp 0.6s 0.5s ease both; }
  .pd-img-in { animation: pd-fadeIn 0.9s 0.15s ease both; }

  /* Hero image scanline */
  .pd-scanline {
    position: absolute;
    left: 0; right: 0;
    height: 2px;
    background: linear-gradient(90deg, transparent, rgba(34,211,238,0.4), transparent);
    animation: pd-scanDown 3s 1s ease forwards;
    pointer-events: none;
    z-index: 5;
  }

  /* Gallery image hover */
  .pd-gallery-img {
    transition: transform 0.5s cubic-bezier(0.4,0,0.2,1);
    transform: scale(1.02);
  }
  .pd-gallery-item:hover .pd-gallery-img { transform: scale(1.07); }
  .pd-gallery-item {
    overflow: hidden;
    cursor: pointer;
    transition: box-shadow 0.3s ease;
  }
  .pd-gallery-item:hover {
    box-shadow: 0 8px 32px rgba(0,0,0,0.5), 0 0 0 1px rgba(34,211,238,0.15);
  }

  /* Tech pill */
  .pd-tech-pill {
    transition: background 0.2s, color 0.2s, border-color 0.2s;
  }
  .pd-tech-pill:hover {
    background: rgba(34,211,238,0.1);
    color: #22d3ee;
    border-color: rgba(34,211,238,0.3);
  }

  /* Back link */
  .pd-back {
    transition: color 0.2s, gap 0.2s;
    display: inline-flex; align-items: center; gap: 6px;
  }
  .pd-back:hover { color: #22d3ee; }
  .pd-back svg { transition: transform 0.2s; }
  .pd-back:hover svg { transform: translateX(-3px); }

  /* CTA button */
  .pd-cta-btn {
    transition: background 0.25s, box-shadow 0.25s, transform 0.2s, border-color 0.25s;
  }
  .pd-cta-btn:hover {
    background: rgba(34,211,238,0.12);
    box-shadow: 0 0 0 1px rgba(34,211,238,0.5), 0 8px 24px rgba(34,211,238,0.12);
    transform: translateY(-2px);
    border-color: rgba(34,211,238,0.6);
  }

  /* Section fade-up on scroll */
  .pd-section {
    opacity: 0;
    transform: translateY(20px);
    transition: opacity 0.6s ease, transform 0.6s ease;
  }
  .pd-section.pd-visible {
    opacity: 1;
    transform: translateY(0);
  }

  /* Sidebar sticky */
  @media (min-width: 1024px) {
    .pd-sidebar { position: sticky; top: 6rem; }
  }
`;

if (!document.head.querySelector("#pd-styles")) {
  const s = document.createElement("style");
  s.id = "pd-styles";
  s.textContent = injectCSS;
  document.head.appendChild(s);
}

// ─── Intersection observer hook ───────────────────────────────────────────────
function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.classList.add("pd-visible");
          obs.disconnect();
        }
      },
      { threshold: 0.08 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return ref;
}

// ─── Section wrapper ──────────────────────────────────────────────────────────
function Section({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useReveal();
  return (
    <div ref={ref} className={`pd-section ${className}`}>
      {children}
    </div>
  );
}

// ─── Section heading ──────────────────────────────────────────────────────────
function SectionHeading({ label, title }: { label: string; title: string }) {
  return (
    <div className="flex items-center gap-3 mb-5">
      <div className="h-px flex-1 bg-zinc-800" />
      <span className=" text-[10px] font-bold tracking-[0.18em] uppercase text-zinc-600">
        {label}
      </span>
      <div className="h-px w-8 bg-cyan-400/40" />
    </div>
  );
}

// ─── Tech pill ────────────────────────────────────────────────────────────────
function TechPill({ label }: { label: string }) {
  return (
    <span className="pd-tech-pill   text-zinc-400 border border-zinc-800 bg-zinc-900/70 text-[11px] px-3 py-1.5 rounded-lg tracking-wide cursor-default">
      {label}
    </span>
  );
}

// ─── Challenge / Solution list ────────────────────────────────────────────────
function InfoList({
  items,
  type,
}: {
  items: string[];
  type: "challenge" | "solution";
}) {
  const isChallenge = type === "challenge";
  return (
    <div
      className={`rounded-xl border overflow-hidden ${isChallenge ? "border-rose-900/40" : "border-cyan-900/40"}`}
    >
      <div
        className={`flex items-center gap-2.5 px-4 py-3 border-b ${isChallenge ? "border-rose-900/30 bg-rose-950/20" : "border-cyan-900/30 bg-cyan-950/10"}`}
      >
        <div
          className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${isChallenge ? "bg-rose-500/10 border border-rose-500/25" : "bg-cyan-400/10 border border-cyan-400/25"}`}
        >
          {isChallenge ? (
            <svg
              width="11"
              height="11"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#f43f5e"
              strokeWidth="2.2"
              strokeLinecap="round"
            >
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="8" x2="12" y2="12" />
              <line x1="12" y1="16" x2="12.01" y2="16" />
            </svg>
          ) : (
            <svg
              width="11"
              height="11"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#22d3ee"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="20 6 9 17 4 12" />
            </svg>
          )}
        </div>
        <span
          className={` text-[10px] font-bold tracking-[0.14em] uppercase ${isChallenge ? "text-rose-400" : "text-cyan-400"}`}
        >
          {isChallenge ? "Challenges" : "Solutions"}
        </span>
      </div>
      <ul className="px-4 py-3 flex flex-col gap-2.5 bg-zinc-900/30">
        {items.map((item, i) => (
          <li key={i} className="flex items-start gap-3">
            <span
              className={`mt-[7px] w-1.5 h-1.5 rounded-full shrink-0 block ${isChallenge ? "bg-rose-500/70" : "bg-cyan-400/70"}`}
            />
            <span className="  text-zinc-300 text-[13.5px] leading-relaxed">
              {item}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

// ─── Loading skeleton ─────────────────────────────────────────────────────────
function LoadingSkeleton() {
  return (
    <div className="min-h-screen bg-zinc-950   animate-pulse pt-20 pb-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="h-3 w-28 bg-zinc-800 rounded-full mb-10" />
        <div className="grid lg:grid-cols-[1fr_320px] gap-10">
          <div className="space-y-6">
            <div className="h-8 w-2/3 bg-zinc-800 rounded-full" />
            <div className="h-5 w-1/3 bg-zinc-800 rounded-full" />
            <div className="h-px bg-zinc-800" />
            <div className="aspect-video bg-zinc-900 rounded-2xl" />
            <div className="space-y-3">
              <div className="h-3 w-full bg-zinc-800 rounded-full" />
              <div className="h-3 w-5/6 bg-zinc-800 rounded-full" />
              <div className="h-3 w-4/6 bg-zinc-800 rounded-full" />
            </div>
          </div>
          <div className="space-y-4">
            <div className="h-40 bg-zinc-900 rounded-2xl" />
            <div className="h-32 bg-zinc-900 rounded-2xl" />
          </div>
        </div>
      </div>
    </div>
  );
}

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

// ─── Gallery lightbox (simple) ───────────────────────────────────────────────
function Gallery({ images }: { images: SanityImageSource[] }) {
  const [active, setActive] = useState<number | null>(null);
  return (
    <>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {images.map((img, i) => (
          <div
            key={i}
            className="pd-gallery-item rounded-xl overflow-hidden aspect-video bg-zinc-900"
            onClick={() => setActive(i)}
          >
            <img
              // @ts-ignore
              src={urlFor(img)?.width(600).height(340).url()}
              alt={`Gallery ${i + 1}`}
              className="pd-gallery-img w-full h-full object-cover"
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
            className="absolute top-5 right-5  text-zinc-500 hover:text-white text-sm transition-colors"
            onClick={() => setActive(null)}
          >
            ✕ Close
          </button>
          <img
            // @ts-ignore
            src={urlFor(images[active])?.width(1400).height(800).url()}
            alt={`Gallery ${active + 1}`}
            className="max-w-full max-h-[85vh] rounded-xl object-contain"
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
                className={`w-1.5 h-1.5 rounded-full transition-all ${i === active ? "bg-cyan-400 w-4" : "bg-zinc-600"}`}
              />
            ))}
          </div>
        </div>
      )}
    </>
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

  if (loading) return <LoadingSkeleton />;

  if (error)
    return (
      <div className="min-h-screen bg-zinc-950   flex items-center justify-center px-4">
        <div className="text-center">
          <p className="text-rose-400 text-sm border border-rose-900/40 bg-rose-950/20 rounded-lg px-5 py-3">
            {error}
          </p>
          <Link
            to="/ai-products"
            className="pd-back  text-zinc-500 text-xs uppercase tracking-widest mt-6 inline-flex"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="19" y1="12" x2="5" y2="12" />
              <polyline points="12 19 5 12 12 5" />
            </svg>
            Back
          </Link>
        </div>
      </div>
    );

  if (!aiProduct)
    return (
      <div className="min-h-screen bg-zinc-950   flex items-center justify-center px-4">
        <div className="text-center space-y-3">
          <p className=" text-zinc-400 text-lg">Product not found.</p>
          <Link
            to="/ai-products"
            className="pd-back  text-zinc-500 text-xs uppercase tracking-widest inline-flex"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="19" y1="12" x2="5" y2="12" />
              <polyline points="12 19 5 12 12 5" />
            </svg>
            Back to AI Products
          </Link>
        </div>
      </div>
    );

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

  return (
    <div className="min-h-screen bg-zinc-950  ">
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

      {/* ── Ambient background glow ── */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[80vw] h-[40vh] bg-radial-gradient opacity-100"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(34,211,238,0.04) 0%, transparent 70%)",
          }}
        />
      </div>

      <div className="relative z-10 pt-20 pb-20 px-4 sm:px-6 lg:px-10 max-w-6xl mx-auto">
        {/* ── Back nav ── */}
        <div className="pd-hero-1 mb-10">
          <Link
            to="/ai-products"
            className="pd-back  text-zinc-600 hover:text-cyan-400 text-[10px] font-bold uppercase tracking-[0.15em]"
          >
            <svg
              width="13"
              height="13"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="19" y1="12" x2="5" y2="12" />
              <polyline points="12 19 5 12 12 5" />
            </svg>
            AI Products
          </Link>
        </div>

        {/* ── Main grid: content + sidebar ── */}
        <div className="grid lg:grid-cols-[1fr_300px] xl:grid-cols-[1fr_320px] gap-10 xl:gap-14">
          {/* ════ LEFT COLUMN ════ */}
          <div className="flex flex-col gap-8 min-w-0">
            {/* ── Hero header ── */}
            <div className="flex flex-col gap-4">
              {/* Eyebrow */}
              <div className="pd-hero-2 flex items-center gap-2.5">
                <span className="pd-dot w-1.5 h-1.5 rounded-full bg-cyan-400 block shrink-0" />
                <span className=" text-[10px] text-cyan-400 tracking-[0.18em] uppercase font-bold">
                  {aiProduct.productType || "AI Product"}
                </span>
                {aiProduct.isPopular && (
                  <>
                    <span className="w-[3px] h-[3px] rounded-full bg-zinc-700 inline-block" />
                    <span className=" text-[9px] text-amber-400 tracking-[0.14em] uppercase font-bold border border-amber-400/30 bg-amber-400/8 px-2 py-0.5 rounded">
                      ✦ Popular
                    </span>
                  </>
                )}
              </div>

              {/* Title */}
              <h1 className="pd-hero-3  text-white font-extrabold tracking-tight leading-tight text-[clamp(1.75rem,5vw,3rem)]">
                {aiProduct.title}
              </h1>

              {/* Product name if different from title */}
              {aiProduct.productName &&
                aiProduct.productName !== aiProduct.title && (
                  <p className="pd-hero-3   text-zinc-500 text-sm tracking-wide -mt-1">
                    {aiProduct.productName}
                  </p>
                )}

              {/* Cyan rule */}
              <div className="pd-hero-3 h-px w-12 bg-cyan-400/50" />

              {/* Short summary */}
              {aiProduct.shortSummary && (
                <p className="pd-hero-4   text-zinc-200 text-[15px] leading-relaxed max-w-2xl">
                  {aiProduct.shortSummary}
                </p>
              )}

              {/* Purpose */}
              {aiProduct.productPurpose && (
                <div className="pd-hero-4 flex items-start gap-3 bg-zinc-900/60 border border-zinc-800/70 rounded-xl px-4 py-3 max-w-2xl">
                  <div className="mt-0.5 w-6 h-6 flex items-center justify-center rounded-full bg-cyan-400/10 border border-cyan-400/20 shrink-0">
                    <svg
                      width="11"
                      height="11"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#22d3ee"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                    >
                      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                    </svg>
                  </div>
                  <div>
                    <span className=" text-[9px] font-bold tracking-[0.14em] uppercase text-cyan-400 block mb-0.5">
                      Purpose
                    </span>
                    <span className="  text-zinc-300 text-[13.5px] leading-relaxed">
                      {aiProduct.productPurpose}
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* ── Hero image ── */}
            {aiProduct.heroImage && (
              <div className="pd-img-in relative rounded-2xl overflow-hidden bg-zinc-900 border border-zinc-800/60">
                <div className="pd-scanline" />
                <img
                  // @ts-ignore
                  src={urlFor(aiProduct.heroImage)
                    ?.width(1200)
                    .height(640)
                    .url()}
                  alt={aiProduct.title}
                  className="w-full object-cover"
                  style={{ maxHeight: "520px" }}
                />
                {/* Cyan top accent */}
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-cyan-400/50" />
              </div>
            )}

            {/* ── Challenges ── */}
            {aiProduct.challenges && aiProduct.challenges.length > 0 && (
              <Section>
                <SectionHeading label="Challenges" title="" />
                <InfoList items={aiProduct.challenges} type="challenge" />
              </Section>
            )}

            {/* ── Solutions ── */}
            {aiProduct.solutions && aiProduct.solutions.length > 0 && (
              <Section>
                <SectionHeading label="Solutions" title="" />
                <InfoList items={aiProduct.solutions} type="solution" />
              </Section>
            )}

            {/* ── Gallery ── */}
            {aiProduct.galleryImages && aiProduct.galleryImages.length > 0 && (
              <Section>
                <SectionHeading label="Gallery" title="" />
                <Gallery images={aiProduct.galleryImages} />
              </Section>
            )}

            {/* ── Body content ── */}
            {aiProduct.body && aiProduct.body.length > 0 && (
              <Section>
                <SectionHeading label="Overview" title="" />
                <div className="prose-custom   text-zinc-300 text-[14.5px] leading-relaxed">
                  <PortableTextContent blocks={aiProduct.body} />
                </div>
              </Section>
            )}
          </div>

          {/* ════ RIGHT SIDEBAR ════ */}
          <aside className="pd-sidebar flex flex-col gap-5 h-fit">
            {/* ── CTA card ── */}
            {aiProduct.productUrl && (
              <Section>
                <a
                  href={aiProduct.productUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pd-cta-btn block w-full text-center  text-[11px] font-bold tracking-[0.14em] uppercase text-cyan-400 border border-cyan-400/35 bg-cyan-400/5 rounded-xl px-5 py-4 transition-colors"
                >
                  <div className="flex items-center justify-center gap-2">
                    <svg
                      width="13"
                      height="13"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                      <polyline points="15 3 21 3 21 9" />
                      <line x1="10" y1="14" x2="21" y2="3" />
                    </svg>
                    Launch Product
                  </div>
                </a>
              </Section>
            )}

            {/* ── Meta card ── */}
            <Section>
              <div className="bg-zinc-900/50 border border-zinc-800/70 rounded-2xl overflow-hidden">
                <div className="px-5 py-4 border-b border-zinc-800/60">
                  <span className=" text-[10px] font-bold tracking-[0.16em] uppercase text-zinc-600">
                    Product Info
                  </span>
                </div>
                <div className="divide-y divide-zinc-800/50">
                  {[
                    { label: "Type", value: aiProduct.productType },
                    { label: "Published", value: date },
                    {
                      label: "Status",
                      value: aiProduct.isPopular ? "Popular" : "Active",
                    },
                  ]
                    .filter((r) => r.value)
                    .map((row, i) => (
                      <div
                        key={i}
                        className="flex items-center justify-between px-5 py-3 gap-3"
                      >
                        <span className=" text-[10px] font-bold tracking-[0.1em] uppercase text-zinc-600 shrink-0">
                          {row.label}
                        </span>
                        <span
                          className={`  text-[12.5px] text-right ${row.label === "Status" && aiProduct.isPopular ? "text-amber-400" : "text-zinc-300"}`}
                        >
                          {row.value}
                        </span>
                      </div>
                    ))}
                </div>
              </div>
            </Section>

            {/* ── Tech stack ── */}
            {aiProduct.technologiesUsed &&
              aiProduct.technologiesUsed.length > 0 && (
                <Section>
                  <div className="bg-zinc-900/50 border border-zinc-800/70 rounded-2xl overflow-hidden">
                    <div className="px-5 py-4 border-b border-zinc-800/60">
                      <span className=" text-[10px] font-bold tracking-[0.16em] uppercase text-zinc-600">
                        Tech Stack
                      </span>
                    </div>
                    <div className="px-5 py-4 flex flex-wrap gap-2">
                      {aiProduct.technologiesUsed.map((tech, i) => (
                        <TechPill key={i} label={tech} />
                      ))}
                    </div>
                  </div>
                </Section>
              )}

            {/* ── Quick summary stats ── */}
            <Section>
              <div className="grid grid-cols-2 gap-px bg-zinc-800/60 rounded-xl overflow-hidden">
                {[
                  {
                    label: "Challenges",
                    value: String(aiProduct.challenges?.length ?? 0).padStart(
                      2,
                      "0",
                    ),
                    color: "text-rose-400",
                  },
                  {
                    label: "Solutions",
                    value: String(aiProduct.solutions?.length ?? 0).padStart(
                      2,
                      "0",
                    ),
                    color: "text-cyan-400",
                  },
                  {
                    label: "Technologies",
                    value: String(
                      aiProduct.technologiesUsed?.length ?? 0,
                    ).padStart(2, "0"),
                    color: "text-zinc-300",
                  },
                  {
                    label: "Images",
                    value: String(
                      (aiProduct.galleryImages?.length ?? 0) +
                        (aiProduct.heroImage ? 1 : 0),
                    ).padStart(2, "0"),
                    color: "text-zinc-300",
                  },
                ].map((stat, i) => (
                  <div
                    key={i}
                    className="bg-zinc-900/80 flex flex-col items-center justify-center py-4 gap-0.5 cursor-default group"
                  >
                    <span
                      className={` font-extrabold text-xl tracking-tight transition-colors duration-200 group-hover:text-cyan-400 ${stat.color}`}
                    >
                      {stat.value}
                    </span>
                    <span className="  text-zinc-600 text-[9px] tracking-widest uppercase text-center">
                      {stat.label}
                    </span>
                  </div>
                ))}
              </div>
            </Section>

            {/* ── Back link ── */}
            <Section>
              <Link
                to="/ai-products"
                className="pd-back w-full justify-center  text-zinc-600 hover:text-zinc-400 text-[10px] font-bold uppercase tracking-[0.15em] py-3 border border-zinc-800 rounded-xl hover:border-zinc-700 transition-all duration-200"
              >
                <svg
                  width="13"
                  height="13"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="19" y1="12" x2="5" y2="12" />
                  <polyline points="12 19 5 12 12 5" />
                </svg>
                All AI Products
              </Link>
            </Section>
          </aside>
        </div>
      </div>
    </div>
  );
}
