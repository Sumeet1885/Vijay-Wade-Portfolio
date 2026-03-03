"use client";

import { motion, useInView } from "motion/react";
import { useRef, useState, useEffect } from "react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import Profile from "../../assests/Profile.webp";
import { STATS } from "../data/general";

// ─── AnimatedImage (inlined + adapted from next/image → ImageWithFallback) ───
function AnimatedImage({
  src,
  alt,

}: {
  src: any;
  alt: string;
  location: string;
  experience: string;
}) {
  const imageRef = useRef<HTMLDivElement>(null);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [floatOffset, setFloatOffset] = useState(0);

  useEffect(() => {
    let id: number;
    const start = Date.now();
    const animate = () => {
      setFloatOffset(Math.sin((Date.now() - start) / 1000) * 10);
      id = requestAnimationFrame(animate);
    };
    id = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(id);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!imageRef.current) return;
    const r = imageRef.current.getBoundingClientRect();
    setMouse({
      x: (e.clientX - (r.left + r.width / 2)) / (r.width / 2),
      y: (e.clientY - (r.top + r.height / 2)) / (r.height / 2),
    });
  };

  const blobShape = isHovering
    ? "60% 40% 30% 70% / 60% 30% 70% 40%"
    : "50% 50% 30% 70% / 50% 50% 70% 30%";

  return (
    <div
      ref={imageRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => {
        setMouse({ x: 0, y: 0 });
        setIsHovering(false);
      }}
      onMouseEnter={() => setIsHovering(true)}
      className="relative w-full h-full min-h-[320px]"
      style={{ perspective: "1000px" }}
    >
      <div
        className="relative w-full h-full transition-all duration-500 ease-out"
        style={{
          transform: `translateX(${mouse.x * 20}px) translateY(${mouse.y * 20 + floatOffset}px) rotateX(${-mouse.y * 15}deg) rotateY(${mouse.x * 15}deg) scale(${isHovering ? 1.05 : 1})`,
          transformStyle: "preserve-3d",
        }}
      >
        {/* Ambient glow */}
        <div
          className="absolute -inset-8 blur-3xl pointer-events-none transition-opacity duration-500"
          style={{
            opacity: isHovering ? 0.65 : 0.28,
            transform: "translateZ(-50px)",
            borderRadius: "60% 40% 30% 70% / 60% 30% 70% 40%",
            background:
              "linear-gradient(135deg, rgba(6,182,212,0.4), rgba(99,102,241,0.3))",
          }}
        />

        {/* Image container */}
        <div
          className="relative w-full h-full overflow-hidden shadow-2xl"
          style={{
            borderRadius: blobShape,
            transition: "border-radius 1s ease-in-out",
          }}
        >
          {/* Colour wash */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(135deg,rgba(6,182,212,.15),rgba(99,102,241,.15),rgba(236,72,153,.1))",
              backgroundSize: "200% 200%",
              animation: "abt-grad 8s ease infinite",
              transform: `scale(1.1) translateX(${-mouse.x * 5}px) translateY(${-mouse.y * 5}px)`,
            }}
          />

          {/* Spinning rings */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              opacity: 0.12,
              transform: `translateX(${mouse.x * 10}px) translateY(${mouse.y * 10}px)`,
            }}
          >
            <div
              className="absolute top-1/4 left-1/4 w-32 h-32 border-2 border-cyan-400 rounded-full"
              style={{ animation: "abt-spin 20s linear infinite" }}
            />
            <div
              className="absolute bottom-1/4 right-1/4 w-20 h-20 border-2 border-indigo-400 rounded-full"
              style={{ animation: "abt-spinr 15s linear infinite" }}
            />
          </div>

          {/* Photo */}
          <div
            className="absolute inset-0"
            style={{ transform: "translateZ(20px)" }}
          >
            <ImageWithFallback
              src={src}
              alt={alt}
              className="w-full h-full object-cover transition-all duration-500"
              style={{
                filter: isHovering
                  ? "brightness(1.08) contrast(1.06) saturate(1.1)"
                  : "brightness(1) contrast(1) saturate(1)",
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/40 via-transparent to-transparent" />
          </div>

          {/* Shine */}
          <div
            className="absolute inset-0 pointer-events-none transition-opacity duration-500"
            style={{
              opacity: isHovering ? 0.28 : 0,
              transform: `translateX(${mouse.x * 50}%) translateY(${mouse.y * 50}%)`,
              background:
                "radial-gradient(circle at center, rgba(255,255,255,.7) 0%, transparent 70%)",
            }}
          />


          {/* Hover orbs */}
          {isHovering &&
            [
              {
                top: "18%",
                left: "28%",
                sz: "w-3 h-3",
                col: "bg-cyan-400 shadow-cyan-400/60",
                z: 60,
                ph: floatOffset / 10,
              },
              {
                top: "60%",
                right: "22%",
                sz: "w-4 h-4",
                col: "bg-indigo-400 shadow-indigo-400/50",
                z: 70,
                ph: floatOffset / 8,
              },
              {
                top: "40%",
                right: "38%",
                sz: "w-2 h-2",
                col: "bg-pink-400 shadow-pink-400/60",
                z: 65,
                ph: floatOffset / 12,
              },
            ].map((o, i) => (
              <div
                key={i}
                className={`absolute ${o.sz} ${o.col} rounded-full opacity-70 blur-sm shadow-lg`}
                style={{
                  top: o.top,
                  left: "left" in o ? (o as any).left : undefined,
                  right: "right" in o ? (o as any).right : undefined,
                  transform: `translateZ(${o.z}px) translateY(${Math.sin(o.ph) * 18}px)`,
                }}
              />
            ))}
        </div>

        {/* Border ring */}
        <div
          className="absolute inset-0 border-2 border-white/20 pointer-events-none"
          style={{
            transform: "translateZ(35px)",
            borderRadius: blobShape,
            transition: "border-radius 1s ease-in-out",
          }}
        />
      </div>

      <style>{`
        @keyframes abt-grad  { 0%,100%{background-position:0% 50%} 50%{background-position:100% 50%} }
        @keyframes abt-spin  { to { transform: rotate(360deg); } }
        @keyframes abt-spinr { to { transform: rotate(-360deg); } }
      `}</style>
    </div>
  );
}

// ─── Count-up hook ────────────────────────────────────────────────────────────
function useCountUp(value: string, active: boolean) {
  const num = parseFloat(value.replace(/[^0-9.]/g, ""));
  const suffix = value.replace(/[0-9.]/g, "");
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!active || isNaN(num)) return;
    const start = Date.now();
    const tick = () => {
      const p = Math.min((Date.now() - start) / 2000, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setCount(Math.floor(eased * num));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [active, num]);
  return isNaN(num) ? value : count + suffix;
}

// ─── Stat card ────────────────────────────────────────────────────────────────
function StatCard({
  stat,
  index,
  isInView,
}: {
  stat: {
    icon: React.ComponentType<{ className?: string }>;
    value: string;
    label: string;
  };
  index: number;
  isInView: boolean;
}) {
  const display = useCountUp(stat.value, isInView);
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative rounded-2xl p-5 sm:p-6 flex flex-col items-center text-center overflow-hidden cursor-pointer"
      style={{
        background: hovered ? "rgba(12,18,32,0.98)" : "rgba(10,14,26,0.9)",
        border: `1px solid ${hovered ? "rgba(6,182,212,0.4)" : "rgba(55,65,81,0.5)"}`,
        backdropFilter: "blur(14px)",
        boxShadow: hovered
          ? "0 0 0 1px rgba(6,182,212,0.15), 0 20px 40px rgba(0,0,0,0.4)"
          : "0 4px 24px rgba(0,0,0,0.3)",
        transition: "all 0.35s ease",
      }}
    >
      {/* Glow line */}
      <div
        className="absolute top-0 left-0 right-0 h-px transition-opacity duration-500"
        style={{
          background:
            "linear-gradient(90deg, transparent, #22d3ee, transparent)",
          opacity: hovered ? 1 : 0,
        }}
      />
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-32 rounded-full blur-2xl transition-opacity duration-500"
        style={{ background: "rgba(6,182,212,0.12)", opacity: hovered ? 1 : 0 }}
      />

      {/* Icon */}
      <div
        className="relative z-10 flex items-center justify-center w-11 h-11 sm:w-13 sm:h-13 rounded-xl mb-4"
        style={{
          background: hovered
            ? "linear-gradient(135deg,rgba(6,182,212,0.22),rgba(37,99,235,0.16))"
            : "rgba(6,182,212,0.08)",
          border: `1px solid ${hovered ? "rgba(6,182,212,0.5)" : "rgba(6,182,212,0.18)"}`,
          transform: hovered ? "scale(1.08)" : "scale(1)",
          boxShadow: hovered ? "0 0 20px rgba(6,182,212,0.2)" : "none",
          transition: "all 0.3s ease",
          padding: "10px",
        }}
      >
        <stat.icon
          className="w-5 h-5 sm:w-6 sm:h-6"
          style={{
            color: hovered ? "#22d3ee" : "#67e8f9",
            transition: "color 0.3s ease",
          }}
        />
      </div>

      {/* Value */}
      <span
        className="relative z-10 text-3xl sm:text-4xl font-bold tabular-nums bg-clip-text text-transparent"
        style={{
          fontFamily: "Georgia,'Times New Roman',serif",
          backgroundImage: hovered
            ? "linear-gradient(135deg,#f8fafc,#22d3ee,#3b82f6)"
            : "linear-gradient(135deg,#cbd5e1,#94a3b8)",
          transition: "all 0.35s ease",
        }}
      >
        {display}
      </span>

      {/* Divider */}
      <div
        className="relative z-10 my-2.5 h-px rounded-full transition-all duration-500"
        style={{
          background: hovered
            ? "linear-gradient(90deg,#06b6d4,#3b82f6)"
            : "rgba(55,65,81,0.6)",
          width: hovered ? "40px" : "20px",
        }}
      />

      {/* Label */}
      <p
        className="relative z-10 text-[10px] sm:text-xs font-semibold tracking-widest uppercase"
        style={{
          color: hovered ? "#94a3b8" : "#6b7280",
          transition: "color 0.3s ease",
        }}
      >
        {stat.label}
      </p>
    </motion.div>
  );
}

// ─── Pill tag ────────────────────────────────────────────────────────────────
function PillTag({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full"
      style={{
        background: "rgba(6,182,212,0.07)",
        border: "1px solid rgba(6,182,212,0.18)",
      }}
    >
      <span
        className="w-1.5 h-1.5 rounded-full bg-cyan-400 block"
        style={{ animation: "pulse 2s infinite" }}
      />
      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-cyan-400 font-bold">
        {children}
      </span>
    </div>
  );
}

// ─── About section ────────────────────────────────────────────────────────────
export function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.15 });

  const paragraphs = [
    "With over 20 years of proven global experience, I specialize in driving organizational transformation through agile methodologies, product ownership excellence, and cutting-edge AI integration.",
    "My expertise lies in bridging the gap between business objectives and technological innovation — enabling teams to deliver exceptional value while embracing the future of AI-driven solutions.",
    "I've worked with Fortune 500 companies and startups alike, helping them navigate complex digital transformations and establish sustainable agile practices that drive measurable results.",
  ];

  const expertiseTags = [
    "Agile Transformation",
    "AI Integration",
    "Product Ownership",
    "Digital Strategy",
    "Executive Coaching",
  ];

  return (
    <section
      id="about"
      ref={ref}
      className="relative py-20 sm:py-28 bg-zinc-950 overflow-hidden"
    >
      {/* ── Background ── */}
      <div className="absolute inset-0 pointer-events-none select-none">
        <div
          className="absolute inset-0 opacity-[0.022]"
          // style={{
          //   backgroundImage:
          //     "linear-gradient(rgba(6,182,212,.9) 1px,transparent 1px),linear-gradient(90deg,rgba(6,182,212,.9) 1px,transparent 1px)",
          //   backgroundSize: "64px 64px",
          // }}
        />
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[350px]"
          style={{
            background:
              "radial-gradient(ellipse,rgba(6,182,212,.055) 0%,transparent 70%)",
          }}
        />
        <div
          className="absolute bottom-0 left-0 w-80 h-80 rounded-full blur-3xl opacity-15"
          style={{
            background:
              "radial-gradient(circle,rgba(99,102,241,.5),transparent 70%)",
          }}
        />
        <div
          className="absolute top-1/3 right-0 w-56 h-56 rounded-full blur-3xl opacity-10"
          style={{
            background:
              "radial-gradient(circle,rgba(6,182,212,.6),transparent 70%)",
          }}
        />
      </div>

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
        {/* ── Section heading ── */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="flex flex-col items-center text-center gap-4 mb-16 sm:mb-20"
        >
          <PillTag>About Me</PillTag>

          <h2
            className="text-4xl sm:text-5xl lg:text-[3.5rem] font-bold text-white leading-tight tracking-tight"
            style={{ fontFamily: "Georgia,'Times New Roman',serif" }}
          >
            The Person{" "}
            <span
              className="bg-clip-text text-transparent"
              style={{
                backgroundImage: "linear-gradient(135deg,#22d3ee,#6366f1)",
              }}
            >
              Behind the Work
            </span>
          </h2>

          <motion.div
            initial={{ width: 0 }}
            animate={isInView ? { width: 80 } : {}}
            transition={{ duration: 0.9, delay: 0.4 }}
            className="h-px"
            style={{ background: "linear-gradient(90deg,#06b6d4,#6366f1)" }}
          />
          <p className="text-zinc-500 text-sm sm:text-base max-w-xs sm:max-w-md leading-relaxed">
            Consultant · Founder · AI Integrator · Agile Coach
          </p>
        </motion.div>

        {/* ── Image + Bio ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-20 items-stretch mb-16 sm:mb-20">
          {/* AnimatedImage */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.85, delay: 0.15 }}
            className="w-full h-full max-w-[320px] sm:max-w-sm mx-auto md:max-w-none"
          >
            <AnimatedImage
              src={Profile}
              alt="Vijay Wade"
              location="Global"
              experience="20+ Years"
            />
          </motion.div>

          {/* Bio */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.85, delay: 0.3 }}
            className="flex flex-col gap-5 sm:gap-6"
          >
            <div>
              <h3
                className="text-2xl sm:text-3xl font-bold text-white"
                style={{ fontFamily: "Georgia,'Times New Roman',serif" }}
              >
                Founder & Agile Consultant
              </h3>
              <div
                className="h-px w-10 mt-3"
                style={{
                  background: "linear-gradient(90deg,#06b6d4,transparent)",
                }}
              />
            </div>

            <div className="flex flex-col gap-4">
              {paragraphs.map((p, i) => (
                <motion.p
                  key={i}
                  initial={{ opacity: 0, y: 14 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.55, delay: 0.5 + i * 0.12 }}
                  className="text-zinc-400 text-[14.5px] sm:text-base leading-relaxed"
                >
                  {p}
                </motion.p>
              ))}
            </div>

            {/* Expertise tags */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: 0.85 }}
              className="flex flex-wrap gap-2 pt-1"
            >
              {expertiseTags.map((tag, i) => (
                <span
                  key={i}
                  className="font-mono text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full cursor-default transition-all duration-200"
                  style={{
                    background: "rgba(6,182,212,0.06)",
                    border: "1px solid rgba(6,182,212,0.15)",
                    color: "#67e8f9",
                  }}
                  onMouseEnter={(e) => {
                    const el = e.currentTarget as HTMLElement;
                    el.style.background = "rgba(6,182,212,0.14)";
                    el.style.borderColor = "rgba(6,182,212,0.4)";
                    el.style.color = "#22d3ee";
                  }}
                  onMouseLeave={(e) => {
                    const el = e.currentTarget as HTMLElement;
                    el.style.background = "rgba(6,182,212,0.06)";
                    el.style.borderColor = "rgba(6,182,212,0.15)";
                    el.style.color = "#67e8f9";
                  }}
                >
                  {tag}
                </span>
              ))}
            </motion.div>
          </motion.div>
        </div>

        {/* ── Stats ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.55 }}
        >
          <div className="flex items-center gap-4 mb-8 sm:mb-10">
            <div className="h-px flex-1 bg-zinc-800/70" />
            <PillTag>By the Numbers</PillTag>
            <div className="h-px flex-1 bg-zinc-800/70" />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 lg:gap-5">
            {STATS.map((stat, i) => (
              <StatCard key={i} stat={stat} index={i} isInView={isInView} />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
