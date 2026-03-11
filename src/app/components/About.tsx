"use client";

import { motion, useInView } from "motion/react";
import { useRef, useState, useEffect } from "react";
import Profile from "../../assets/Profile.webp";
import { STATS } from "../data/general";
import AnimatedImage from "../components/ui/AnimatedImg";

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
          {/* AnimatedImage */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-full flex justify-center md:justify-start"
          >
            {/* Desktop (md and above) */}
            <div className="hidden md:flex items-center justify-center w-full min-h-[420px] lg:min-h-[500px]">
              <div className="w-full max-w-[340px] lg:max-w-[380px] xl:max-w-[420px]">
                <AnimatedImage
                  src={Profile}
                  alt="Vijay Wade"
                  location="Global"
                  experience="25+ Years"
                />
              </div>
            </div>

            {/* Mobile / Tablet fold (below md) */}
            <div className="block md:hidden w-full max-w-[320px] sm:max-w-[400px]">
              <img
                src={Profile}
                alt="Vijay Wade"
                className="w-full h-auto rounded-xl object-cover aspect-[3/4]"
              />
            </div>
          </motion.div>

          {/* Bio text */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-6 flex flex-col justify-center"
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
