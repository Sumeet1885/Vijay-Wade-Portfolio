"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import { RECOMMENDATIONS } from "../data/recommendation";
import { Quote, ChevronLeft, ChevronRight, Star, Sparkles } from "lucide-react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

// ─── Tuned spring: gentle stiffness + enough damping for no bounce ───
const CARD_SPRING = { type: "spring" as const, stiffness: 200, damping: 30, mass: 1 };
const BG_SPRING   = { stiffness: 50, damping: 20 };

// ─── Per-slot visual targets (-2 … +2) ───
const SLOT: Record<number, { x: string; scale: number; opacity: number; z: number; filter: string }> = {
  [-2]: { x: "-190%", scale: 0.70, opacity: 0.25, z: 0, filter: "blur(3px)" },
  [-1]: { x: "-100%", scale: 0.86, opacity: 0.72, z: 1, filter: "blur(0px)" },
  [0]:  { x:    "0%", scale: 1.00, opacity: 1.00, z: 3, filter: "blur(0px)" },
  [1]:  { x:  "100%", scale: 0.86, opacity: 0.72, z: 1, filter: "blur(0px)" },
  [2]:  { x:  "190%", scale: 0.70, opacity: 0.25, z: 0, filter: "blur(3px)" },
};
// Anything beyond ±2 is invisible
const HIDDEN = { x: "0%", scale: 0.5, opacity: 0, z: 0, filter: "blur(6px)" };

// ─── Single card — always mounted, position driven entirely by `animate` springs ───
function Card({
  rec,
  offset,
  isCenter,
  expanded,
  onExpandToggle,
}: {
  rec: (typeof RECOMMENDATIONS)[number];
  offset: number;
  isCenter: boolean;
  expanded: boolean;
  onExpandToggle: () => void;
}) {
  const clamped = Math.max(-2, Math.min(2, offset));
  const target  = Math.abs(offset) <= 2 ? SLOT[clamped] : HIDDEN;

  return (
    <motion.div
      className="absolute w-[340px] md:w-[380px]"
      animate={target}
      transition={CARD_SPRING}
      style={{ zIndex: target.z, transformOrigin: "center center", pointerEvents: Math.abs(offset) > 1 ? "none" : "auto" }}
      whileHover={isCenter ? { scale: 1.03, y: -6 } : {}}
      onClick={isCenter ? onExpandToggle : undefined}
    >
      <div
        className={`
          relative p-6 md:p-8 rounded-3xl overflow-hidden
          backdrop-blur-xl border
          shadow-[0_8px_32px_rgba(0,0,0,0.12),0_0_0_1px_rgba(255,255,255,0.45)_inset]
          ${isCenter ? "ring-2 ring-cyan-200/50 cursor-pointer" : "cursor-default"}
        `}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-50/50 via-transparent to-purple-50/30 pointer-events-none" />

        <motion.div
          className="absolute -top-4 -left-4 text-cyan-200/40"
          animate={isCenter ? { scale: [1, 1.1, 1], rotate: [-5, 5, -5] } : { scale: 1, rotate: 0 }}
          transition={{ duration: 4, repeat: isCenter ? Infinity : 0, ease: "easeInOut" }}
        >
          <Quote className="w-20 h-20 md:w-24 md:h-24" strokeWidth={1} />
        </motion.div>

        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-500 to-cyan-600 flex items-center justify-center shadow-lg shadow-cyan-500/30">
              <Quote className="w-5 h-5 text-white" />
            </div>
            <div className="flex gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 text-cyan-400 fill-cyan-400" />
              ))}
            </div>
          </div>

          <div className="relative mb-6">
            <p className={`text-stone-200 leading-relaxed italic text-sm md:text-base transition-all duration-300 ${expanded ? "" : "line-clamp-5"}`}>
              &ldquo;{rec.content}&rdquo;
            </p>
            {isCenter && rec.content.length > 200 && (
              <button
                className="mt-2 text-cyan-400 text-sm font-medium hover:text-cyan-300 transition-colors flex items-center gap-1"
                onClick={(e) => { e.stopPropagation(); onExpandToggle(); }}
              >
                {expanded ? "Show less" : "Read more"}
                <ChevronRight className={`w-4 h-4 transition-transform ${expanded ? "rotate-90" : ""}`} />
              </button>
            )}
          </div>

          <div className="flex items-center gap-4 pt-4 border-t border-stone-200/50">
            <div className="relative">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-stone-200 to-stone-300 flex items-center justify-center text-stone-600 font-serif text-lg font-semibold shadow-inner">
                {rec.name.charAt(0)}
              </div>
              <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-400 rounded-full border-2 border-white" />
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="font-semibold text-stone-400 truncate">{rec.name}</h4>
              <p className="text-stone-500 text-sm truncate">{rec.role}</p>
              <p className="text-cyan-400 text-xs font-medium truncate">{rec.company}</p>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 right-0 w-24 h-24 bg-gradient-to-tl from-cyan-100/50 to-transparent rounded-tl-full" />
      </div>
    </motion.div>
  );
}

// ─── Section ───
export function RecommendationsSection() {
  const total                       = RECOMMENDATIONS.length;
  const [current, setCurrent]       = useState(0);
  const [autoPlay, setAutoPlay]     = useState(true);
  const [expanded, setExpanded]     = useState<number | null>(null);
  const containerRef                = useRef<HTMLDivElement>(null);
  const resumeTimer                 = useRef<ReturnType<typeof setTimeout> | null>(null);

  // ── Mouse parallax ──
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const px  = useSpring(useTransform(mouseX, [-500, 500], [-30,  30]), BG_SPRING);
  const py  = useSpring(useTransform(mouseY, [-500, 500], [-30,  30]), BG_SPRING);
  const px2 = useSpring(useTransform(mouseX, [-500, 500], [ 20, -20]), { stiffness: 30, damping: 25 });
  const py2 = useSpring(useTransform(mouseY, [-500, 500], [ 20, -20]), { stiffness: 30, damping: 25 });

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const r = containerRef.current.getBoundingClientRect();
    mouseX.set(e.clientX - (r.left + r.width  / 2));
    mouseY.set(e.clientY - (r.top  + r.height / 2));
  }, [mouseX, mouseY]);

  // ── Pause autoplay briefly after manual nav ──
  const pauseAndResume = useCallback(() => {
    setAutoPlay(false);
    if (resumeTimer.current) clearTimeout(resumeTimer.current);
    resumeTimer.current = setTimeout(() => setAutoPlay(true), 5000);
  }, []);

  const navigate = useCallback((dir: 1 | -1) => {
    setCurrent(prev => (prev + dir + total) % total);
    setExpanded(null);
    pauseAndResume();
  }, [total, pauseAndResume]);

  const goTo = useCallback((idx: number) => {
    setCurrent(idx);
    setExpanded(null);
    pauseAndResume();
  }, [pauseAndResume]);

  // ── Keyboard ──
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft")  navigate(-1);
      if (e.key === "ArrowRight") navigate(1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [navigate]);

  // ── Auto-play ──
  useEffect(() => {
    if (!autoPlay) return;
    const id = setInterval(() => setCurrent(p => (p + 1) % total), 6000);
    return () => clearInterval(id);
  }, [autoPlay, total]);

  // ── Touch ──
  const touchX = useRef(0);
  const onTouchStart = (e: React.TouchEvent) => { touchX.current = e.touches[0].clientX; };
  const onTouchEnd   = (e: React.TouchEvent) => {
    const diff = touchX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) navigate(diff > 0 ? 1 : -1);
  };

  // ── Compute circular offset for each card ──
  const getOffset = (i: number) => {
    let off = i - current;
    if (off >  total / 2) off -= total;
    if (off < -total / 2) off += total;
    return off;
  };

  return (
    <section
      id="recommendations"
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative py-24 md:py-26 overflow-hidden bg-zinc-900"
    >
      {/* ── Backgrounds ── */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div className="absolute top-20 left-[10%] w-72 h-72 rounded-full opacity-30"
          style={{ background: "radial-gradient(circle, rgba(234,88,12,0.3) 0%, transparent 70%)", x: px, y: py }} />
        <motion.div className="absolute bottom-20 right-[15%] w-96 h-96 rounded-full opacity-20"
          style={{ background: "radial-gradient(circle, rgba(168,85,247,0.25) 0%, transparent 70%)", x: px2, y: py2 }} />
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[800px] rounded-full opacity-10"
          style={{ background: "radial-gradient(circle, rgba(234,88,12,0.15) 0%, transparent 60%)" }}
          animate={{ scale: [1, 1.1, 1] }} transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }} />
        <motion.div className="absolute top-32 right-[20%] w-4 h-4 bg-cyan-400/40 rounded-full"
          animate={{ y: [-10, 10, -10], scale: [1, 1.2, 1] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }} style={{ x: px }} />
        <motion.div className="absolute bottom-40 left-[25%] w-3 h-3 bg-yellow-400/40 rounded-full"
          animate={{ y: [10, -10, 10], scale: [1.2, 1, 1.2] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }} style={{ x: px2 }} />
        <motion.div className="absolute top-1/3 left-[8%] w-20 h-20 border border-cyan-300/30 rounded-full"
          animate={{ rotate: 360 }} transition={{ duration: 20, repeat: Infinity, ease: "linear" }} />
        <motion.div className="absolute bottom-1/4 right-[10%] w-16 h-16 border border-red-300/20 rounded-full"
          animate={{ rotate: -360 }} transition={{ duration: 15, repeat: Infinity, ease: "linear" }} />
        <div className="absolute inset-0 opacity-[0.02]"
          style={{ backgroundImage: `linear-gradient(rgba(0,0,0,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.1) 1px, transparent 1px)`, backgroundSize: "60px 60px" }} />
      </div>

      {/* ── Heading ── */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 mb-12 relative z-10">
        <div className="text-center">
          <motion.div className="inline-flex items-center gap-2 mb-4"
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <Sparkles className="w-5 h-5 text-cyan-400" />
            <span className="text-cyan-400 font-mono text-xs uppercase tracking-widest">Testimonials</span>
            <Sparkles className="w-5 h-5 text-cyan-400" />
          </motion.div>
          <h2 className="font-serif text-4xl md:text-5xl text-white mb-4">What People Say</h2>
          <p className="text-stone-200 max-w-xl mx-auto text-lg">Trusted by colleagues and clients across the industry</p>
        </div>
      </div>

      {/* ── Carousel ── */}
      <div
        className="relative h-[500px] md:h-[550px]"
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        {/* All cards always mounted — springs handle the movement */}
        <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
          {RECOMMENDATIONS.map((rec, i) => (
            <Card
              key={i}
              rec={rec}
              offset={getOffset(i)}
              isCenter={i === current}
              expanded={expanded === i}
              onExpandToggle={() => setExpanded(expanded === i ? null : i)}
            />
          ))}
        </div>

        {/* ── Arrows ── */}
        <div className="absolute inset-y-0 left-4 md:left-8 flex items-center z-20">
          <motion.button aria-label="Previous slide" onClick={() => navigate(-1)}
            className="group w-12 h-12 md:w-14 md:h-14 rounded-full bg-white/80 backdrop-blur-sm border border-stone-200/50 shadow-lg flex items-center justify-center hover:bg-white hover:shadow-xl transition-all"
            whileHover={{ scale: 1.1, x: -2 }} whileTap={{ scale: 0.92 }}>
            <ChevronLeft className="w-6 h-6 text-stone-600 group-hover:text-cyan-400 transition-colors" />
          </motion.button>
        </div>
        <div className="absolute inset-y-0 right-4 md:right-8 flex items-center z-20">
          <motion.button aria-label="Next slide" onClick={() => navigate(1)}
            className="group w-12 h-12 md:w-14 md:h-14 rounded-full bg-white/80 backdrop-blur-sm border border-stone-200/50 shadow-lg flex items-center justify-center hover:bg-white hover:shadow-xl transition-all"
            whileHover={{ scale: 1.1, x: 2 }} whileTap={{ scale: 0.92 }}>
            <ChevronRight className="w-6 h-6 text-stone-600 group-hover:text-cyan-400 transition-colors" />
          </motion.button>
        </div>
      </div>

      {/* ── Dots ── */}
      <div className="flex justify-center items-center gap-3 relative z-10">
        <div className="flex gap-1.5">
          {RECOMMENDATIONS.slice(0, Math.min(10, total)).map((_, i) => (
            <motion.button key={i} aria-label={`Go to slide ${i + 1}`} onClick={() => goTo(i)}
              className={`h-2 rounded-full transition-all duration-300 ${i === current ? "w-8 bg-gradient-to-r from-cyan-500 to-cyan-600" : "w-2 bg-stone-300 hover:bg-stone-400"}`}
              whileHover={{ scale: 1.2 }} whileTap={{ scale: 0.9 }} />
          ))}
        </div>
      </div>

      {/* ── Auto-play toggle ── */}
      <div className="flex justify-center mt-4">
        <button aria-label="Auto Play Button" onClick={() => setAutoPlay(p => !p)}
          className="text-xs font-mono uppercase tracking-wider px-4 py-2 rounded-full bg-zinc-500 text-cyan-400 transition-all">
          {autoPlay ? "● Auto-playing" : "● Paused"}
        </button>
      </div>
    </section>
  );
}