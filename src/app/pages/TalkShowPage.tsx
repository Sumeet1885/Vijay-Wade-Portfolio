"use client";

import { motion, useInView, AnimatePresence } from "motion/react";
import { useRef, useState } from "react";
import React from "react";
import {
  ArrowLeft,
  Mic,
  Globe,
  Users,
  Calendar,
  Star,
  MapPin,
  Tag,
  Trophy,
  Medal,
  BadgeCheck,
  Presentation,
  Radio,
  LayoutGrid,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { Link } from "react-router";

// ─────────────────────────────────────────────────────────────────────────────
// TYPES
// ─────────────────────────────────────────────────────────────────────────────

type TalkCategory = "All" | "Keynote" | "Panel" | "Workshop" | "Podcast";

interface Talk {
  id: number;
  organization: string;
  location: string;
  purpose: string;
  category: TalkCategory;
  date: string;
  year: number;
  summary: string;
  images: string[];
  tags: string[];
  attendees: string;
  featured?: boolean;
}

interface Award {
  title: string;
  organization: string;
  year: string;
  description: string;
  icon: React.ElementType;
  tier: "gold" | "silver" | "recognition";
  image: string;
}

// ─────────────────────────────────────────────────────────────────────────────
// DATA
// ─────────────────────────────────────────────────────────────────────────────

const HERO_STATS = [
  { value: "60+", label: "Talks Delivered", icon: Mic },
  { value: "22", label: "Countries", icon: Globe },
  { value: "50K+", label: "Total Attendees", icon: Users },
  { value: "15", label: "Years Speaking", icon: Calendar },
];

const TALKS: Talk[] = [
  {
    id: 1,
    organization: "World Agile Summit — Dubai",
    location: "Dubai, UAE",
    purpose: "Keynote: The Future of Agile in the Age of AI",
    category: "Keynote",
    date: "March 2024",
    year: 2024,
    summary:
      "Delivered the opening keynote to 2,400+ global agile practitioners exploring how generative AI is reshaping product ownership, sprint planning, and the very definition of 'done' in modern software delivery.",
    images: [
      "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=900&q=85",
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=900&q=85",
      "https://images.unsplash.com/photo-1591115765373-5207764f72e7?w=900&q=85",
    ],
    tags: ["AI", "Agile", "Product Ownership"],
    attendees: "2,400+",
    featured: true,
  },
  {
    id: 2,
    organization: "Scrum Alliance Global Gathering",
    location: "Austin, TX, USA",
    purpose: "Panel: Scaling Scrum Across Fortune 500 Enterprises",
    category: "Panel",
    date: "October 2023",
    year: 2023,
    summary:
      "Panellist alongside four global CTOs discussing real-world challenges and breakthroughs in scaling Scrum beyond 500-person organisations, sharing case studies from three continents.",
    images: [
      "https://images.unsplash.com/photo-1560523159-4a9692d222ef?w=900&q=85",
      "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=900&q=85",
    ],
    tags: ["Scrum", "Enterprise", "Scaling"],
    attendees: "1,800+",
  },
  {
    id: 3,
    organization: "PMI EMEA Congress",
    location: "Amsterdam, Netherlands",
    purpose: "Workshop: Agile Transformation Roadmapping",
    category: "Workshop",
    date: "June 2023",
    year: 2023,
    summary:
      "Led a hands-on full-day workshop guiding 120 senior project managers through a proprietary transformation roadmapping framework — producing live artefacts organisations could implement immediately.",
    images: [
      "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=900&q=85",
      "https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=900&q=85",
    ],
    tags: ["PMI", "Transformation", "Workshop"],
    attendees: "120",
  },
  {
    id: 4,
    organization: "The Agile Leaders Podcast",
    location: "Remote / Global",
    purpose: "Episode: Human-Centred Leadership in Distributed Teams",
    category: "Podcast",
    date: "February 2024",
    year: 2024,
    summary:
      "Featured guest on one of the top-ranked agile podcasts globally, discussing empathy-led leadership, asynchronous collaboration, and how remote-first thinking shapes better products.",
    images: [
      "https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=900&q=85",
      "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=900&q=85",
    ],
    tags: ["Leadership", "Remote", "Podcast"],
    attendees: "85K listeners",
  },
  {
    id: 5,
    organization: "ICAgile Conference",
    location: "London, UK",
    purpose: "Keynote: From Agile Adoption to Agile Mastery",
    category: "Keynote",
    date: "September 2022",
    year: 2022,
    summary:
      "Challenged 1,000+ practitioners to move beyond surface-level agile adoption and toward genuine organisational agility — presenting a five-stage maturity model developed across 12 years of consulting.",
    images: [
      "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=900&q=85",
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=900&q=85",
    ],
    tags: ["ICAgile", "Maturity", "Culture"],
    attendees: "1,000+",
  },
  {
    id: 6,
    organization: "Lean Agile Scotland",
    location: "Edinburgh, Scotland",
    purpose: "Panel: Product Thinking Beyond the Backlog",
    category: "Panel",
    date: "August 2022",
    year: 2022,
    summary:
      "Joined an expert panel exploring how modern product teams can move beyond backlog management to embrace outcome-driven thinking and continuous discovery practices.",
    images: [
      "https://images.unsplash.com/photo-1559223607-a43c990c692c?w=900&q=85",
      "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=900&q=85",
    ],
    tags: ["Product", "Lean", "Discovery"],
    attendees: "600+",
  },
];

const AWARDS: Award[] = [
  {
    title: "Global Agile Influencer of the Year",
    organization: "World Agile Summit",
    year: "2024",
    description:
      "Recognised as one of the top 10 most influential voices in global agile practice — voted by a community of 50,000+ practitioners worldwide.",
    icon: Trophy,
    tier: "gold",
    image:
      "https://images.unsplash.com/photo-1567427017947-545c5f8d16ad?w=800&q=80",
  },
  {
    title: "Excellence in Leadership Education",
    organization: "Scrum Alliance",
    year: "2023",
    description:
      "Awarded for outstanding contribution to practitioner education, curriculum design, and advancing the global agile teaching community.",
    icon: Medal,
    tier: "gold",
    image:
      "https://images.unsplash.com/photo-1650240852447-46505dba4726?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    title: "Outstanding Keynote Speaker",
    organization: "PMI EMEA Congress",
    year: "2023",
    description:
      "Selected by delegates as the highest-rated speaker at the 2023 EMEA Congress, with a 4.9/5 satisfaction score across 800+ respondents.",
    icon: Star,
    tier: "silver",
    image:
      "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=800&q=80",
  },
  {
    title: "Thought Leader Recognition",
    organization: "ICAgile",
    year: "2022",
    description:
      "Formally recognised by ICAgile's board for advancing agile maturity research and contributing a measurable framework adopted by enterprise teams globally.",
    icon: BadgeCheck,
    tier: "recognition",
    image:
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80",
  },
];

const CATEGORY_TABS: { label: TalkCategory; icon: React.ElementType }[] = [
  { label: "All", icon: LayoutGrid },
  { label: "Keynote", icon: Presentation },
  { label: "Panel", icon: Users },
  { label: "Workshop", icon: Tag },
  { label: "Podcast", icon: Radio },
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

function CategoryBadge({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-600/20 text-blue-400 border border-blue-600/30">
      {label}
    </span>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// IMAGE CAROUSEL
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

      <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent" />

      {images.length > 1 && (
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-10 flex items-center gap-1.5 px-3 py-1.5 bg-zinc-950/70 backdrop-blur-sm rounded-full border border-zinc-700/50">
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
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.15) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />
      <div className="absolute right-6 top-14 text-[160px] font-black text-zinc-900 select-none leading-none hidden xl:block tracking-tighter">
        Stage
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
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <SectionLabel>Global Voice · Agile & AI Leadership</SectionLabel>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-7xl font-black text-white leading-none mb-6 tracking-tight"
          >
            Talk Shows &<br />
            <span className="text-blue-400">Engagements</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="text-zinc-400 text-lg md:text-xl leading-relaxed max-w-2xl"
          >
            From keynote stages to podcast studios — sharing hard-earned
            insights on agile mastery, AI integration, and transformational
            leadership with practitioners across six continents.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-px mt-16 border border-zinc-800 rounded-2xl overflow-hidden"
        >
          {HERO_STATS.map((s) => (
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
// FEATURED TALK — accepts sectionRef for scroll targeting
// ─────────────────────────────────────────────────────────────────────────────

function FeaturedTalk({
  talk,
  sectionRef,
}: {
  talk: Talk;
  sectionRef?: React.RefObject<HTMLElement>;
}) {
  const inViewRef = useRef<HTMLElement>(null);
  const isInView = useInView(inViewRef, { once: true, amount: 0.2 });

  // Merge inViewRef + sectionRef into the same <section> element
  const setRef = (el: HTMLElement | null) => {
    (inViewRef as React.MutableRefObject<HTMLElement | null>).current = el;
    if (sectionRef) {
      (sectionRef as React.MutableRefObject<HTMLElement | null>).current = el;
    }
  };

  return (
    <section ref={setRef} className="py-20 bg-zinc-950">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-10"
        >
          <SectionLabel>Featured Engagement</SectionLabel>
          <div className="flex items-center gap-3">
            <SectionHeading>Spotlight Talk</SectionHeading>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-blue-600/15 border border-blue-600/30 text-blue-400 text-xs font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
              Live Preview
            </span>
          </div>
          <p className="mt-2 text-zinc-500 text-sm">
            Click any card below to feature it here.
          </p>
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.div
            key={talk.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="grid lg:grid-cols-5 rounded-2xl overflow-hidden border border-zinc-800"
          >
            {/* Image — 3 cols */}
            <div className="lg:col-span-3 relative h-72 lg:h-auto min-h-[360px]">
              <ImageCarousel images={talk.images} title={talk.purpose} />
              <div className="absolute top-4 left-4 z-20">
                <CategoryBadge label={talk.category} />
              </div>
            </div>

            {/* Content — 2 cols */}
            <div className="lg:col-span-2 bg-zinc-900 p-8 flex flex-col justify-between gap-6">
              <div>
                <div className="flex flex-wrap items-center gap-3 mb-4 text-xs text-zinc-500">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-blue-400" />
                    {talk.location}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3 text-blue-400" />
                    {talk.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <Users className="w-3 h-3 text-blue-400" />
                    {talk.attendees}
                  </span>
                </div>
                <p className="text-xs font-semibold text-blue-400 uppercase tracking-widest mb-2">
                  {talk.organization}
                </p>
                <h3 className="text-xl font-bold text-white leading-snug mb-4">
                  {talk.purpose}
                </h3>
                <p className="text-zinc-400 text-sm leading-relaxed">
                  {talk.summary}
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {talk.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 text-xs rounded-md bg-zinc-800 text-zinc-400 border border-zinc-700"
                  >
                    #{tag}
                  </span>
                ))}
              </div>

              <div className="pt-4 border-t border-zinc-800">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-2xl font-black text-white">
                      {talk.attendees}
                    </div>
                    <div className="text-xs text-zinc-500">Attendees</div>
                  </div>
                  <div className="w-px h-10 bg-zinc-800" />
                  <div>
                    <div className="text-2xl font-black text-white">
                      {talk.year}
                    </div>
                    <div className="text-xs text-zinc-500">Year</div>
                  </div>
                  <div className="w-px h-10 bg-zinc-800" />
                  <div>
                    <div className="text-2xl font-black text-white">
                      {talk.category}
                    </div>
                    <div className="text-xs text-zinc-500">Type</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// TALK CARD
// ─────────────────────────────────────────────────────────────────────────────

function TalkCard({
  talk,
  index,
  isInView,
  onSelect,
}: {
  talk: Talk;
  index: number;
  isInView: boolean;
  onSelect: (talk: Talk) => void;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: 0.05 + index * 0.08 }}
      onClick={() => onSelect(talk)}
      className="group flex flex-col bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden
                 hover:border-blue-600/50 transition-all duration-300 cursor-pointer
                 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/30"
    >
      <div className="relative h-52 flex-shrink-0">
        <ImageCarousel images={talk.images} title={talk.purpose} />
        <div className="absolute top-3 left-3 z-20">
          <CategoryBadge label={talk.category} />
        </div>

        {/* "Feature this" hover overlay */}
        <div className="absolute inset-0 z-10 flex items-center justify-center bg-zinc-950/0 group-hover:bg-zinc-950/40 transition-colors duration-300">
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
              Feature this talk
            </span>
          </div>
        </div>
      </div>

      <div className="flex flex-col flex-1 p-6 gap-4">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-zinc-500">
          <span className="flex items-center gap-1">
            <MapPin className="w-3 h-3 text-blue-400" />
            {talk.location}
          </span>
          <span className="flex items-center gap-1">
            <Calendar className="w-3 h-3 text-blue-400" />
            {talk.date}
          </span>
          <span className="flex items-center gap-1">
            <Users className="w-3 h-3 text-blue-400" />
            {talk.attendees}
          </span>
        </div>
        <p className="text-xs font-semibold text-blue-400 uppercase tracking-widest leading-none">
          {talk.organization}
        </p>
        <h3 className="text-base font-bold text-white leading-snug group-hover:text-blue-200 transition-colors duration-300">
          {talk.purpose}
        </h3>
        <p className="text-zinc-400 text-sm leading-relaxed line-clamp-3 flex-1">
          {talk.summary}
        </p>
        <div className="w-full h-px bg-zinc-800" />
        <div className="flex flex-wrap gap-1.5">
          {talk.tags.map((tag) => (
            <span
              key={tag}
              className="px-2 py-0.5 text-xs rounded bg-zinc-800 text-zinc-500 border border-zinc-700"
            >
              #{tag}
            </span>
          ))}
        </div>
      </div>
    </motion.article>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// TALK GRID — excludes the currently featured talk
// ─────────────────────────────────────────────────────────────────────────────

function TalkGrid({
  selectedId,
  onSelect,
}: {
  selectedId: number;
  onSelect: (talk: Talk) => void;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });
  const [active, setActive] = useState<TalkCategory>("All");

  const filtered = TALKS.filter((t) => t.id !== selectedId).filter(
    (t) => active === "All" || t.category === active,
  );

  return (
    <section ref={ref} className="py-10 pb-20 bg-zinc-950">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-10"
        >
          <SectionLabel>All Engagements</SectionLabel>
          <div className="flex items-end justify-between gap-4 flex-wrap mb-8">
            <SectionHeading>Every Stage. Every Voice.</SectionHeading>
            <p className="text-xs text-zinc-600 italic pb-1">
              Currently featured talk is hidden from this list
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORY_TABS.map(({ label, icon: Icon }) => (
              <button
                key={label}
                onClick={() => setActive(label)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium border transition-colors duration-200 ${
                  active === label
                    ? "bg-blue-600 border-blue-600 text-white"
                    : "bg-zinc-900 border-zinc-800 text-zinc-400 hover:border-blue-600/40 hover:text-zinc-200"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {label}
              </button>
            ))}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          <AnimatePresence mode="popLayout">
            {filtered.length > 0 ? (
              filtered.map((talk, i) => (
                <TalkCard
                  key={talk.id}
                  talk={talk}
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
                No other talks in this category.
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// AWARDS
// ─────────────────────────────────────────────────────────────────────────────

const TIER_STYLES = {
  gold: {
    border: "border-yellow-500/40",
    icon: "text-yellow-400",
    iconBg: "bg-yellow-500/15",
    bar: "bg-yellow-500",
    label: "Gold",
  },
  silver: {
    border: "border-zinc-400/30",
    icon: "text-zinc-300",
    iconBg: "bg-zinc-400/15",
    bar: "bg-zinc-400",
    label: "Silver",
  },
  recognition: {
    border: "border-blue-500/30",
    icon: "text-blue-400",
    iconBg: "bg-blue-500/15",
    bar: "bg-blue-500",
    label: "Recognition",
  },
};

function AwardCard({
  award,
  index,
  isInView,
}: {
  award: Award;
  index: number;
  isInView: boolean;
}) {
  const style = TIER_STYLES[award.tier];

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: 0.1 + index * 0.1 }}
      className="group relative"
    >
      <div
        className={`relative w-full overflow-hidden rounded-2xl border ${style.border} cursor-default`}
        style={{ aspectRatio: "9 / 14" }}
      >
        <img
          src={award.image}
          alt={award.title}
          className="absolute inset-0 w-full h-full object-cover object-center
                     transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-zinc-950/95 via-zinc-950/50 to-transparent" />
        <div className={`absolute top-0 inset-x-0 h-0.5 ${style.bar}`} />
        <div className="absolute inset-x-0 bottom-0 px-4 pb-4">
          <p className="text-xs text-zinc-400 mb-0.5">
            {award.organization} · {award.year}
          </p>
          <h3 className="text-sm font-bold text-white leading-snug group-hover:text-blue-300 transition-colors duration-300">
            {award.title}
          </h3>
        </div>
      </div>
    </motion.div>
  );
}

function AwardsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.15 });

  return (
    <section ref={ref} className="py-20 bg-zinc-950">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-12"
        >
          <SectionLabel>Prizes & Achievements</SectionLabel>
          <SectionHeading>Awards & Recognition</SectionHeading>
          <p className="mt-3 text-zinc-400 max-w-xl text-sm leading-relaxed">
            Formal acknowledgements from the world's leading professional
            organisations in agile, project management, and technology
            leadership.
          </p>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-5">
          {AWARDS.map((award, i) => (
            <AwardCard
              key={award.title}
              award={award}
              index={i}
              isInView={isInView}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// INVITE CTA
// ─────────────────────────────────────────────────────────────────────────────

function InviteCTA() {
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
          <SectionLabel>Book a Speaker</SectionLabel>
          <h2 className="text-4xl md:text-5xl font-black text-white leading-tight mb-6">
            Bring This Voice to
            <br />
            <span className="text-blue-400">Your Next Event</span>
          </h2>
          <p className="text-zinc-400 text-lg leading-relaxed mb-10">
            Whether you're organising a global conference, a leadership retreat,
            or an intimate executive panel — I bring practitioner depth,
            real-world case studies, and high-energy delivery that leaves
            audiences equipped to act.
          </p>
          <Link
            to="/#contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-blue-600 hover:bg-blue-500
                       text-white font-semibold rounded-full transition-colors duration-200"
          >
            Get in Touch
            <ArrowRight className="w-4 h-4" />
          </Link>
          <div className="w-12 h-px bg-blue-600 mx-auto mt-10" />
        </motion.div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// PAGE
// ─────────────────────────────────────────────────────────────────────────────

export function TalkShowsPage() {
  const defaultTalk = TALKS.find((t) => t.featured) ?? TALKS[0];
  const [selectedTalk, setSelectedTalk] = useState<Talk>(defaultTalk);
  const featuredRef = useRef<HTMLElement>(null);

  function handleSelect(talk: Talk) {
    setSelectedTalk(talk);
    featuredRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <main className="min-h-screen bg-zinc-950">
      <Hero />
      <FeaturedTalk talk={selectedTalk} sectionRef={featuredRef} />
      <TalkGrid selectedId={selectedTalk.id} onSelect={handleSelect} />
      <AwardsSection />
      <InviteCTA />
    </main>
  );
}
