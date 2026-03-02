"use client";

import { useState, useEffect, useRef } from "react";
import {
  Mail,
  MapPin,
  Linkedin,
  Twitter,
  Phone,
  ArrowUpRight,
  Send,
  Sparkles,
  Award,
  Briefcase,
  ChevronUp,
  Facebook,
} from "lucide-react";
import { BRAND_NAME, STATS } from "../data/general";

// ─── Types ────────────────────────────────────────────────────────────────────
interface SocialLink {
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  hoverColor: string;
  glowColor: string;
}

// ─── Constants ────────────────────────────────────────────────────────────────
const CONTACT = {
  email: "vijay@vijaywade.com",
  phone: "+1 (555) 000-0000",
  twitter: "https://twitter.com/vijaywade",
  linkedin: "https://linkedin.com/in/vijaywade",
  location: "Global · Remote-First",
  status: "Open to consulting engagements & strategic advisory roles",
};

const SOCIAL_LINKS: SocialLink[] = [
  {
    label: "LinkedIn",
    href: BRAND_NAME.contact.LinkedIn,
    icon: Linkedin,
    hoverColor: "#2563eb",
    glowColor: "rgba(37,99,235,0.45)",
  },
  {
    label: "Twitter",
    href: BRAND_NAME.contact.twitter,
    icon: Twitter,
    hoverColor: "#0ea5e9",
    glowColor: "rgba(14,165,233,0.4)",
  },
  {
    label: "Facebook",
    href: BRAND_NAME.contact.facebook,
    icon: Facebook,
    hoverColor: "#7c3aed",
    glowColor: "rgba(124,58,237,0.4)",
  },
  ,
];

// ─── Animated Counter ─────────────────────────────────────────────────────────
function useCountUp(target: string, duration = 1600, active = false): string {
  const [display, setDisplay] = useState("0");
  useEffect(() => {
    if (!active) return;
    const num = parseFloat(target.replace(/[^0-9.]/g, ""));
    const suffix = target.replace(/[0-9.]/g, "");
    if (isNaN(num)) {
      setDisplay(target);
      return;
    }
    const startTime = Date.now();
    const tick = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.floor(eased * num) + suffix);
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [active, target, duration]);
  return display;
}

// ─── Reveal ───────────────────────────────────────────────────────────────────
function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.12 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0px)" : "translateY(28px)",
        transition: `opacity 0.7s ease ${delay}s, transform 0.7s ease ${delay}s`,
      }}
    >
      {children}
    </div>
  );
}

// ─── Stat Card ────────────────────────────────────────────────────────────────
function StatCard({
  value,
  label,
  icon: Icon,
  delay,
  active,
}: Stat & { delay: number; active: boolean }) {
  const count = useCountUp(value, 1500, active);
  return (
    <Reveal delay={delay}>
      <div
        className="relative group text-center px-4 py-6 rounded-2xl overflow-hidden cursor-default"
        style={{
          background: "rgba(15,15,22,0.8)",
          border: "1px solid rgba(55,65,81,0.6)",
          transition: "border-color 0.3s",
        }}
        onMouseEnter={(e) =>
          ((e.currentTarget as HTMLDivElement).style.borderColor =
            "rgba(6,182,212,0.6)")
        }
        onMouseLeave={(e) =>
          ((e.currentTarget as HTMLDivElement).style.borderColor =
            "rgba(55,65,81,0.6)")
        }
      >
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 rounded-2xl transition-opacity duration-500"
          style={{
            background:
              "linear-gradient(135deg, rgba(6,182,212,0.1), rgba(37,99,235,0.07))",
          }}
        />
        <Icon className="w-5 h-5 text-cyan-400 mx-auto mb-3 relative z-10" />
        <div
          className="text-3xl sm:text-4xl font-bold relative z-10"
          style={{
            fontFamily: "Georgia, serif",
            background: "linear-gradient(90deg,#60a5fa,#22d3ee)",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            WebkitTextFillColor: "transparent",
            color: "transparent",
            display: "inline-block",
          }}
        >
          {count}
        </div>
        <div className="text-xs text-zinc-500 mt-1 relative z-10 tracking-widest uppercase">
          {label}
        </div>
      </div>
    </Reveal>
  );
}

// ─── Reusable Contact Card ────────────────────────────────────────────────────
interface ContactCardProps {
  href: string;
  external?: boolean;
  icon: React.ComponentType<{ className?: string }>;
  iconBg: string;
  iconTextClass: string;
  blobClass: string;
  borderHover: string;
  title: string;
  subtitle: string;
  cta: string;
  delay: number;
}

function ContactCard({
  href,
  external = false,
  icon: Icon,
  iconBg,
  iconTextClass,
  blobClass,
  borderHover,
  title,
  subtitle,
  cta,
  delay,
}: ContactCardProps) {
  return (
    <Reveal delay={delay}>
      <a
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        className="block h-full group relative rounded-2xl p-6 sm:p-8 overflow-hidden shadow-2xl"
        style={{
          background: "rgba(15,15,22,0.85)",
          border: "1px solid rgba(55,65,81,0.6)",
          backdropFilter: "blur(12px)",
          transition: "border-color 0.3s, background 0.3s",
        }}
        onMouseEnter={(e) => {
          (e.currentTarget as HTMLAnchorElement).style.borderColor =
            borderHover;
          (e.currentTarget as HTMLAnchorElement).style.background =
            "rgba(20,20,35,0.95)";
        }}
        onMouseLeave={(e) => {
          (e.currentTarget as HTMLAnchorElement).style.borderColor =
            "rgba(55,65,81,0.6)";
          (e.currentTarget as HTMLAnchorElement).style.background =
            "rgba(15,15,22,0.85)";
        }}
      >
        {/* blob */}
        <div
          className={`absolute top-0 right-0 w-28 h-28 ${blobClass} rounded-full blur-2xl opacity-40 group-hover:opacity-80 group-hover:scale-150 transition-all duration-500`}
        />
        <div className="relative z-10">
          <div
            className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-300"
            style={{ background: iconBg }}
          >
            <Icon className={`w-6 h-6 sm:w-7 sm:h-7 ${iconTextClass}`} />
          </div>
          <h3 className="text-white font-bold text-base sm:text-lg mb-1">
            {title}
          </h3>
          <p className="text-zinc-400 text-xs sm:text-sm mb-3">{subtitle}</p>
          <span
            className={`${iconTextClass} text-xs sm:text-sm font-semibold group-hover:underline break-all`}
          >
            {cta}
          </span>
          <ArrowUpRight
            className={`absolute top-5 right-5 w-4 h-4 ${iconTextClass} opacity-0 group-hover:opacity-100 transition-opacity`}
          />
        </div>
      </a>
    </Reveal>
  );
}

// ─── Scroll-to-top ────────────────────────────────────────────────────────────
function ScrollToTopButton() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const fn = () => setVisible(window.scrollY > 500);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);
  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Scroll to top"
      className="fixed bottom-6 right-6 z-50 w-11 h-11 rounded-full flex items-center justify-center shadow-xl"
      style={{
        background: "linear-gradient(135deg,#2563eb,#06b6d4)",
        opacity: visible ? 1 : 0,
        pointerEvents: visible ? "auto" : "none",
        transform: visible
          ? "scale(1) translateY(0)"
          : "scale(0.8) translateY(12px)",
        transition: "opacity 0.3s, transform 0.3s",
      }}
    >
      <ChevronUp className="w-5 h-5 text-white" />
    </button>
  );
}

// ─── Main Footer ──────────────────────────────────────────────────────────────
export function Footer() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [hoveredSocial, setHoveredSocial] = useState<number | null>(null);

  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);
  const MAX_CHARS = 250;

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setInView(true);
      },
      { threshold: 0.08 },
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !message) return;
    setLoading(true);
    try {
      // 🔌 Replace with your emailjs.send() call:
      // await emailjs.send(SERVICE, TEMPLATE, { user_email: email, user_message: message }, KEY);
      await new Promise((r) => setTimeout(r, 1400));
      setSent(true);
      setEmail("");
      setMessage("");
      setTimeout(() => setSent(false), 4000);
    } catch {
      alert("Failed to send ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <ScrollToTopButton />

      <footer
        id="contact"
        ref={sectionRef}
        className="relative overflow-hidden"
        style={{
          background:
            "linear-gradient(160deg,#080b12 0%,#0d1117 50%,#080b12 100%)",
        }}
      >
        {/* ── Ambient blobs — cyan / blue / violet ── */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div
            className="absolute -top-20 right-0 w-[400px] sm:w-[600px] lg:w-[800px] h-[400px] sm:h-[600px] lg:h-[800px] rounded-full blur-3xl opacity-50"
            style={{
              background:
                "radial-gradient(circle, rgba(37,99,235,0.2) 0%, transparent 70%)",
              animation: "pulse 7s ease-in-out infinite",
            }}
          />
          <div
            className="absolute bottom-0 -left-20 w-[300px] sm:w-[500px] lg:w-[650px] h-[300px] sm:h-[500px] lg:h-[650px] rounded-full blur-3xl opacity-40"
            style={{
              background:
                "radial-gradient(circle, rgba(124,58,237,0.18) 0%, transparent 70%)",
              animation: "pulse 9s ease-in-out infinite 3s",
            }}
          />
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] sm:w-[500px] h-[200px] sm:h-[400px] rounded-full blur-3xl opacity-20"
            style={{
              background:
                "radial-gradient(circle, rgba(6,182,212,0.15) 0%, transparent 70%)",
            }}
          />
        </div>

        {/* ── Grid texture ── */}
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.035]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)",
            backgroundSize: "52px 52px",
          }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-16 sm:py-20 lg:py-28">
          {/* ── Hero Heading ── */}
          <div
            className="text-center mb-14 sm:mb-20"
            style={{
              opacity: inView ? 1 : 0,
              transform: inView ? "translateY(0)" : "translateY(44px)",
              transition: "opacity 1s ease 0.1s, transform 1s ease 0.1s",
            }}
          >
            {/* badge */}
            <div
              className="inline-flex items-center gap-2 mb-5 px-4 py-2 rounded-full backdrop-blur-sm"
              style={{
                background: "rgba(37,99,235,0.18)",
                border: "1px solid rgba(37,99,235,0.4)",
              }}
            >
              <Sparkles className="w-4 h-4 text-blue-300" />
              <span className="text-blue-300 font-mono text-xs uppercase tracking-widest font-semibold">
                Let's Connect
              </span>
            </div>

            {/* heading — FIXED gradient text */}
            <h2
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white mb-5 leading-[1.15]"
              style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
            >
              Ready to drive
              <br />
              <span
                style={{
                  display: "inline-block",
                  background:
                    "linear-gradient(90deg,#60a5fa 0%,#22d3ee 45%,#818cf8 100%)",
                  WebkitBackgroundClip: "text",
                  backgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  color: "transparent",
                  fontStyle: "italic",
                }}
              >
                real transformation?
              </span>
            </h2>

            <p className="text-base sm:text-lg lg:text-xl text-zinc-400 font-light max-w-2xl mx-auto leading-relaxed">
              26 years of global excellence in Product Ownership, Agile &amp; AI
              — let's put that experience to work for your organisation.
            </p>
          </div>

          {/* ── Stats Row ── */}
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-14 sm:mb-20">
            {STATS.map((stat, i) => (
              <StatCard
                key={stat.label}
                {...stat}
                delay={i * 0.12}
                active={inView}
              />
            ))}
          </div>

          {/* ── Contact Grid ── */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 mb-14 sm:mb-20">
            {/* ─── Left: 4 contact cards in 2×2 + location full-width ─── */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {/* 1 — Email · blue (your original colour) */}
              <ContactCard
                href={`mailto:${BRAND_NAME.contact.gmail}`}
                icon={Mail}
                iconBg="rgba(37,99,235,0.3)"
                iconTextClass="text-blue-300"
                blobClass="bg-blue-600/30"
                borderHover="rgba(37,99,235,0.7)"
                title="Email Me"
                subtitle="Drop me a line anytime"
                cta={BRAND_NAME.contact.gmail}
                delay={0.2}
              />

              {/* 2 — LinkedIn · cyan (your original colour) */}
              <ContactCard
                href={BRAND_NAME.contact.LinkedIn}
                external
                icon={Linkedin}
                iconBg="rgba(6,182,212,0.25)"
                iconTextClass="text-cyan-300"
                blobClass="bg-cyan-500/30"
                borderHover="rgba(6,182,212,0.7)"
                title="LinkedIn"
                subtitle="Connect professionally"
                cta="View Profile →"
                delay={0.28}
              />

              {/* 3 — Phone · emerald (fresh, in the cyan family) */}
              <ContactCard
                href={`tel:${BRAND_NAME.contact.number}`}
                icon={Phone}
                iconBg="rgba(16,185,129,0.28)"
                iconTextClass="text-emerald-300"
                blobClass="bg-emerald-500/25"
                borderHover="rgba(16,185,129,0.7)"
                title="Call Me"
                subtitle="Available for a quick chat"
                cta="Call Now →"
                delay={0.36}
              />

              {/* 4 — Twitter · sky-blue (sits perfectly in the cyan palette) */}
              <ContactCard
                href={BRAND_NAME.contact.twitter}
                external
                icon={Twitter}
                iconBg="rgba(14,165,233,0.28)"
                iconTextClass="text-sky-300"
                blobClass="bg-sky-500/25"
                borderHover="rgba(14,165,233,0.7)"
                title="Twitter / X"
                subtitle="Follow for insights & updates"
                cta="Follow →"
                delay={0.44}
              />

              {/* Location — spans both columns */}
              <Reveal delay={0.52} className="sm:col-span-2">
                <div
                  className="relative rounded-2xl p-6 sm:p-7 overflow-hidden shadow-2xl"
                  style={{
                    background: "rgba(15,15,22,0.85)",
                    border: "1px solid rgba(55,65,81,0.6)",
                    backdropFilter: "blur(12px)",
                  }}
                >
                  <div className="absolute bottom-0 left-0 w-32 h-32 bg-violet-600/25 rounded-full blur-2xl" />
                  <div className="relative z-10 flex items-center gap-4">
                    <div
                      className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg"
                      style={{ background: "rgba(124,58,237,0.28)" }}
                    >
                      <MapPin className="w-6 h-6 sm:w-7 sm:h-7 text-violet-300" />
                    </div>
                    <div>
                      <h3 className="text-white font-bold text-base sm:text-lg mb-0.5">
                        Based In
                      </h3>
                      <p className="text-zinc-300 text-sm font-medium">
                        {CONTACT.location}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>

            {/* ─── Right: status + form ─── */}
            <div className="lg:col-span-5 flex flex-col gap-5">
              {/* Status */}
              <Reveal delay={0.3}>
                <div
                  className="relative rounded-2xl p-5 sm:p-6 overflow-hidden shadow-2xl"
                  style={{
                    background:
                      "linear-gradient(135deg, rgba(37,99,235,0.2) 0%, rgba(124,58,237,0.15) 100%)",
                    border: "1px solid rgba(37,99,235,0.4)",
                  }}
                >
                  <div
                    className="absolute -top-8 -right-8 w-28 h-28 rounded-full blur-2xl"
                    style={{ background: "rgba(37,99,235,0.5)" }}
                  />
                  <div className="relative z-10 flex items-start gap-3">
                    <span
                      className="mt-1.5 w-2.5 h-2.5 rounded-full flex-shrink-0"
                      style={{
                        background: "#4ade80",
                        boxShadow: "0 0 10px rgba(74,222,128,0.9)",
                        animation: "pulse 2s ease-in-out infinite",
                      }}
                    />
                    <div>
                      <h3 className="text-white font-bold text-sm mb-1 tracking-wide">
                        Current Status
                      </h3>
                      <p className="text-zinc-200 text-sm leading-relaxed">
                        {CONTACT.status}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>

              {/* Contact Form */}
              <Reveal delay={0.45} className="flex-1">
                <div
                  className="relative rounded-2xl p-5 sm:p-7 overflow-hidden shadow-2xl h-full"
                  style={{
                    background: "rgba(15,15,22,0.85)",
                    border: "1px solid rgba(55,65,81,0.6)",
                    backdropFilter: "blur(12px)",
                  }}
                >
                  <div className="relative z-10">
                    <h3 className="text-white font-bold text-base sm:text-lg mb-1">
                      Send a Message
                    </h3>
                    <p className="text-zinc-500 text-xs sm:text-sm mb-4">
                      Have a project in mind? Let's talk.
                    </p>

                    <form onSubmit={handleSubmit} className="space-y-3">
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="your@email.com"
                        required
                        className="w-full rounded-lg px-4 py-2.5 text-white text-sm placeholder-zinc-600 outline-none"
                        style={{
                          background: "rgba(20,20,30,0.9)",
                          border: "1px solid rgba(55,65,81,0.7)",
                          transition: "border-color 0.2s",
                        }}
                        onFocus={(e) =>
                          (e.currentTarget.style.borderColor =
                            "rgba(6,182,212,0.8)")
                        }
                        onBlur={(e) =>
                          (e.currentTarget.style.borderColor =
                            "rgba(55,65,81,0.7)")
                        }
                      />

                      <textarea
                        value={message}
                        onChange={(e) => {
                          if (e.target.value.length <= MAX_CHARS)
                            setMessage(e.target.value);
                        }}
                        placeholder="Write your message..."
                        rows={8}
                        required
                        className="w-full rounded-lg px-4 py-2.5 text-white text-sm placeholder-zinc-600 outline-none resize-none"
                        style={{
                          background: "rgba(20,20,30,0.9)",
                          border: "1px solid rgba(55,65,81,0.7)",
                          transition: "border-color 0.2s",
                        }}
                        onFocus={(e) =>
                          (e.currentTarget.style.borderColor =
                            "rgba(6,182,212,0.8)")
                        }
                        onBlur={(e) =>
                          (e.currentTarget.style.borderColor =
                            "rgba(55,65,81,0.7)")
                        }
                      />

                      <div className="flex justify-between text-xs text-zinc-600">
                        <span>
                          {message.length}/{MAX_CHARS}
                        </span>
                        <span>{MAX_CHARS - message.length} remaining</span>
                      </div>

                      <button
                        type="submit"
                        disabled={loading}
                        className="w-full py-2.5 rounded-lg text-white text-sm font-semibold flex items-center justify-center gap-2 disabled:opacity-60 transition-all duration-200"
                        style={{
                          background: sent
                            ? "linear-gradient(135deg,#16a34a,#15803d)"
                            : "linear-gradient(135deg,#2563eb,#06b6d4)",
                          boxShadow: sent
                            ? "0 0 20px rgba(22,163,74,0.3)"
                            : "0 0 20px rgba(6,182,212,0.25)",
                        }}
                        onMouseEnter={(e) => {
                          if (!loading && !sent)
                            (
                              e.currentTarget as HTMLButtonElement
                            ).style.background =
                              "linear-gradient(135deg,#1d4ed8,#0891b2)";
                        }}
                        onMouseLeave={(e) => {
                          if (!loading && !sent)
                            (
                              e.currentTarget as HTMLButtonElement
                            ).style.background =
                              "linear-gradient(135deg,#2563eb,#06b6d4)";
                        }}
                      >
                        {loading ? (
                          <>
                            <span className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
                            Sending…
                          </>
                        ) : sent ? (
                          "✓ Message Sent!"
                        ) : (
                          <>
                            Send Message
                            <Send className="w-4 h-4" />
                          </>
                        )}
                      </button>
                    </form>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>

          {/* ── Social Links ── */}
          <Reveal delay={0.2}>
            <div className="mb-12 sm:mb-16 text-center">
              <p className="text-zinc-600 text-xs uppercase tracking-[0.2em] font-mono mb-7">
                Find Me Online
              </p>
              <div className="flex justify-center items-center gap-3 sm:gap-5 flex-wrap pb-4">
                {SOCIAL_LINKS.map((link, i) => {
                  const Icon = link.icon;
                  const isHovered = hoveredSocial === i;
                  return (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={link.label}
                      className="relative group"
                      onMouseEnter={() => setHoveredSocial(i)}
                      onMouseLeave={() => setHoveredSocial(null)}
                    >
                      <div
                        className="absolute inset-0 rounded-full blur-xl transition-opacity duration-300"
                        style={{
                          background: link.glowColor,
                          opacity: isHovered ? 1 : 0,
                        }}
                      />
                      <div
                        className="relative w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center"
                        style={{
                          background: isHovered
                            ? link.hoverColor
                            : "rgba(18,18,26,0.95)",
                          border: `1px solid ${isHovered ? link.hoverColor : "rgba(55,65,81,0.7)"}`,
                          transform: isHovered
                            ? "translateY(-5px) scale(1.12)"
                            : "translateY(0) scale(1)",
                          boxShadow: isHovered
                            ? `0 10px 28px ${link.glowColor}`
                            : "none",
                          transition: "all 0.3s ease",
                        }}
                      >
                        <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-zinc-300 group-hover:text-white transition-colors" />
                      </div>
                      <span
                        className="absolute -bottom-7 left-1/2 -translate-x-1/2 text-xs text-zinc-300 whitespace-nowrap font-medium"
                        style={{
                          opacity: isHovered ? 1 : 0,
                          transition: "opacity 0.2s",
                        }}
                      >
                        {link.label}
                      </span>
                    </a>
                  );
                })}
              </div>
            </div>
          </Reveal>

          {/* ── Bottom bar ── */}
          <div
            className="border-t pt-7 sm:pt-8"
            style={{ borderColor: "rgba(55,65,81,0.4)" }}
          >
            <Reveal delay={0.1}>
              <div className="flex flex-col sm:flex-row justify-between items-center gap-2 sm:gap-4">
                <p className="text-zinc-400 text-sm font-medium text-center sm:text-left">
                  © {new Date().getFullYear()}{" "}
                  <span className="text-white font-semibold">Vijay Wade</span>.
                  All rights reserved.
                </p>
                <p className="text-zinc-600 text-xs sm:text-sm text-center sm:text-right leading-relaxed">
                  Product Owner · Agile &amp; AI Consultant · 20 Years of Global
                  Excellence
                </p>
              </div>
            </Reveal>

            {/* cyan → blue → violet accent line */}
            <div
              className="mt-6 h-px w-full rounded-full"
              style={{
                background:
                  "linear-gradient(90deg, transparent 0%, #2563eb 20%, #06b6d4 50%, #7c3aed 80%, transparent 100%)",
              }}
            />
          </div>
        </div>
      </footer>
    </>
  );
}

export default Footer;
