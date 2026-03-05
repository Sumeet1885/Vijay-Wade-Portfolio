"use client";

import { motion, useInView, AnimatePresence } from "motion/react";
import { useRef, useState, useEffect } from "react";
import { ArrowRight, Heart, Mic } from "lucide-react";
import { Link } from "react-router";

// ─── Types ────────────────────────────────────────────────────────────────────
interface ExploreCard {
  icon: React.ElementType;
  title: string;
  description: string;
  cta: string;
  href: string;
  images: string[];
  tag: string;
}

// ─── Card data ────────────────────────────────────────────────────────────────
const EXPLORE_CARDS: ExploreCard[] = [
  {
    icon: Heart,
    title: "My Hobbies & Interests",
    description:
      "A glimpse into my personal interests outside the professional world — activities that inspire creativity, balance, and continuous learning.",
    cta: "Explore More",
    href: "hobbies-interests/",
    tag: "Personal",
    images: [
      // Trekking / Hiking
      "https://images.unsplash.com/photo-1551632811-561732d1e306?w=800&q=80",
      // Photography
      "https://images.unsplash.com/photo-1452587925148-ce544e77e70d?w=800&q=80",
      // Marathon
      "https://images.unsplash.com/photo-1570004119777-2b1786b0e5bd?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    ],
  },
  {
    icon: Mic,
    title: "Talk Shows & Professional Engagements",
    description:
      "A collection of talk shows, conferences, and professional events where I shared insights on agile methodologies, leadership, and technology transformation.",
    cta: "Explore More",
    href: "talkshow-engagements/",
    tag: "Speaking",
    images: [
      // Person speaking on stage with mic
      "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=800&q=80",
      // Single microphone close-up
      "https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=800&q=80",
      // Conference room / audience
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80",
    ],
  },
];

// ─── Rotating image hook ──────────────────────────────────────────────────────
function useRotatingIndex(length: number, intervalMs: number) {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const id = setInterval(
      () => setIndex((prev) => (prev + 1) % length),
      intervalMs,
    );
    return () => clearInterval(id);
  }, [length, intervalMs]);
  return index;
}

// ─── Dot indicators ───────────────────────────────────────────────────────────
// function DotIndicators({ total, active }: { total: number; active: number }) {
//   return (
//     <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
//       {Array.from({ length: total }).map((_, i) => (
//         <span
//           key={i}
//           className={`block rounded-full transition-all duration-500 ${
//             i === active
//               ? "w-4 h-1.5 bg-blue-400"
//               : "w-1.5 h-1.5 bg-zinc-400/50"
//           }`}
//         />
//       ))}
//     </div>
//   );
// }

// ─── Card component ───────────────────────────────────────────────────────────
// Interval staggered slightly per card so they don't cycle in sync
const INTERVALS = [7000, 9000];

function ExploreCard({
  card,
  index,
  isInView,
}: {
  card: ExploreCard;
  index: number;
  isInView: boolean;
}) {
  const imgIndex = useRotatingIndex(card.images.length, INTERVALS[index]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: 0.3 + index * 0.15 }}
      className="h-full"
    >
      <Link
        to={card.href}
        className="group flex flex-col h-full bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden
                   transition-colors duration-300 hover:border-blue-600/50
                   focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
        aria-label={`Navigate to ${card.title}`}
      >
        {/* ── Image area — ONLY this part changes ── */}
        <div className="relative w-full h-52 overflow-hidden flex-shrink-0">
          <AnimatePresence mode="crossfade">
            <motion.img
              key={imgIndex}
              src={card.images[imgIndex]}
              alt={`${card.title} image ${imgIndex + 1}`}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1 }}
            />
          </AnimatePresence>

          {/* dark scrim */}
          <div className="absolute inset-0 bg-zinc-950/40 z-[1]" />

          {/* Tag badge */}
          <span
            className="absolute top-4 left-4 z-10 inline-flex items-center gap-1.5 px-3 py-1
                           bg-zinc-900/80 border border-zinc-700 rounded-full
                           text-xs font-medium text-zinc-300 backdrop-blur-sm"
          >
            <card.icon
              className="w-3.5 h-3.5 text-blue-400"
              aria-hidden="true"
            />
            {card.tag}
          </span>

          {/* Dot indicators */}
          {/* <DotIndicators total={card.images.length} active={imgIndex} /> */}
        </div>

        {/* ── Body — untouched ── */}
        <div className="flex flex-col flex-1 p-7">
          {/* Icon + Title row */}
          <div className="flex items-start gap-4 mb-4">
            <div
              className="shrink-0 inline-flex items-center justify-center w-11 h-11
                            bg-blue-600/20 rounded-full
                            transition-colors duration-300 group-hover:bg-blue-600/30"
            >
              <card.icon className="w-5 h-5 text-blue-400" aria-hidden="true" />
            </div>
            <h3 className="text-xl font-bold text-white leading-snug pt-1.5">
              {card.title}
            </h3>
          </div>

          {/* Description */}
          <p className="text-zinc-400 text-sm leading-relaxed flex-1">
            {card.description}
          </p>

          {/* Divider */}
          <div className="w-full h-px bg-zinc-800 my-5" />

          {/* CTA */}
          <div className="flex items-center justify-between">
            <span
              className="flex items-center gap-2 text-blue-400 text-sm font-medium
                             transition-colors duration-300 group-hover:text-blue-300"
            >
              {card.cta}
              <ArrowRight
                className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

// ─── Explore section ──────────────────────────────────────────────────────────
export function ExploreSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section id="explore" ref={ref} className="py-20 bg-zinc-950">
      <div className="container mx-auto px-4 lg:px-8">
        {/* ── Section heading ── */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Explore More
          </h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto mb-6" />
          <p className="text-zinc-400 text-lg max-w-xl mx-auto">
            Beyond the résumé — discover the person and the speaker.
          </p>
        </motion.div>

        {/* ── Cards grid ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-4xl mx-auto">
          {EXPLORE_CARDS.map((card, index) => (
            <ExploreCard
              key={card.href}
              card={card}
              index={index}
              isInView={isInView}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
