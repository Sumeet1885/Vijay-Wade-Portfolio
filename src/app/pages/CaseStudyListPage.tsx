import { useState, useEffect, useRef } from "react";
import { Link, useSearchParams } from "react-router";
import { SEO } from "../../components/SEO";
import { useCaseStudies } from "../../hooks/useCaseStudies";
import { urlFor } from "../../lib/sanityClient";

/* ─── Global styles ──────────────────────────────────────────────────────── */
const GlobalStyles = () => (
  <style>{`
    @keyframes cs-pulse { 0%,100%{opacity:1} 50%{opacity:0.4} }

    .cs-card {
      transition: border-color 0.28s ease, box-shadow 0.28s ease, transform 0.28s ease;
      border: 1px solid rgba(255,255,255,0.07);
    }
    .cs-card:hover {
      border-color: rgba(6,182,212,0.35) !important;
      box-shadow: 0 0 0 1px rgba(6,182,212,0.06),
                  0 20px 50px -10px rgba(0,0,0,0.7) !important;
      transform: translateY(-2px);
    }

    .cs-img { transition: transform 0.6s cubic-bezier(0.16,1,0.3,1); }
    .cs-card:hover .cs-img { transform: scale(1.04); }

    .cs-title { color: rgba(255,255,255,0.88); transition: color 0.25s ease; }
    .cs-card:hover .cs-title { color: #fff; }

    .cs-arrow { transition: transform 0.25s ease; }
    .cs-card:hover .cs-arrow { transform: translateX(4px); }

    /* Full-width single column on all screens */
    .cs-grid {
      display: flex;
      flex-direction: column;
      gap: 20px;
    }

    /* Card inner: img TOP / content BOTTOM on mobile,
       img LEFT  / content RIGHT on >=560px             */
    .cs-card-inner {
      display: flex;
      flex-direction: column;
    }
    @media (min-width: 560px) {
      .cs-card-inner { flex-direction: row; }
      .cs-img-wrap {
        width: 45% !important;
        flex-shrink: 0;
        aspect-ratio: unset !important;
        min-height: 300px;
      }
      .cs-content { flex: 1; min-width: 0; }
    }

    /* challenges + solution side by side on >=640px */
    .cs-meta-grid {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
    @media (min-width: 640px) {
      .cs-meta-grid { flex-direction: row; gap: 12px; }
      .cs-meta-grid > * { flex: 1; min-width: 0; }
    }
  `}</style>
);

/* ─── Hook ───────────────────────────────────────────────────────────────── */
function useInView(ref: React.RefObject<Element>) {
  const [v, setV] = useState(false);
  useEffect(() => {
    const o = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setV(true);
      },
      { threshold: 0.03 },
    );
    if (ref.current) o.observe(ref.current);
    return () => o.disconnect();
  }, [ref]);
  return v;
}

/* ─── Types ──────────────────────────────────────────────────────────────── */
interface CaseStudy {
  _id: string;
  title: string;
  slug: string;
  heroImage?: unknown;
  publishedAt?: string;
  projectType?: string;
  clientName?: string;
  shortSummary?: string;
  challenges?: string[];
  solution?: string[];
}

/* ─── Card ───────────────────────────────────────────────────────────────── */
function CaseStudyCard({ item, index }: { item: CaseStudy; index: number }) {
  const ref = useRef<HTMLDivElement>(null!);
  const inView = useInView(ref);

  const date = item.publishedAt
    ? new Date(item.publishedAt).toLocaleDateString("en-US", {
        month: "short",
        year: "numeric",
      })
    : null;

  return (
    <div
      ref={ref}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(20px)",
        transition: `opacity 0.5s ease ${index * 0.06}s,
                     transform 0.5s cubic-bezier(0.16,1,0.3,1) ${index * 0.06}s`,
      }}
    >
      <div
        className="cs-card"
        style={{
          background: "#0b1118",
          borderRadius: "16px",
          overflow: "hidden",
          boxShadow: "0 2px 20px -4px rgba(0,0,0,0.5)",
        }}
      >
        {/* ── HORIZONTAL LAYOUT: img left, content right ──────────── */}
        <div className="cs-card-inner">
          {/* ── IMAGE ────────────────────────────────────────────────── */}
          <div
            className="cs-img-wrap"
            style={{
              position: "relative",
              width: "100%",
              aspectRatio: "16 / 7",
              overflow: "hidden",
              flexShrink: 0,
            }}
          >
            {item.heroImage ? (
              <img
                className="cs-img"
                src={urlFor(item.heroImage)?.width(1200).height(525).url()}
                alt={item.title}
                width={1200}
                height={525}
                loading="lazy"
                style={{
                  display: "block",
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                }}
              />
            ) : (
              <div
                style={{
                  width: "100%",
                  height: "100%",
                  background: "linear-gradient(135deg,#0b1118,#0f1e2c)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <svg
                  width="40"
                  height="40"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="rgba(6,182,212,0.13)"
                  strokeWidth="0.7"
                  strokeLinecap="round"
                >
                  <rect x="2" y="2" width="20" height="20" rx="3" />
                  <circle cx="12" cy="12" r="3.5" />
                  <path d="M2 8h20M2 16h20M8 2v20M16 2v20" />
                </svg>
              </div>
            )}

            {/* Bottom fade into card bg */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                pointerEvents: "none",
                background:
                  "linear-gradient(to bottom, transparent 55%, #0b1118 100%)",
              }}
            />

            {/* Project type — top left */}
            {item.projectType && (
              <span
                style={{
                  position: "absolute",
                  top: "14px",
                  left: "14px",
                  fontSize: "10px",
                  fontWeight: 800,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  padding: "5px 12px",
                  borderRadius: "999px",
                  background: "rgba(6,182,212,0.18)",
                  border: "1px solid rgba(6,182,212,0.42)",
                  color: "#a5f3fc",
                  backdropFilter: "blur(6px)",
                  boxShadow: "0 2px 12px rgba(6,182,212,0.18)",
                }}
              >
                {item.projectType}
              </span>
            )}

            {/* Date — top right */}
            {date && (
              <span
                style={{
                  position: "absolute",
                  top: "16px",
                  right: "16px",
                  fontSize: "10px",
                  fontWeight: 500,
                  color: "rgba(255,255,255,0.35)",
                  letterSpacing: "0.04em",
                }}
              >
                {date}
              </span>
            )}
          </div>

          {/* ── CONTENT ──────────────────────────────────────────────── */}
          <div
            className="cs-content"
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "16px",
              padding: "clamp(20px, 2.5vw, 32px)",
              overflowY: "auto",
            }}
          >
            {/* Client row */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                flexWrap: "wrap",
                gap: "8px",
              }}
            >
              {item.clientName && (
                <span
                  style={{
                    fontSize: "11px",
                    fontWeight: 700,
                    letterSpacing: "0.18em",
                    textTransform: "uppercase",
                    color: "rgba(6,182,212,0.72)",
                  }}
                >
                  {item.clientName}
                </span>
              )}
              {item.projectType && (
                <span
                  style={{
                    fontSize: "9px",
                    fontWeight: 700,
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    padding: "3px 10px",
                    borderRadius: "999px",
                    background: "rgba(6,182,212,0.08)",
                    border: "1px solid rgba(6,182,212,0.22)",
                    color: "#67e8f9",
                  }}
                >
                  {item.projectType}
                </span>
              )}
            </div>

            {/* Title */}
            <h2
              className="cs-title"
              style={{
                margin: 0,
                fontSize: "clamp(19px, 1.8vw, 26px)",
                fontWeight: 700,
                lineHeight: 1.25,
                letterSpacing: "-0.018em",
              }}
            >
              {item.title}
            </h2>

            {/* Summary */}
            {item.shortSummary && (
              <p
                style={{
                  margin: 0,
                  fontSize: "clamp(13px, 1.1vw, 15px)",
                  lineHeight: 1.72,
                  color: "rgba(255,255,255,0.52)",
                  display: "-webkit-box",
                  WebkitLineClamp: 3,
                  WebkitBoxOrient: "vertical",
                  overflow: "hidden",
                }}
              >
                {item.shortSummary}
              </p>
            )}

            {/* Divider */}
            <div
              style={{ height: "1px", background: "rgba(255,255,255,0.06)" }}
            />

            {/* Challenges + Solution side-by-side on desktop, stacked on mobile */}
            {(item.challenges?.length || item.solution?.length) && (
              <div className="cs-meta-grid">
                {/* CHALLENGES */}
                {item.challenges && item.challenges.length > 0 && (
                  <div
                    style={{
                      borderRadius: "10px",
                      background: "rgba(248,113,113,0.04)",
                      borderLeft: "2.5px solid #f87171",
                      padding: "12px 14px",
                      display: "flex",
                      flexDirection: "column",
                      gap: "10px",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "7px",
                      }}
                    >
                      <svg
                        width="11"
                        height="11"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#f87171"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                      >
                        <circle cx="12" cy="12" r="10" />
                        <line x1="12" y1="8" x2="12" y2="12" />
                        <line x1="12" y1="16" x2="12.01" y2="16" />
                      </svg>
                      <span
                        style={{
                          fontSize: "9px",
                          fontWeight: 800,
                          letterSpacing: "0.16em",
                          textTransform: "uppercase",
                          color: "#f87171",
                        }}
                      >
                        Challenges
                      </span>
                    </div>
                    <ul
                      style={{
                        margin: 0,
                        padding: 0,
                        listStyle: "none",
                        display: "flex",
                        flexDirection: "column",
                        gap: "7px",
                      }}
                    >
                      {item.challenges.slice(0, 3).map((pt, i) => (
                        <li
                          key={i}
                          style={{
                            display: "flex",
                            alignItems: "flex-start",
                            gap: "9px",
                          }}
                        >
                          <span
                            style={{
                              flexShrink: 0,
                              marginTop: "6px",
                              width: "5px",
                              height: "5px",
                              borderRadius: "50%",
                              background: "#f87171",
                              display: "inline-block",
                            }}
                          />
                          <span
                            style={{
                              fontSize: "clamp(12px, 1vw, 14px)",
                              lineHeight: 1.65,
                              color: "rgba(255,255,255,0.75)",
                            }}
                          >
                            {pt}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* SOLUTION */}
                {item.solution && item.solution.length > 0 && (
                  <div
                    style={{
                      borderRadius: "10px",
                      background: "rgba(52,211,153,0.04)",
                      borderLeft: "2.5px solid #34d399",
                      padding: "12px 14px",
                      display: "flex",
                      flexDirection: "column",
                      gap: "10px",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "7px",
                      }}
                    >
                      <svg
                        width="11"
                        height="11"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#34d399"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                      >
                        <circle cx="12" cy="12" r="10" />
                        <polyline points="9 12 11 14 15 10" />
                      </svg>
                      <span
                        style={{
                          fontSize: "9px",
                          fontWeight: 800,
                          letterSpacing: "0.16em",
                          textTransform: "uppercase",
                          color: "#34d399",
                        }}
                      >
                        Solution
                      </span>
                    </div>
                    <ul
                      style={{
                        margin: 0,
                        padding: 0,
                        listStyle: "none",
                        display: "flex",
                        flexDirection: "column",
                        gap: "7px",
                      }}
                    >
                      {item.solution.slice(0, 3).map((pt, i) => (
                        <li
                          key={i}
                          style={{
                            display: "flex",
                            alignItems: "flex-start",
                            gap: "9px",
                          }}
                        >
                          <span
                            style={{
                              flexShrink: 0,
                              marginTop: "6px",
                              width: "5px",
                              height: "5px",
                              borderRadius: "50%",
                              background: "#34d399",
                              display: "inline-block",
                            }}
                          />
                          <span
                            style={{
                              fontSize: "clamp(12px, 1vw, 14px)",
                              lineHeight: 1.65,
                              color: "rgba(255,255,255,0.75)",
                            }}
                          >
                            {pt}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}

            {/* CTA */}
            <div style={{ paddingTop: "2px" }}>
              <Link
                to={`/case-studies/${item.slug}`}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "7px",
                  fontSize: "13px",
                  fontWeight: 600,
                  color: "#22d3ee",
                  textDecoration: "none",
                }}
              >
                View case study
                <svg
                  className="cs-arrow"
                  width="13"
                  height="13"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                >
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
        {/* cs-card-inner */}
      </div>
    </div>
  );
}

/* ─── Skeleton ───────────────────────────────────────────────────────────── */
function SkeletonCard() {
  return (
    <div
      style={{
        background: "#0b1118",
        border: "1px solid rgba(255,255,255,0.05)",
        borderRadius: "16px",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          width: "100%",
          aspectRatio: "16/7",
          background: "#0e1c27",
          animation: "cs-pulse 1.8s ease infinite",
        }}
      />
      <div
        style={{
          padding: "20px 24px",
          display: "flex",
          flexDirection: "column",
          gap: "12px",
        }}
      >
        <div
          style={{
            height: "10px",
            width: "20%",
            borderRadius: "5px",
            background: "#111e2b",
            animation: "cs-pulse 1.8s ease 0s infinite",
          }}
        />
        <div
          style={{
            height: "18px",
            width: "60%",
            borderRadius: "5px",
            background: "#111e2b",
            animation: "cs-pulse 1.8s ease 0.06s infinite",
          }}
        />
        <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
          {[100, 88].map((w, i) => (
            <div
              key={i}
              style={{
                height: "11px",
                width: `${w}%`,
                borderRadius: "4px",
                background: "#0f1924",
                animation: `cs-pulse 1.8s ease ${0.1 + i * 0.06}s infinite`,
              }}
            />
          ))}
        </div>
        <div style={{ height: "1px", background: "rgba(255,255,255,0.05)" }} />
        <div style={{ display: "flex", gap: "16px" }}>
          {[0, 1].map((i) => (
            <div
              key={i}
              style={{
                flex: 1,
                borderRadius: "10px",
                borderLeft: `2px solid ${i === 0 ? "rgba(248,113,113,0.2)" : "rgba(52,211,153,0.2)"}`,
                padding: "12px 14px",
                background:
                  i === 0 ? "rgba(248,113,113,0.03)" : "rgba(52,211,153,0.03)",
                display: "flex",
                flexDirection: "column",
                gap: "7px",
              }}
            >
              <div
                style={{
                  height: "9px",
                  width: "50%",
                  borderRadius: "4px",
                  background: "#111e2b",
                  animation: `cs-pulse 1.8s ease ${0.2 + i * 0.08}s infinite`,
                }}
              />
              {[100, 80, 65].map((w, j) => (
                <div
                  key={j}
                  style={{
                    height: "10px",
                    width: `${w}%`,
                    borderRadius: "4px",
                    background: "#0f1924",
                    animation: `cs-pulse 1.8s ease ${0.25 + j * 0.05}s infinite`,
                  }}
                />
              ))}
            </div>
          ))}
        </div>
        <div
          style={{
            height: "12px",
            width: "30%",
            borderRadius: "5px",
            background: "#111e2b",
            animation: "cs-pulse 1.8s ease 0.4s infinite",
          }}
        />
      </div>
    </div>
  );
}

/* ─── Page Header ─────────────────────────────────────────────────────────── */
function PageHeader() {
  const ref = useRef<HTMLDivElement>(null!);
  const inView = useInView(ref);
  return (
    <div
      ref={ref}
      style={{
        padding:
          "clamp(72px,9vw,108px) clamp(12px,3vw,32px) clamp(24px,3vw,36px)",
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(16px)",
        transition:
          "opacity 0.7s ease, transform 0.7s cubic-bezier(0.16,1,0.3,1)",
      }}
    >
      <div style={{ maxWidth: "1400px", margin: "0 auto" }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            marginBottom: "16px",
          }}
        >
          <div
            style={{
              width: "22px",
              height: "1px",
              background: "#22d3ee",
              flexShrink: 0,
            }}
          />
          <span
            style={{
              fontSize: "9px",
              fontWeight: 700,
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: "rgba(6,182,212,0.6)",
            }}
          >
            Selected Work
          </span>
        </div>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "flex-end",
            justifyContent: "space-between",
            gap: "10px",
          }}
        >
          <h1
            style={{
              margin: 0,
              fontSize: "clamp(34px, 5.5vw, 58px)",
              fontWeight: 900,
              lineHeight: 0.94,
              letterSpacing: "-0.04em",
              color: "#ffffff",
            }}
          >
            Case{" "}
            <span
              style={{
                color: "transparent",
                WebkitTextStroke: "1.5px rgba(6,182,212,0.32)",
              }}
            >
              Studies
            </span>
          </h1>
          <p
            style={{
              margin: 0,
              fontSize: "12px",
              lineHeight: 1.7,
              color: "rgba(255,255,255,0.28)",
              maxWidth: "180px",
            }}
          >
            Deep dives into the projects that shaped our craft.
          </p>
        </div>

        <div
          style={{
            height: "1px",
            marginTop: "20px",
            background:
              "linear-gradient(to right,rgba(6,182,212,0.38),rgba(255,255,255,0.04) 55%,transparent)",
          }}
        />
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
    <div
      style={{
        minHeight: "100vh",
        background: "#080c10",
        position: "relative",
      }}
    >
      <GlobalStyles />
      <SEO
        title="Case Studies"
        description="Portfolio case studies"
        url={`${window.location.origin}/case-studies`}
      />

      {/* Ambient glows */}
      <div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          pointerEvents: "none",
          width: "clamp(240px,36vw,460px)",
          height: "clamp(240px,36vw,460px)",
          background:
            "radial-gradient(circle,rgba(6,182,212,0.055) 0%,transparent 70%)",
          transform: "translate(-36%,-36%)",
        }}
      />
      <div
        style={{
          position: "fixed",
          bottom: 0,
          right: 0,
          pointerEvents: "none",
          width: "clamp(180px,26vw,340px)",
          height: "clamp(180px,26vw,340px)",
          background:
            "radial-gradient(circle,rgba(6,182,212,0.03) 0%,transparent 70%)",
          transform: "translate(30%,30%)",
        }}
      />

      <PageHeader />

      <section
        style={{
          position: "relative",
          zIndex: 1,
          padding: "0 clamp(12px,3vw,32px) clamp(48px,6vw,72px)",
        }}
      >
        {/* Max width container — full width of the section */}
        <div style={{ maxWidth: "1400px", margin: "0 auto" }}>
          {error && (
            <div
              style={{
                marginBottom: "18px",
                borderRadius: "10px",
                padding: "12px 16px",
                fontSize: "12px",
                background: "rgba(248,113,113,0.06)",
                border: "1px solid rgba(248,113,113,0.14)",
                color: "#fca5a5",
              }}
            >
              {error}
            </div>
          )}

          {/* Full-width stacked cards */}
          <div className="cs-grid">
            {loading
              ? Array.from({ length: 3 }).map((_, i) => (
                  <SkeletonCard key={i} />
                ))
              : caseStudies.map((item, i) => (
                  <CaseStudyCard key={item._id} item={item} index={i} />
                ))}
          </div>

          {/* Pagination */}
          {!loading && (
            <div
              style={{
                marginTop: "36px",
                display: "flex",
                alignItems: "stretch",
                justifyContent: "space-between",
                gap: "10px",
              }}
            >
              {/* Previous */}
              <button
                type="button"
                onClick={() =>
                  setParams({ page: String(Math.max(1, page - 1)) })
                }
                disabled={page === 1}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-start",
                  justifyContent: "center",
                  gap: "3px",
                  padding: "11px 18px",
                  borderRadius: "12px",
                  background: "rgba(255,255,255,0.03)",
                  border: `1px solid ${page === 1 ? "rgba(255,255,255,0.05)" : "rgba(255,255,255,0.1)"}`,
                  cursor: page === 1 ? "not-allowed" : "pointer",
                  transition: "all 0.2s ease",
                  minWidth: "110px",
                }}
              >
                <span
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "5px",
                    fontSize: "9px",
                    fontWeight: 600,
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    color:
                      page === 1
                        ? "rgba(255,255,255,0.18)"
                        : "rgba(255,255,255,0.38)",
                  }}
                >
                  <svg
                    width="9"
                    height="9"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  >
                    <path d="M19 12H5M12 5l-7 7 7 7" />
                  </svg>
                  Previous
                </span>
                <span
                  style={{
                    fontSize: "13px",
                    fontWeight: 700,
                    lineHeight: 1,
                    color: page === 1 ? "rgba(255,255,255,0.15)" : "#ffffff",
                  }}
                >
                  {page === 1 ? "First page" : `Page ${page - 1}`}
                </span>
              </button>

              {/* Page indicator — cool styled */}
              <div
                style={{
                  position: "relative",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "2px",
                  padding: "10px 28px",
                  borderRadius: "14px",
                  background:
                    "linear-gradient(135deg, rgba(6,182,212,0.12) 0%, rgba(6,182,212,0.04) 100%)",
                  border: "1px solid rgba(6,182,212,0.28)",
                  boxShadow:
                    "0 0 24px -4px rgba(6,182,212,0.25), inset 0 1px 0 rgba(255,255,255,0.06)",
                  overflow: "hidden",
                }}
              >
                {/* glow orb behind number */}
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    pointerEvents: "none",
                    background:
                      "radial-gradient(ellipse at 50% 60%, rgba(6,182,212,0.18) 0%, transparent 70%)",
                  }}
                />
                <span
                  style={{
                    fontSize: "8px",
                    fontWeight: 800,
                    letterSpacing: "0.22em",
                    textTransform: "uppercase",
                    background: "linear-gradient(90deg, #67e8f9, #22d3ee)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    zIndex: 1,
                  }}
                >
                  Now viewing
                </span>
                <span
                  style={{
                    fontSize: "26px",
                    fontWeight: 900,
                    lineHeight: 1,
                    background:
                      "linear-gradient(180deg, #ffffff 30%, #67e8f9 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    zIndex: 1,
                  }}
                >
                  {page}
                </span>
                <span
                  style={{
                    fontSize: "8px",
                    fontWeight: 600,
                    letterSpacing: "0.12em",
                    color: "rgba(103,232,249,0.45)",
                    zIndex: 1,
                  }}
                >
                  PAGE
                </span>
              </div>

              {/* Next */}
              <button
                type="button"
                onClick={() => setParams({ page: String(page + 1) })}
                disabled={!hasMore}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-end",
                  justifyContent: "center",
                  gap: "3px",
                  padding: "11px 18px",
                  borderRadius: "12px",
                  background: hasMore
                    ? "rgba(6,182,212,0.08)"
                    : "rgba(255,255,255,0.02)",
                  border: `1px solid ${hasMore ? "rgba(6,182,212,0.24)" : "rgba(255,255,255,0.05)"}`,
                  cursor: hasMore ? "pointer" : "not-allowed",
                  transition: "all 0.2s ease",
                  minWidth: "110px",
                }}
              >
                <span
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "5px",
                    fontSize: "9px",
                    fontWeight: 600,
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    color: hasMore
                      ? "rgba(6,182,212,0.55)"
                      : "rgba(255,255,255,0.18)",
                  }}
                >
                  Next
                  <svg
                    width="9"
                    height="9"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  >
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </span>
                <span
                  style={{
                    fontSize: "13px",
                    fontWeight: 700,
                    lineHeight: 1,
                    color: hasMore ? "#ffffff" : "rgba(255,255,255,0.15)",
                  }}
                >
                  {hasMore ? `Page ${page + 1}` : "No more pages"}
                </span>
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
