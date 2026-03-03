import { Link, useParams } from "react-router";
import { useEffect, useRef, useState } from "react";
import { SEO } from "../../components/SEO";
import { PortableTextContent } from "../../components/PortableTextContent";
import { useBlog } from "../../hooks/useBlog";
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

  @keyframes bd-fadeUp {
    from { opacity: 0; transform: translateY(22px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes bd-fadeIn {
    from { opacity: 0; }
    to   { opacity: 1; }
  }
  @keyframes bd-dotBlink {
    0%, 100% { opacity: 1; }
    50%       { opacity: 0.2; }
  }
  @keyframes bd-lineGrow {
    from { scaleX: 0; }
    to   { scaleX: 1; }
  }
  @keyframes bd-scanDown {
    0%   { transform: translateY(-100%); opacity: 0.5; }
    100% { transform: translateY(200%);  opacity: 0; }
  }
  @keyframes bd-readProgress {
    from { width: 0%; }
    to   { width: 100%; }
  }

  .bd-dot { animation: bd-dotBlink 2.2s ease-in-out infinite; }

  /* Staggered hero entrance */
  .bd-h1 { animation: bd-fadeUp 0.55s 0.05s ease both; }
  .bd-h2 { animation: bd-fadeUp 0.55s 0.15s ease both; }
  .bd-h3 { animation: bd-fadeUp 0.55s 0.25s ease both; }
  .bd-h4 { animation: bd-fadeUp 0.55s 0.35s ease both; }
  .bd-h5 { animation: bd-fadeUp 0.55s 0.45s ease both; }
  .bd-img-in { animation: bd-fadeIn 0.9s 0.2s ease both; }

  /* Scanline on hero image */
  .bd-scanline {
    position: absolute; left: 0; right: 0;
    height: 2px;
    background: linear-gradient(90deg, transparent, rgba(34,211,238,0.35), transparent);
    animation: bd-scanDown 3s 0.8s ease forwards;
    pointer-events: none; z-index: 5;
  }

  /* Read progress bar at top of page */
  .bd-progress {
    position: fixed; top: 0; left: 0;
    height: 2px;
    background: linear-gradient(90deg, #22d3ee, #67e8f9);
    z-index: 100;
    transition: width 0.1s linear;
  }

  /* Gallery */
  .bd-gallery-img { transition: transform 0.5s cubic-bezier(0.4,0,0.2,1); transform: scale(1.02); }
  .bd-gallery-item { overflow: hidden; cursor: pointer; transition: box-shadow 0.3s ease; }
  .bd-gallery-item:hover .bd-gallery-img { transform: scale(1.07); }
  .bd-gallery-item:hover { box-shadow: 0 8px 32px rgba(0,0,0,0.5), 0 0 0 1px rgba(34,211,238,0.15); }

  /* Tag / category pill */
  .bd-tag {
    transition: background 0.2s, color 0.2s, border-color 0.2s;
    cursor: default;
  }
  .bd-tag:hover { background: rgba(34,211,238,0.1); color: #22d3ee; border-color: rgba(34,211,238,0.3); }

  /* Back link */
  .bd-back { transition: color 0.2s; display: inline-flex; align-items: center; gap: 6px; }
  .bd-back:hover { color: #22d3ee; }
  .bd-back svg { transition: transform 0.2s; }
  .bd-back:hover svg { transform: translateX(-3px); }

  /* Share buttons */
  .bd-share-btn {
    transition: background 0.2s, color 0.2s, border-color 0.2s, transform 0.15s;
    display: flex; align-items: center; justify-content: center; gap: 6px;
  }
  .bd-share-btn:hover {
    transform: translateY(-1px);
  }

  /* Copy URL input */
  .bd-copy-input {
    transition: border-color 0.2s, box-shadow 0.2s;
  }
  .bd-copy-input:focus-within {
    border-color: rgba(34,211,238,0.3);
    box-shadow: 0 0 0 1px rgba(34,211,238,0.12);
  }

  /* Copy success flash */
  @keyframes bd-copyFlash {
    0%   { background: rgba(34,211,238,0.15); }
    100% { background: transparent; }
  }
  .bd-copy-flash { animation: bd-copyFlash 0.6s ease forwards; }

  /* Sidebar sticky */
  @media (min-width: 1024px) {
    .bd-sidebar { position: sticky; top: 6rem; }
  }

  /* Section scroll reveal */
  .bd-reveal {
    opacity: 0; transform: translateY(18px);
    transition: opacity 0.55s ease, transform 0.55s ease;
  }
  .bd-reveal.bd-visible { opacity: 1; transform: translateY(0); }

  /* Prose body styles */
  .bd-prose { color: #d4d4d8; font-size: clamp(14px, 2.2vw, 15.5px); line-height: 1.85; }
  .bd-prose h1, .bd-prose h2, .bd-prose h3, .bd-prose h4 {
    font-family: 'Syne', sans-serif; font-weight: 800;
    color: #fafafa; margin-top: 2em; margin-bottom: 0.6em;
    letter-spacing: -0.02em; line-height: 1.25;
  }
  .bd-prose h2 { font-size: clamp(1.1rem, 3vw, 1.35rem); }
  .bd-prose h3 { font-size: clamp(1rem, 2.5vw, 1.15rem); }
  .bd-prose p  { margin-bottom: 1.25em; }
  .bd-prose a  { color: #22d3ee; text-decoration: underline; text-decoration-color: rgba(34,211,238,0.3); }
  .bd-prose a:hover { text-decoration-color: #22d3ee; }
  .bd-prose ul, .bd-prose ol { padding-left: 1.25em; margin-bottom: 1.25em; }
  .bd-prose li { margin-bottom: 0.4em; }
  .bd-prose blockquote {
    border-left: 2px solid rgba(34,211,238,0.4);
    padding-left: 1rem; margin-left: 0;
    color: #a1a1aa; font-style: italic;
  }
  .bd-prose strong { color: #f4f4f5; font-weight: 600; }
  .bd-prose code {
    font-size: 0.85em; background: rgba(34,211,238,0.07);
    border: 1px solid rgba(34,211,238,0.15);
    padding: 0.15em 0.45em; border-radius: 4px; color: #67e8f9;
  }
  .bd-prose pre {
    background: #0d0d14; border: 1px solid #27272a;
    border-radius: 10px; padding: 1rem; overflow-x: auto; font-size: 13px;
    margin-bottom: 1.5em;
  }
  .bd-prose pre code { background: none; border: none; padding: 0; color: #e4e4e7; }
  .bd-prose hr { border-color: #27272a; margin: 2em 0; }

  @media (max-width: 380px) {
    .bd-share-social { grid-template-columns: 1fr 1fr; }
  }
`;

if (!document.head.querySelector("#bd-styles")) {
  const s = document.createElement("style");
  s.id = "bd-styles";
  s.textContent = injectCSS;
  document.head.appendChild(s);
}

// ─── Read progress bar ────────────────────────────────────────────────────────
function ReadProgress() {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const update = () => {
      const el = document.documentElement;
      const scrolled = el.scrollTop;
      const total = el.scrollHeight - el.clientHeight;
      setProgress(total > 0 ? (scrolled / total) * 100 : 0);
    };
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return <div className="bd-progress" style={{ width: `${progress}%` }} />;
}

// ─── Intersection reveal hook ─────────────────────────────────────────────────
function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.classList.add("bd-visible");
          obs.disconnect();
        }
      },
      { threshold: 0.07 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return ref;
}

function Reveal({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useReveal();
  return (
    <div ref={ref} className={`bd-reveal ${className}`}>
      {children}
    </div>
  );
}

// ─── Section heading ──────────────────────────────────────────────────────────
function SectionHeading({ label }: { label: string }) {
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

// ─── Tag/Category pill ────────────────────────────────────────────────────────
function Pill({
  label,
  variant = "tag",
}: {
  label: string;
  variant?: "tag" | "category" | "subject";
}) {
  const styles = {
    tag: "text-zinc-500 border-zinc-800 bg-zinc-900/60",
    category: "text-zinc-400 border-zinc-700 bg-zinc-900",
    subject: "text-cyan-400 border-cyan-400/30 bg-cyan-400/8",
  };
  return (
    <span
      className={`bd-tag   text-[10px] border px-2.5 py-1 rounded-lg tracking-wide ${styles[variant]}`}
    >
      {variant === "tag" ? `#${label}` : label}
    </span>
  );
}

// ─── Gallery with lightbox ────────────────────────────────────────────────────
function Gallery({ images }: { images: SanityImageSource[] }) {
  const [active, setActive] = useState<number | null>(null);
  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
        {images.map((img, i) => (
          <div
            key={i}
            className="bd-gallery-item rounded-xl overflow-hidden aspect-video bg-zinc-900"
            onClick={() => setActive(i)}
          >
            <img
              // @ts-ignore
              src={urlFor(img)?.width(600).height(340).url()}
              alt={`Gallery ${i + 1}`}
              className="bd-gallery-img w-full h-full object-cover"
              loading="lazy"
            />
          </div>
        ))}
      </div>

      {active !== null && (
        <div
          className="fixed inset-0 bg-zinc-950/96 backdrop-blur-sm z-50 flex items-center justify-center p-4"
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
                className={`h-1.5 rounded-full transition-all duration-200 ${i === active ? "bg-cyan-400 w-4" : "bg-zinc-600 w-1.5"}`}
              />
            ))}
          </div>
        </div>
      )}
    </>
  );
}

// ─── Share card ───────────────────────────────────────────────────────────────
function ShareCard({ url, title }: { url: string; title: string }) {
  const [copied, setCopied] = useState(false);
  const [flashClass, setFlashClass] = useState("");

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setFlashClass("bd-copy-flash");
      setTimeout(() => {
        setCopied(false);
        setFlashClass("");
      }, 2000);
    } catch {
      // fallback
      const el = document.createElement("textarea");
      el.value = url;
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      document.body.removeChild(el);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const encoded = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);

  const shareLinks = [
    {
      label: "X / Twitter",
      href: `https://twitter.com/intent/tweet?url=${encoded}&text=${encodedTitle}`,
      color: "hover:border-zinc-600 hover:text-white",
      icon: (
        <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      ),
    },
    {
      label: "LinkedIn",
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${encoded}`,
      color: "hover:border-[#0a66c2]/50 hover:text-[#0a66c2]",
      icon: (
        <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
        </svg>
      ),
    },
    {
      label: "WhatsApp",
      href: `https://wa.me/?text=${encodedTitle}%20${encoded}`,
      color: "hover:border-[#25d366]/40 hover:text-[#25d366]",
      icon: (
        <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z" />
        </svg>
      ),
    },
  ];

  return (
    <div className="bg-zinc-900/50 border border-zinc-800/70 rounded-2xl overflow-hidden">
      {/* Header */}
      <div className="px-5 py-4 border-b border-zinc-800/60 flex items-center justify-between">
        <span className=" text-[10px] font-bold tracking-[0.16em] uppercase text-zinc-600">
          Share Article
        </span>
        <svg
          width="11"
          height="11"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#52525b"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="18" cy="5" r="3" />
          <circle cx="6" cy="12" r="3" />
          <circle cx="18" cy="19" r="3" />
          <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
          <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
        </svg>
      </div>

      <div className="px-5 py-4 flex flex-col gap-4">
        {/* Copy URL row */}
        <div
          className={`bd-copy-input flex items-center gap-0 border border-zinc-800 rounded-xl overflow-hidden ${flashClass}`}
        >
          <span className="  text-[11px] text-zinc-600 px-3 truncate flex-1 py-2.5 min-w-0 select-all cursor-text">
            {url}
          </span>
          <button
            onClick={handleCopy}
            className={`shrink-0 px-3.5 py-2.5  text-[9px] font-bold tracking-[0.12em] uppercase transition-all duration-200 border-l border-zinc-800 ${
              copied
                ? "text-cyan-400 bg-cyan-400/10"
                : "text-zinc-500 hover:text-cyan-400 hover:bg-cyan-400/8"
            }`}
          >
            {copied ? (
              <span className="flex items-center gap-1.5">
                <svg
                  width="11"
                  height="11"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                Copied
              </span>
            ) : (
              <span className="flex items-center gap-1.5">
                <svg
                  width="11"
                  height="11"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="9" y="9" width="13" height="13" rx="2" />
                  <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                </svg>
                Copy
              </span>
            )}
          </button>
        </div>

        {/* Divider */}
        <div className="flex items-center gap-3">
          <div className="h-px flex-1 bg-zinc-800/80" />
          <span className="  text-[10px] text-zinc-700 tracking-widest uppercase">
            or share via
          </span>
          <div className="h-px flex-1 bg-zinc-800/80" />
        </div>

        {/* Social buttons — 3-col on mobile, stacked on narrow */}
        <div className="bd-share-social grid grid-cols-3 gap-2">
          {shareLinks.map((s, i) => (
            <a
              key={i}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`bd-share-btn  text-[9px] font-bold tracking-[0.08em] uppercase text-zinc-500 border border-zinc-800 rounded-xl px-2 py-2.5 ${s.color} transition-all duration-200 flex-col gap-1.5`}
            >
              {s.icon}
              <span className="hidden sm:inline lg:hidden xl:inline">
                {s.label}
              </span>
              <span className="sm:hidden">{s.label.split(" ")[0]}</span>
            </a>
          ))}
        </div>

        {/* Native share (mobile) */}
        {typeof navigator !== "undefined" && "share" in navigator && (
          <button
            onClick={() => navigator.share({ title, url }).catch(() => {})}
            className="bd-share-btn w-full  text-[10px] font-bold tracking-[0.1em] uppercase text-zinc-500 border border-zinc-800 rounded-xl px-3 py-2.5 hover:border-cyan-400/40 hover:text-cyan-400 transition-all duration-200 mt-1"
          >
            <svg
              width="13"
              height="13"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
              <polyline points="16 6 12 2 8 6" />
              <line x1="12" y1="2" x2="12" y2="15" />
            </svg>
            Share via Device
          </button>
        )}
      </div>
    </div>
  );
}

// ─── Loading skeleton ─────────────────────────────────────────────────────────
function LoadingSkeleton() {
  return (
    <div className="min-h-screen bg-zinc-950   animate-pulse pt-16 sm:pt-20 pb-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="h-3 w-24 bg-zinc-800 rounded-full mb-7 sm:mb-10" />
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-8 sm:gap-10">
          <div className="space-y-5 sm:space-y-6">
            <div className="flex gap-2">
              <div className="h-5 w-20 bg-zinc-800 rounded-lg" />
              <div className="h-5 w-16 bg-zinc-800 rounded-lg" />
            </div>
            <div className="h-9 w-4/5 bg-zinc-800 rounded-full" />
            <div className="h-4 w-1/2 bg-zinc-800 rounded-full" />
            <div className="aspect-video bg-zinc-900 rounded-2xl" />
            <div className="space-y-3 pt-2">
              {[1, 2, 3, 4, 5].map((i) => (
                <div
                  key={i}
                  className="h-3 bg-zinc-800 rounded-full"
                  style={{ width: `${90 - i * 5}%` }}
                />
              ))}
            </div>
          </div>
          <div className="space-y-4">
            <div className="h-36 bg-zinc-900 rounded-2xl" />
            <div className="h-28 bg-zinc-900 rounded-2xl" />
            <div className="h-24 bg-zinc-900 rounded-2xl" />
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Types ────────────────────────────────────────────────────────────────────
interface BlogDetail {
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
  Subject?: string;
  isPopular?: boolean;
  seoTitle?: string;
  seoDescription?: string;
  seoImage?: SanityImageSource;
}

// ─── Main page ────────────────────────────────────────────────────────────────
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
      <div className="min-h-screen bg-zinc-950   flex items-center justify-center px-4">
        <div className="text-center space-y-4">
          <p className="text-rose-400 text-sm border border-rose-900/40 bg-rose-950/20 rounded-lg px-5 py-3">
            {error}
          </p>
          <Link
            to="/blog"
            className="bd-back  text-zinc-500 text-[10px] font-bold uppercase tracking-widest"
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
            Back to Blog
          </Link>
        </div>
      </div>
    );

  if (!blog)
    return (
      <div className="min-h-screen bg-zinc-950   flex items-center justify-center px-4">
        <div className="text-center space-y-4">
          <p className=" text-zinc-400 text-xl">Post not found.</p>
          <Link
            to="/blog"
            className="bd-back  text-zinc-500 text-[10px] font-bold uppercase tracking-widest"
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
            Back to Blog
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
  const url = `${window.location.origin}/blog/${blog.slug}`;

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

  return (
    <div className="min-h-screen bg-zinc-950  ">
      <ReadProgress />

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

      {/* Ambient glow */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[70vw] h-[35vh]"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(34,211,238,0.03) 0%, transparent 70%)",
          }}
        />
      </div>

      <div className="relative z-10 pt-16 sm:pt-20 pb-16 sm:pb-24 px-4 sm:px-6 lg:px-10 max-w-6xl mx-auto">
        {/* ── Back nav ── */}
        <div className="bd-h1 mb-7 sm:mb-10">
          <Link
            to="/blogs"
            className="bd-back  text-zinc-600 hover:text-cyan-400 text-[10px] font-bold uppercase tracking-[0.15em]"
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
            Blog
          </Link>
        </div>

        {/* ── Main grid: article + sidebar, stacks on mobile ── */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px] xl:grid-cols-[1fr_300px] gap-8 sm:gap-10 xl:gap-14">
          {/* ════ LEFT — article ════ */}
          <article className="flex flex-col gap-6 sm:gap-8 min-w-0 overflow-hidden">
            {/* ── Header ── */}
            <header className="flex flex-col gap-3 sm:gap-4">
              {/* Categories + Subject */}
              <div className="bd-h2 flex flex-wrap items-center gap-2">
                {blog.Subject && (
                  <span className=" text-[10px] font-bold tracking-[0.16em] uppercase text-cyan-400 flex items-center gap-1.5">
                    <span className="bd-dot w-1.5 h-1.5 rounded-full bg-cyan-400 block shrink-0" />
                    {blog.Subject}
                  </span>
                )}
                {blog.Subject && blog.category && blog.category.length > 0 && (
                  <span className="w-[3px] h-[3px] rounded-full bg-zinc-700 inline-block" />
                )}
                {blog.category?.map((cat, i) => (
                  <Pill key={i} label={cat} variant="category" />
                ))}
                {blog.isPopular && (
                  <span className=" text-[9px] font-bold tracking-[0.12em] uppercase text-amber-400 border border-amber-400/30 bg-amber-400/8 px-2 py-0.5 rounded ml-1">
                    ✦ Popular
                  </span>
                )}
              </div>

              {/* Title */}
              <h1 className="bd-h3  text-white font-extrabold tracking-tight leading-tight text-[clamp(1.4rem,5vw,2.75rem)]">
                {blog.title}
              </h1>

              {/* Cyan rule */}
              <div className="bd-h3 h-px w-12 bg-cyan-400/50" />

              {/* Excerpt — highlighted */}
              {blog.excerpt && (
                <p className="bd-h4   text-zinc-200 text-[14px] sm:text-[15px] leading-relaxed border-l-2 border-cyan-400/40 pl-3 sm:pl-4 max-w-2xl">
                  {blog.excerpt}
                </p>
              )}

              {/* Meta row */}
              <div className="bd-h5 flex items-center gap-3 flex-wrap pt-1">
                {date && (
                  <span className="  text-[11px] text-zinc-500 flex items-center gap-1.5">
                    <svg
                      width="10"
                      height="10"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <rect x="3" y="4" width="18" height="18" rx="2" />
                      <line x1="16" y1="2" x2="16" y2="6" />
                      <line x1="8" y1="2" x2="8" y2="6" />
                      <line x1="3" y1="10" x2="21" y2="10" />
                    </svg>
                    {date}
                  </span>
                )}
                <span className="w-[3px] h-[3px] rounded-full bg-zinc-700 inline-block" />
                <span className="  text-[11px] text-zinc-500 flex items-center gap-1.5">
                  <svg
                    width="10"
                    height="10"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                  {readTime}
                </span>
                {wordCount > 0 && (
                  <>
                    <span className="w-[3px] h-[3px] rounded-full bg-zinc-700 inline-block" />
                    <span className="  text-[11px] text-zinc-600">
                      {wordCount.toLocaleString()} words
                    </span>
                  </>
                )}
              </div>
            </header>

            {/* ── Hero image ── */}
            {blog.mainImage && (
              <div className="bd-img-in relative rounded-2xl overflow-hidden bg-zinc-900 border border-zinc-800/60">
                <div className="bd-scanline" />
                <img
                  // @ts-ignore
                  src={urlFor(blog.mainImage)?.width(1200).height(640).url()}
                  alt={blog.title}
                  className="w-full object-cover"
                  style={{ maxHeight: "clamp(220px, 50vw, 500px)" }}
                />
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-cyan-400/50" />
              </div>
            )}

            {/* ── Body content ── */}
            {blog.body && blog.body.length > 0 && (
              <Reveal>
                <div className="bd-prose">
                  <PortableTextContent blocks={blog.body} />
                </div>
              </Reveal>
            )}

            {/* ── Gallery ── */}
            {blog.galleryImages && blog.galleryImages.length > 0 && (
              <Reveal>
                <SectionHeading label="Gallery" />
                <Gallery images={blog.galleryImages} />
              </Reveal>
            )}

            {/* ── Tags ── */}
            {blog.tags && blog.tags.length > 0 && (
              <Reveal>
                <div className="pt-4 border-t border-zinc-800/60">
                  <span className=" text-[9px] font-bold tracking-[0.18em] uppercase text-zinc-600 block mb-3">
                    Tags
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {blog.tags.map((tag, i) => (
                      <Pill key={i} label={tag} variant="tag" />
                    ))}
                  </div>
                </div>
              </Reveal>
            )}

            {/* ── Back CTA ── */}
            <Reveal>
              <div className="pt-4 sm:pt-6 border-t border-zinc-800/60 flex items-center justify-between flex-wrap gap-3 sm:gap-4">
                <Link
                  to="/blog"
                  className="bd-back  text-zinc-500 hover:text-cyan-400 text-[10px] font-bold uppercase tracking-[0.15em]"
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
                  Back to Blog
                </Link>
                <span className="  text-zinc-700 text-[11px]">{readTime}</span>
              </div>
            </Reveal>
          </article>

          {/* ════ RIGHT — sidebar (below article on mobile, sticky aside on lg+) ════ */}
          <aside className="bd-sidebar flex flex-col gap-4 sm:gap-5 h-fit w-full">
            {/* ── Article info card ── */}
            <Reveal>
              <div className="bg-zinc-900/50 border border-zinc-800/70 rounded-2xl overflow-hidden">
                <div className="px-5 py-4 border-b border-zinc-800/60">
                  <span className=" text-[10px] font-bold tracking-[0.16em] uppercase text-zinc-600">
                    Article Info
                  </span>
                </div>
                <div className="divide-y divide-zinc-800/50">
                  {[
                    { label: "Published", value: date },
                    { label: "Read Time", value: readTime },
                    {
                      label: "Words",
                      value: wordCount > 0 ? wordCount.toLocaleString() : null,
                    },
                    { label: "Subject", value: blog.Subject },
                    {
                      label: "Status",
                      value: blog.isPopular ? "Popular" : "Published",
                    },
                  ]
                    .filter((r) => r.value)
                    .map((row, i) => (
                      <div
                        key={i}
                        className="flex items-start justify-between px-5 py-3 gap-3"
                      >
                        <span className=" text-[10px] font-bold tracking-[0.1em] uppercase text-zinc-600 shrink-0 pt-0.5">
                          {row.label}
                        </span>
                        <span
                          className={`  text-[12.5px] text-right leading-relaxed ${row.label === "Status" && blog.isPopular ? "text-amber-400" : row.label === "Subject" ? "text-cyan-400" : "text-zinc-300"}`}
                        >
                          {row.value}
                        </span>
                      </div>
                    ))}
                </div>
              </div>
            </Reveal>

            {/* ── Categories ── */}
            {blog.category && blog.category.length > 0 && (
              <Reveal>
                <div className="bg-zinc-900/50 border border-zinc-800/70 rounded-2xl overflow-hidden">
                  <div className="px-5 py-4 border-b border-zinc-800/60">
                    <span className=" text-[10px] font-bold tracking-[0.16em] uppercase text-zinc-600">
                      Categories
                    </span>
                  </div>
                  <div className="px-5 py-4 flex flex-wrap gap-2">
                    {blog.category.map((cat, i) => (
                      <Pill key={i} label={cat} variant="category" />
                    ))}
                  </div>
                </div>
              </Reveal>
            )}

            {/* ── Tags in sidebar ── */}
            {blog.tags && blog.tags.length > 0 && (
              <Reveal>
                <div className="bg-zinc-900/50 border border-zinc-800/70 rounded-2xl overflow-hidden">
                  <div className="px-5 py-4 border-b border-zinc-800/60">
                    <span className=" text-[10px] font-bold tracking-[0.16em] uppercase text-zinc-600">
                      Tags
                    </span>
                  </div>
                  <div className="px-5 py-4 flex flex-wrap gap-2">
                    {blog.tags.map((tag, i) => (
                      <Pill key={i} label={tag} variant="tag" />
                    ))}
                  </div>
                </div>
              </Reveal>
            )}

            {/* ── Stats ── */}
            <Reveal>
              <div className="grid grid-cols-2 gap-px bg-zinc-800/60 rounded-xl overflow-hidden">
                {[
                  {
                    label: "Read Time",
                    value: readTime.replace(" read", ""),
                    color: "text-cyan-400",
                  },
                  {
                    label: "Words",
                    value:
                      wordCount > 0
                        ? `${Math.round(wordCount / 100) / 10}k`
                        : "—",
                    color: "text-zinc-300",
                  },
                  {
                    label: "Tags",
                    value: String(blog.tags?.length ?? 0).padStart(2, "0"),
                    color: "text-zinc-300",
                  },
                  {
                    label: "Images",
                    value: String(
                      (blog.galleryImages?.length ?? 0) +
                        (blog.mainImage ? 1 : 0),
                    ).padStart(2, "0"),
                    color: "text-zinc-300",
                  },
                ].map((stat, i) => (
                  <div
                    key={i}
                    className="bg-zinc-900/80 flex flex-col items-center justify-center py-4 gap-0.5 cursor-default group"
                  >
                    <span
                      className={` font-extrabold text-lg tracking-tight transition-colors group-hover:text-cyan-400 ${stat.color}`}
                    >
                      {stat.value}
                    </span>
                    <span className="  text-zinc-600 text-[9px] tracking-widest uppercase text-center">
                      {stat.label}
                    </span>
                  </div>
                ))}
              </div>
            </Reveal>

            {/* ── Share ── */}
            <Reveal>
              <ShareCard url={url} title={blog.title} />
            </Reveal>

            {/* ── Back link ── */}
            <Reveal>
              <Link
                to="/blog"
                className="bd-back w-full justify-center  text-zinc-600 hover:text-zinc-400 text-[10px] font-bold uppercase tracking-[0.15em] py-3 border border-zinc-800 rounded-xl hover:border-zinc-700 transition-all duration-200 flex items-center gap-2"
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
                All Articles
              </Link>
            </Reveal>
          </aside>
        </div>
      </div>
    </div>
  );
}
