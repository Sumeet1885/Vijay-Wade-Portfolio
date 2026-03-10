"use client";

import { motion, useInView, AnimatePresence } from "motion/react";
import { useRef, useState } from "react";
import {
  Mountain,
  Camera,
  Timer,
  BookOpen,
  Globe,
  Brain,
  Music,
  Leaf,
  ArrowLeft,
  Star,
  TrendingUp,
  Wind,
  Sparkles,
  MapPin,
  BarChart2,
} from "lucide-react";
import React from "react";
import { Link } from "react-router";

// ─────────────────────────────────────────────────────────────────────────────
// DATA
// ─────────────────────────────────────────────────────────────────────────────

const LIFE_STATS = [
  { value: "14+", label: "Mountains Trekked", icon: Mountain },
  { value: "8,000+", label: "Photos Captured", icon: Camera },
  { value: "12", label: "Marathons Completed", icon: Timer },
  { value: "38", label: "Countries Explored", icon: Globe },
];

const BOOK_PALETTE = [
  {
    bg: "bg-violet-950/60",
    border: "border-violet-700/40",
    num: "text-violet-400",
    genre: "bg-violet-600/20 text-violet-300 border-violet-500/30",
    accent: "bg-violet-500",
  },
  {
    bg: "bg-amber-950/60",
    border: "border-amber-700/40",
    num: "text-amber-400",
    genre: "bg-amber-600/20 text-amber-300 border-amber-500/30",
    accent: "bg-amber-500",
  },
  {
    bg: "bg-emerald-950/60",
    border: "border-emerald-700/40",
    num: "text-emerald-400",
    genre: "bg-emerald-600/20 text-emerald-300 border-emerald-500/30",
    accent: "bg-emerald-500",
  },
  {
    bg: "bg-rose-950/60",
    border: "border-rose-700/40",
    num: "text-rose-400",
    genre: "bg-rose-600/20 text-rose-300 border-rose-500/30",
    accent: "bg-rose-500",
  },
  {
    bg: "bg-sky-950/60",
    border: "border-sky-700/40",
    num: "text-sky-400",
    genre: "bg-sky-600/20 text-sky-300 border-sky-500/30",
    accent: "bg-sky-500",
  },
  {
    bg: "bg-orange-950/60",
    border: "border-orange-700/40",
    num: "text-orange-400",
    genre: "bg-orange-600/20 text-orange-300 border-orange-500/30",
    accent: "bg-orange-500",
  },
  {
    bg: "bg-teal-950/60",
    border: "border-teal-700/40",
    num: "text-teal-400",
    genre: "bg-teal-600/20 text-teal-300 border-teal-500/30",
    accent: "bg-teal-500",
  },
  {
    bg: "bg-pink-950/60",
    border: "border-pink-700/40",
    num: "text-pink-400",
    genre: "bg-pink-600/20 text-pink-300 border-pink-500/30",
    accent: "bg-pink-500",
  },
];

type HobbyType = {
  id: number;
  icon: React.ElementType;
  tag: string;
  title: string;
  subtitle: string;
  stat: string;
  description: string;
  detail: string;
  stats: { label: string; value: string }[];
  images: string[]; // ← multiple images
  featured?: boolean;
  size?: "wide" | "tall";
};

export const HOBBY_CARDS: HobbyType[] = [
  {
    id: 1,
    icon: Mountain,
    tag: "Primary Passion",
    title: "Trekking & High-Altitude Adventures",
    subtitle: "High Altitude",
    stat: "5,364m",
    description:
      "From the Himalayas to the Alps, trekking is where I find clarity. The discipline required to summit a peak mirrors the resilience needed in organisational transformation — every step deliberate, every challenge a lesson.",
    detail:
      "Having traversed trails across Nepal, Patagonia, and the Scottish Highlands, I've learned that the best views come after the hardest climbs — a philosophy I bring into every boardroom.",
    stats: [
      { label: "Highest Altitude", value: "5,364m" },
      { label: "Longest Trek", value: "21 Days" },
      { label: "Next Goal", value: "Everest BC" },
    ],
    images: [
      "https://images.unsplash.com/photo-1551632811-561732d1e306?w=1200&q=85",
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200&q=85",
      "https://images.unsplash.com/photo-1606117331085-5760e3097277?w=1200&q=85",
    ],
    featured: true,
  },
  {
    id: 2,
    icon: Camera,
    tag: "Creative Expression",
    title: "Photography",
    subtitle: "Street & Landscape",
    stat: "8K+ Shots",
    description:
      "Capturing the world through a lens — from golden-hour mountain silhouettes to candid street portraits across five continents.",
    detail:
      "Photography allows me to slow down and observe the subtle beauty of everyday moments. Through landscapes and street scenes, I document the intersection of culture, light, and human emotion.",
    stats: [
      { label: "Photos Captured", value: "8K+" },
      { label: "Countries Shot In", value: "15+" },
      { label: "Primary Style", value: "Street & Landscape" },
    ],
    images: [
      "https://images.unsplash.com/photo-1452587925148-ce544e77e70d?w=900&q=85",
      "https://images.unsplash.com/photo-1495707902641-75cac588d2e9?w=900&q=85",
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=900&q=85",
    ],
  },
  {
    id: 3,
    icon: Timer,
    tag: "Endurance Sport",
    title: "Marathon Running",
    subtitle: "Road & Trail",
    stat: "12 Races",
    description:
      "Running is meditation in motion. Each race is a study in pacing, endurance, and the art of knowing when to push.",
    detail:
      "Long-distance running builds mental resilience and discipline. Every marathon teaches patience, preparation, and the importance of incremental progress.",
    stats: [
      { label: "Races Completed", value: "12" },
      { label: "Longest Distance", value: "42.2 km" },
      { label: "Training Weekly", value: "60 km" },
    ],
    images: [
      "https://images.unsplash.com/photo-1530549387789-4c1017266635?w=900&q=85",
      "https://images.unsplash.com/photo-1571008887538-b36bb32f4571?w=900&q=85",
      "https://images.unsplash.com/photo-1502904550040-7534597429ae?w=900&q=85",
    ],
  },
  {
    id: 4,
    icon: BookOpen,
    tag: "Intellectual Growth",
    title: "Reading",
    subtitle: "Strategy & Philosophy",
    stat: "200+ Books",
    description:
      "From Stoic philosophy to systems thinking — books fuel the frameworks I apply to leadership and innovation.",
    detail:
      "Reading expands perspective and builds intellectual depth. Philosophy, leadership, and systems thinking books have shaped many of the strategic frameworks I apply in professional environments.",
    stats: [
      { label: "Books Read", value: "200+" },
      { label: "Favorite Genre", value: "Philosophy" },
      { label: "Current Focus", value: "Systems Thinking" },
    ],
    images: [
      "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=900&q=85",
      "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=900&q=85",
      "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=900&q=85",
    ],
  },
  {
    id: 5,
    icon: Globe,
    tag: "Exploration",
    title: "World Travel",
    subtitle: "Culture & Exploration",
    stat: "38 Countries",
    description:
      "Every country visited is a new lens on human behaviour, systems, and potential. Travel is the best education.",
    detail:
      "Experiencing diverse cultures provides invaluable insights into global perspectives, communication styles, and human behaviour — lessons that extend far beyond tourism.",
    stats: [
      { label: "Countries Visited", value: "38" },
      { label: "Continents", value: "5" },
      { label: "Next Destination", value: "Iceland" },
    ],
    images: [
      "https://images.unsplash.com/photo-1488085061387-422e29b40080?w=900&q=85",
      "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=900&q=85",
      "https://images.unsplash.com/photo-1503220317375-aaad61436b1b?w=900&q=85",
    ],
  },
  {
    id: 6,
    icon: Brain,
    tag: "Strategic Thinking",
    title: "Chess",
    subtitle: "Strategy & Tactics",
    stat: "Elo 1,840",
    description:
      "Chess sharpens anticipatory thinking and pattern recognition — skills that directly translate to strategic planning.",
    detail:
      "The game of chess reinforces analytical thinking, foresight, and calculated risk-taking — abilities essential for leadership and complex decision-making.",
    stats: [
      { label: "Elo Rating", value: "1840" },
      { label: "Years Playing", value: "15+" },
      { label: "Favorite Opening", value: "Queen's Gambit" },
    ],
    images: [
      "https://images.unsplash.com/photo-1529699211952-734e80c4d42b?w=900&q=85",
      "https://images.unsplash.com/photo-1560174038-da43ac74f01b?w=900&q=85",
      "https://images.unsplash.com/photo-1604948501466-4e9c339b9c24?w=900&q=85",
    ],
  },
];

const INTERESTS = [
  { icon: Brain, label: "Artificial Intelligence" },
  { icon: Leaf, label: "Mindfulness & Meditation" },
  { icon: Music, label: "World Music" },
  { icon: TrendingUp, label: "Behavioural Economics" },
  { icon: Wind, label: "Breathwork & Yoga" },
  { icon: Star, label: "Astronomy" },
  { icon: Globe, label: "Geopolitics" },
  { icon: BookOpen, label: "Stoic Philosophy" },
  { icon: Camera, label: "Documentary Films" },
  { icon: Mountain, label: "Wilderness Survival" },
];

const READING_LIST = [
  { title: "Thinking, Fast and Slow", author: "Daniel Kahneman" },
  { title: "Antifragile", author: "Nassim Nicholas Taleb" },
  { title: "The Art of War", author: "Sun Tzu" },
  { title: "Meditations", author: "Marcus Aurelius" },
  { title: "The Lean Startup", author: "Eric Ries" },
];

// Spine colours for reading list
const SPINE_COLOURS = [
  { bg: "bg-blue-950", border: "border-blue-800/60", num: "text-blue-400" },
  { bg: "bg-zinc-800", border: "border-zinc-600/60", num: "text-zinc-300" },
  { bg: "bg-slate-900", border: "border-slate-700/60", num: "text-slate-400" },
  {
    bg: "bg-indigo-950",
    border: "border-indigo-800/60",
    num: "text-indigo-400",
  },
  { bg: "bg-zinc-900", border: "border-zinc-700/60", num: "text-blue-300" },
];

// ─────────────────────────────────────────────────────────────────────────────
// HELPERS
// ─────────────────────────────────────────────────────────────────────────────

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest text-blue-400 uppercase mb-3">
      <span className="w-6 h-px bg-blue-600" />
      {children}
    </span>
  );
}

function SectionHeading({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <h2
      className={`text-3xl md:text-4xl font-bold text-white leading-tight ${className}`}
    >
      {children}
    </h2>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// IMAGE CAROUSEL — same as TalkShows, no side arrows, always-visible dots
// ─────────────────────────────────────────────────────────────────────────────

function ImageCarousel({ images, title }: { images: string[]; title: string }) {
  const [current, setCurrent] = useState(0);

  return (
    <div className="relative w-full h-full overflow-hidden">
      <AnimatePresence mode="crossfade">
        <motion.img
          key={current}
          src={images[current]}
          alt={`${title} ${current + 1}`}
          className="absolute inset-0 w-full h-full object-cover"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
        />
      </AnimatePresence>

      {/* Gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent" />

      {/* Always-visible dot strip */}
      {images.length > 1 && (
        <div
          className="absolute bottom-3 left-1/2 -translate-x-1/2 z-10
                        flex items-center gap-1.5 px-3 py-1.5
                        bg-zinc-950/70 backdrop-blur-sm rounded-full border border-zinc-700/50"
        >
          {images.map((_, i) => (
            <button
              key={i}
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setCurrent(i);
              }}
              aria-label={`Image ${i + 1}`}
              className={`rounded-full transition-all duration-300 ${
                i === current
                  ? "w-5 h-1.5 bg-blue-400"
                  : "w-1.5 h-1.5 bg-zinc-500 hover:bg-zinc-300"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// HERO
// ─────────────────────────────────────────────────────────────────────────────

function Hero() {
  return (
    <section className="relative pt-28 pb-20 bg-zinc-950 overflow-hidden">
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />
      <div className="absolute right-8 top-16 text-[180px] font-black text-zinc-900 select-none leading-none hidden xl:block">
        Life
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-zinc-400 hover:text-blue-400 transition-colors text-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Portfolio
          </Link>
        </motion.div>

        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <SectionLabel>The Person Behind the Professional</SectionLabel>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-7xl font-black text-white leading-none mb-6 tracking-tight"
          >
            Hobbies &<br />
            <span className="text-blue-400">Interests</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="text-zinc-400 text-lg md:text-xl leading-relaxed max-w-xl"
          >
            A life well-lived extends beyond the boardroom. Here's what fuels my
            curiosity, sharpens my thinking, and keeps me grounded.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-px mt-16 border border-zinc-800 rounded-2xl overflow-hidden"
        >
          {LIFE_STATS.map((s) => (
            <div
              key={s.label}
              className="bg-zinc-900 px-6 py-5 flex flex-col gap-1 hover:bg-zinc-800/60 transition-colors"
            >
              <s.icon className="w-5 h-5 text-blue-400 mb-1" />
              <span className="text-2xl font-black text-white">{s.value}</span>
              <span className="text-xs text-zinc-500">{s.label}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// FEATURED HOBBY — uses ImageCarousel, animated key swap on hobby change
// ─────────────────────────────────────────────────────────────────────────────

function FeaturedHobby({
  hobby,
  sectionRef,
}: {
  hobby: HobbyType;
  sectionRef?: React.RefObject<HTMLElement>;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section
      ref={(el) => {
        (ref as React.MutableRefObject<HTMLElement | null>).current = el;
        if (sectionRef)
          (sectionRef as React.MutableRefObject<HTMLElement | null>).current =
            el;
      }}
      className="py-20 bg-zinc-950"
    >
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-10"
        >
          <SectionLabel>Featured Hobby</SectionLabel>
          <div className="flex items-center gap-3">
            <SectionHeading>{hobby.title}</SectionHeading>
            <span
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full
                             bg-blue-600/15 border border-blue-600/30 text-blue-400 text-xs font-medium"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
              Live Preview
            </span>
          </div>
          <p className="mt-2 text-zinc-500 text-sm">
            Click any card below to spotlight it here.
          </p>
        </motion.div>

        {/* Animated key swap — fades the whole block when hobby changes */}
        <AnimatePresence mode="wait">
          <motion.div
            key={hobby.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="grid lg:grid-cols-5 gap-0 rounded-2xl overflow-hidden border border-zinc-800"
          >
            {/* Image carousel — 3 cols */}
            <div className="lg:col-span-3 relative h-72 lg:h-auto min-h-[320px]">
              <ImageCarousel images={hobby.images} title={hobby.title} />
              {/* Tag badge */}
              <div className="absolute top-4 left-4 z-20">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-600/20 text-blue-400 border border-blue-600/30">
                  {hobby.tag}
                </span>
              </div>
            </div>

            {/* Content — 2 cols */}
            <div className="lg:col-span-2 bg-zinc-900 p-8 flex flex-col justify-between">
              <div className="space-y-5">
                <p className="text-zinc-300 leading-relaxed text-sm">
                  {hobby.description}
                </p>
                <p className="text-zinc-500 leading-relaxed text-sm">
                  {hobby.detail}
                </p>
              </div>

              {/* Mini stats */}
              <div className="grid grid-cols-3 gap-px mt-8 border border-zinc-800 rounded-xl overflow-hidden">
                {hobby.stats.map((s) => (
                  <div
                    key={s.label}
                    className="bg-zinc-950 px-3 py-4 text-center"
                  >
                    <div className="text-lg font-bold text-blue-400">
                      {s.value}
                    </div>
                    <div className="text-xs text-zinc-500 mt-0.5">
                      {s.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// HOBBY CARD — with ImageCarousel + click-to-feature overlay
// ─────────────────────────────────────────────────────────────────────────────

function HobbyCard({
  hobby,
  index,
  isInView,
  onSelect,
}: {
  hobby: HobbyType;
  index: number;
  isInView: boolean;
  onSelect: (h: HobbyType) => void;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: 0.05 + index * 0.08 }}
      onClick={() => onSelect(hobby)}
      className="group flex flex-col bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden
                 hover:border-blue-600/50 transition-all duration-300 cursor-pointer
                 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/30"
    >
      {/* ── Image carousel — top ── */}
      <div className="relative h-52 flex-shrink-0">
        <ImageCarousel images={hobby.images} title={hobby.title} />

        {/* Tag badge — top left */}
        <div className="absolute top-3 left-3 z-20">
          <span
            className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold
                           bg-blue-600/20 text-blue-400 border border-blue-600/30"
          >
            {hobby.tag}
          </span>
        </div>

        {/* "Spotlight this" hover overlay */}
        <div
          className="absolute inset-0 z-10 flex items-center justify-center
                        bg-zinc-950/0 group-hover:bg-zinc-950/40 transition-colors duration-300"
        >
          <div
            className="flex items-center gap-2 px-4 py-2 rounded-full
                          bg-blue-600/0 group-hover:bg-blue-600
                          border border-transparent group-hover:border-blue-500
                          opacity-0 group-hover:opacity-100
                          scale-90 group-hover:scale-100
                          transition-all duration-300"
          >
            <Sparkles className="w-3.5 h-3.5 text-white" />
            <span className="text-white text-xs font-semibold">
              Spotlight this hobby
            </span>
          </div>
        </div>
      </div>

      {/* ── Content body — below image ── */}
      <div className="flex flex-col flex-1 p-6 gap-4">
        {/* Subtitle + stat row */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-zinc-500">
          <span className="flex items-center gap-1">
            <hobby.icon className="w-3 h-3 text-blue-400" />
            {hobby.subtitle}
          </span>
          <span className="flex items-center gap-1">
            <BarChart2 className="w-3 h-3 text-blue-400" />
            {hobby.stat}
          </span>
        </div>

        {/* Title */}
        <h3
          className="text-base font-bold text-white leading-snug
                       group-hover:text-blue-200 transition-colors duration-300"
        >
          {hobby.title}
        </h3>

        {/* Description */}
        <p className="text-zinc-400 text-sm leading-relaxed line-clamp-3 flex-1">
          {hobby.description}
        </p>

        <div className="w-full h-px bg-zinc-800" />

        {/* Stats pills */}
        <div className="flex flex-wrap gap-1.5">
          {hobby.stats.map((s) => (
            <span
              key={s.label}
              className="px-2 py-0.5 text-xs rounded bg-zinc-800 text-zinc-500 border border-zinc-700"
            >
              {s.label}:{" "}
              <span className="text-zinc-300 font-medium">{s.value}</span>
            </span>
          ))}
        </div>
      </div>
    </motion.article>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// HOBBY GRID — excludes the featured hobby
// ─────────────────────────────────────────────────────────────────────────────

function HobbyGrid({
  selectedId,
  onSelect,
}: {
  selectedId: number;
  onSelect: (h: HobbyType) => void;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  const filtered = HOBBY_CARDS.filter((h) => h.id !== selectedId);

  return (
    <section ref={ref} className="py-10 bg-zinc-950">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-10"
        >
          <SectionLabel>All Hobbies</SectionLabel>
          <div className="flex items-end justify-between gap-4 flex-wrap">
            <SectionHeading>What I Do When I'm Not Working</SectionHeading>
            <p className="text-xs text-zinc-600 italic pb-1">
              Currently spotlighted hobby is hidden from this list
            </p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 auto-rows-auto">
          <AnimatePresence mode="popLayout">
            {filtered.length > 0 ? (
              filtered.map((hobby, i) => (
                <HobbyCard
                  key={hobby.id}
                  hobby={hobby}
                  index={i}
                  isInView={isInView}
                  onSelect={onSelect}
                />
              ))
            ) : (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="col-span-full py-16 text-center text-zinc-600 text-sm"
              >
                All hobbies are currently featured.
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// INTERESTS
// ─────────────────────────────────────────────────────────────────────────────

function Interests() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section
      ref={ref}
      className="py-20 bg-zinc-900/50 border-y border-zinc-800"
    >
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <SectionLabel>Curiosities</SectionLabel>
          <SectionHeading>Areas That Fascinate Me</SectionHeading>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-3 max-w-3xl mx-auto">
          {INTERESTS.map((interest, i) => (
            <motion.div
              key={interest.label}
              initial={{ opacity: 0, scale: 0.85 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.4, delay: 0.1 + i * 0.05 }}
              className="inline-flex items-center gap-2 px-4 py-2.5
                         bg-zinc-900 border border-zinc-800 rounded-full
                         hover:border-blue-600/50 hover:bg-zinc-800
                         transition-colors duration-200 cursor-default"
            >
              <interest.icon className="w-3.5 h-3.5 text-blue-400" />
              <span className="text-sm text-zinc-300 font-medium">
                {interest.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// READING LIST — book-spine shelf
// ─────────────────────────────────────────────────────────────────────────────

function ReadingList() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section ref={ref} className="py-20 bg-zinc-950">
      <div className="container mx-auto px-4 lg:px-8">
        {/* ── Two-column layout: left = text, right = shelf ── */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* ── LEFT — label, heading, description, quote ── */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="flex flex-col gap-8"
          >
            {/* Label + heading + body */}
            <div>
              <SectionLabel>Currently Reading</SectionLabel>
              <SectionHeading className="mb-4">
                Books That Shape
                <br />
                My Thinking
              </SectionHeading>
              <p className="text-zinc-400 leading-relaxed text-sm">
                My reading list sits at the intersection of philosophy,
                strategy, and systems thinking — the same lens I apply to agile
                leadership and organisational transformation.
              </p>
            </div>

            {/* Divider */}
            <div className="w-12 h-px bg-zinc-800" />

            {/* Quote */}
            <div className="pl-5 border-l-2 border-blue-600">
              <p className="text-zinc-300 italic text-sm leading-relaxed">
                "The impediment to action advances action. What stands in the
                way becomes the way."
              </p>
              <p className="text-zinc-500 text-xs mt-2">— Marcus Aurelius</p>
            </div>

            {/* Footnote */}
            <p className="text-xs text-zinc-600">
              200+ books read · shelf shows current favourites
            </p>
          </motion.div>

          {/* ── RIGHT — stacked book cards ── */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="flex flex-col gap-3"
          >
            {READING_LIST.map((book, i) => {
              const pal = BOOK_PALETTE[i % BOOK_PALETTE.length];
              return (
                <motion.div
                  key={book.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.25 + i * 0.08 }}
                  className={`group relative flex items-center gap-5 px-5 py-4 rounded-2xl
                           border ${pal.bg} ${pal.border}
                           hover:brightness-110
                           transition-all duration-300 cursor-default overflow-hidden`}
                >
                  {/* Left accent bar */}
                  <div
                    className={`absolute left-0 top-0 bottom-0 w-1 ${pal.accent} opacity-60 group-hover:opacity-100 transition-opacity duration-300`}
                  />

                  {/* Book number */}
                  <span
                    className={`text-sm font-black w-6 shrink-0 tabular-nums ${pal.num}`}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>

                  {/* Title + author */}
                  <div className="flex-1 min-w-0">
                    <h4
                      className="text-base font-bold text-white leading-snug
                                 group-hover:text-white transition-colors duration-300"
                    >
                      {book.title}
                    </h4>
                    <p className="text-sm text-zinc-400 mt-0.5">
                      {book.author}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// PHILOSOPHY
// ─────────────────────────────────────────────────────────────────────────────

function Philosophy() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });

  return (
    <section
      ref={ref}
      className="py-24 bg-zinc-900/40 border-t border-zinc-800"
    >
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mx-auto text-center"
        >
          <div className="w-12 h-px bg-blue-600 mx-auto mb-8" />
          <p className="text-2xl md:text-3xl font-light text-zinc-200 leading-relaxed tracking-wide">
            "Every summit teaches patience. Every lens teaches presence. Every
            mile teaches grit. I bring all three into the work I do."
          </p>
          <p className="mt-6 text-zinc-500 text-sm tracking-widest uppercase">
            — Vijay Wade
          </p>
          <div className="w-12 h-px bg-blue-600 mx-auto mt-8" />
        </motion.div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// PAGE
// ─────────────────────────────────────────────────────────────────────────────

export function HobbiesPage() {
  const defaultHobby = HOBBY_CARDS.find((h) => h.featured) ?? HOBBY_CARDS[0];
  const [selectedHobby, setSelectedHobby] = useState<HobbyType>(defaultHobby);
  const featuredRef = useRef<HTMLElement>(null);

  function handleSelect(hobby: HobbyType) {
    setSelectedHobby(hobby);
    featuredRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <main className="min-h-screen bg-zinc-950">
      <Hero />
      <FeaturedHobby hobby={selectedHobby} sectionRef={featuredRef} />
      <HobbyGrid selectedId={selectedHobby.id} onSelect={handleSelect} />
      <Interests />
      <ReadingList />
      <Philosophy />
    </main>
  );
}
