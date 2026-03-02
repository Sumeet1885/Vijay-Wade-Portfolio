import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";
import { Award, Globe, TrendingUp, Users } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import Profile from "../../assests/Profile.webp";
import { STATS } from "../data/general";
import { useState, useEffect } from "react";

// Count-up hook
function useCountUp(value: string, active: boolean): string {
  const num = parseFloat(value.replace(/[^0-9.]/g, ""));
  const suffix = value.replace(/[0-9.]/g, "");
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!active || isNaN(num)) return;
    const duration = 2000;
    const start = Date.now();
    const tick = () => {
      const p = Math.min((Date.now() - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setCount(Math.floor(eased * num));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [active, num]);

  return isNaN(num) ? value : count + suffix;
}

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
      key={index}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative rounded-2xl p-6 sm:p-8 flex flex-col items-center text-center overflow-hidden cursor-pointer"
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
      {/* Top cyan glow line */}
      <div
        className="absolute top-0 left-0 right-0 h-px transition-opacity duration-500"
        style={{
          background:
            "linear-gradient(90deg, transparent, #22d3ee, transparent)",
          opacity: hovered ? 1 : 0,
        }}
      />

      {/* Radial glow behind icon */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-32 rounded-full blur-2xl transition-opacity duration-500"
        style={{
          background: "rgba(6,182,212,0.12)",
          opacity: hovered ? 1 : 0,
        }}
      />

      {/* Icon */}
      <div
        className="relative z-10 flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-2xl mb-5"
        style={{
          background: hovered
            ? "linear-gradient(135deg, rgba(6,182,212,0.22), rgba(37,99,235,0.16))"
            : "rgba(6,182,212,0.1)",
          border: `1px solid ${hovered ? "rgba(6,182,212,0.5)" : "rgba(6,182,212,0.2)"}`,
          transform: hovered ? "scale(1.08)" : "scale(1)",
          boxShadow: hovered ? "0 0 20px rgba(6,182,212,0.2)" : "none",
          transition: "all 0.3s ease",
        }}
      >
        <stat.icon
          className="w-7 h-7 sm:w-8 sm:h-8"
          style={{
            color: hovered ? "#22d3ee" : "#67e8f9",
            transition: "color 0.3s ease",
          }}
        />
      </div>

      {/* Count */}
      <div className="relative z-10 mb-2 leading-none">
        <span
          className={`text-4xl sm:text-5xl font-bold tabular-nums transition-all duration-350 ${
            hovered
              ? "bg-gradient-to-br from-slate-50 via-cyan-400 to-blue-500"
              : "bg-gradient-to-br from-slate-300 to-slate-400"
          } bg-clip-text text-transparent`}
          style={{
            fontFamily: "Georgia, 'Times New Roman', serif",
            display: "inline-block",
            minWidth: "1ch",
            padding: "0 2px",
          }}
        >
          {display}
        </span>
      </div>

      {/* Divider */}
      <div
        className="relative z-10 my-3 h-px rounded-full transition-all duration-500"
        style={{
          background: hovered
            ? "linear-gradient(90deg, #06b6d4, #3b82f6)"
            : "rgba(55,65,81,0.6)",
          width: hovered ? "40px" : "24px",
        }}
      />

      {/* Label */}
      <div
        className="relative z-10 text-xs sm:text-sm font-medium tracking-widest uppercase"
        style={{
          color: hovered ? "#94a3b8" : "#6b7280",
          transition: "color 0.3s ease",
        }}
      >
        {stat.label}
      </div>
    </motion.div>
  );
}

export function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section id="about" ref={ref} className="py-20 bg-zinc-950">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            About Me
          </h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <ImageWithFallback
                src={Profile}
                alt="Vijay Wade"
                className="w-full h-auto"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-6"
          >
            <h3 className="text-3xl font-bold text-white">
              Founder & Agile Consultant
            </h3>
            <p className="text-zinc-300 text-lg leading-relaxed">
              With over 20 years of proven global experience, I specialize in
              driving organizational transformation through agile methodologies,
              product ownership excellence, and cutting-edge AI integration.
            </p>
            <p className="text-zinc-300 text-lg leading-relaxed">
              My expertise lies in bridging the gap between business objectives
              and technological innovation, enabling teams to deliver
              exceptional value while embracing the future of AI-driven
              solutions.
            </p>
            <p className="text-zinc-300 text-lg leading-relaxed">
              I've worked with Fortune 500 companies and startups alike, helping
              them navigate complex digital transformations and establish
              sustainable agile practices that drive measurable results.
            </p>
          </motion.div>
        </div>

        {/* STAT Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5 sm:gap-6">
          {STATS.map((stat, index) => (
            <StatCard
              key={index}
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
