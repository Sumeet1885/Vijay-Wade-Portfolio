"use client";

import { motion, useInView } from "motion/react";
import { useRef, useState, useEffect } from "react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import Profile from "../../assests/Profile.webp";
import { STATS } from "../data/general";

// ─── AnimatedImage (unchanged) ───────────────────────────────────────────────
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
function useCountUp(value: string, duration: number, active: boolean) {
  const num = parseFloat(value.replace(/[^0-9.]/g, ""));
  const suffix = value.replace(/[0-9.]/g, "");
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!active || isNaN(num)) return;
    const start = Date.now();
    const tick = () => {
      const p = Math.min((Date.now() - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setCount(Math.floor(eased * num));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [active, num, duration]);
  return isNaN(num) ? value : count + suffix;
}

// ─── Stat item ────────────────────────────────────────────────────────────────
function StatItem({
  stat,
  index,
  isInView,
}: {
  stat: (typeof STATS)[number];
  index: number;
  isInView: boolean;
}) {
  const count = useCountUp(stat.value, 2000, isInView);
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
      className="text-center"
    >
      <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-600/20 rounded-full mb-4">
        <stat.icon className="w-8 h-8 text-blue-400" />
      </div>
      <div className="text-3xl md:text-4xl font-bold text-white mb-2">
        {count}
      </div>
      <div className="text-zinc-400">{stat.label}</div>
    </motion.div>
  );
}

// ─── About section ────────────────────────────────────────────────────────────
export function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const paragraphs = [
    "With over 25 years of proven global experience, I specialise in driving organisational transformation through agile methodologies, which are flexible project management approaches, product ownership excellence, and cutting-edge AI integration, where artificial intelligence is incorporated into processes and products.",
    " My expertise lies in bridging the gap between business objectives and technological innovation — enabling teams to deliver exceptional value while embracing the future of AI-driven solutions.",
    "I've worked with Fortune 500 companies and startups alike, helping them navigate complex digital transformations and establish sustainable agile practices that drive measurable results.",
  ];

  return (
    <section id="about" ref={ref} className="py-20 bg-zinc-950">
      <div className="container mx-auto px-4 lg:px-8">
        {/* ── Section heading ── */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            About Me
          </h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto" />
        </motion.div>

        {/* ── Image + Bio ── */}
        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          {/* AnimatedImage — kept exactly as-is */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-full h-full max-w-[320px] sm:max-w-sm mx-auto md:max-w-none"
          >
<<<<<<< Updated upstream
            <AnimatedImage
              src={Profile}
              alt="Vijay Wade"
              location="Global"
              experience="20+ Years"
            />
=======
            {/* Desktop */}
            <div className="hidden md:block px-26">
              <AnimatedImage
                src={Profile}
                alt="Vijay Wade"
                location="Global"
                experience="25+ Years"
              />
            </div>

            {/* Mobile */}
            <div className="block md:hidden">
              <img
                src={Profile}
                alt="Vijay Wade"
                className="w-full h-auto rounded-xl object-cover"
              />
            </div>
>>>>>>> Stashed changes
          </motion.div>

          {/* Bio text */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-6"
          >
            <h3 className="text-3xl font-bold text-white">
              Transforming Organizations Through Innovation
            </h3>
            {paragraphs.map((p, i) => (
              <p key={i} className="text-zinc-300 text-lg leading-relaxed">
                {p}
              </p>
            ))}
          </motion.div>
        </div>

        {/* ── Stats Grid ── */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {STATS.map((stat, index) => (
            <StatItem
              key={stat.label}
              stat={stat}
              index={index}
              isInView={isInView}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
