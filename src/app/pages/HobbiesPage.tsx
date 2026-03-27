import { motion, useInView, AnimatePresence } from "motion/react";
import { useAnimationControls } from "framer-motion";
import { useRef, useState, useEffect } from "react";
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
  BarChart2
} from "lucide-react";
import React from "react";
import { useNavigate } from "react-router";
import { Images } from "../../assets/image";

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
  images: string[];
  featured?: boolean;
  size?: "wide" | "tall";
};

interface Book {
  title: string;
  author: string;
  image: string;
}

interface ScrollingColumnProps {
  items: Book[];
  duration: number;
  reverse?: boolean;
}

export const HOBBY_CARDS: HobbyType[] = [
  {
    id: 1,
    icon: Mountain,
    tag: "Weekend Adventure",
    title: "Sahyadri Treks Around Pune",
    subtitle: "Western Ghats",
    stat: "1,400m",
    description:
      "Exploring the Sahyadri mountains around Pune is my favourite way to disconnect and recharge. From historic forts to misty monsoon trails, each trek offers a mix of nature, history, and challenge that keeps the adventure alive.",
    detail:
      "Trekking across forts like Rajgad, Torna, Sinhagad, and Lohagad has shown me that the journey matters as much as the destination. Early morning climbs, breathtaking valley views, and the rich Maratha history make every trek unforgettable.",
    stats: [
      { label: "Highest Fort Climbed", value: "Rajgad – 1,376m" },
      { label: "Longest Trek", value: "Rajgad to Torna Trail" },
      { label: "Next Goal", value: "Harishchandragad" },
    ],
    images: [
      "https://images.pexels.com/photos/5118522/pexels-photo-5118522.jpeg",
      "https://images.pexels.com/photos/35919548/pexels-photo-35919548.jpeg",
      "https://images.pexels.com/photos/1631665/pexels-photo-1631665.jpeg",
    ],
    featured: true,
  },
  {
    id: 2,
    icon: Camera,
    tag: "City Heritage",
    title: "Pune Monuments & Heritage Photography",
    subtitle: "Forts & Historic Landmarks",
    stat: "2K+ Shots",
    description:
      "Exploring Pune through its historic monuments and architectural landmarks. From ancient forts to cultural icons, capturing the essence of the city's heritage through photography.",
    detail:
      "Walking through places like Shaniwar Wada, Aga Khan Palace, and Sinhagad Fort gives a glimpse into Pune's rich Maratha history. Through my lens, I try to capture the timeless architecture, intricate details, and stories preserved in these historic sites.",
    stats: [
      { label: "Photos Captured", value: "2K+" },
      { label: "Monuments Covered", value: "10+" },
      { label: "Primary Style", value: "Heritage & Architecture" },
    ],
    images: [Images.Hobbies.Photography.A, Images.Hobbies.Photography.B],
  },
  {
    id: 3,
    icon: Timer,
    tag: "City Marathon",
    title: "Mumbai Marathon Running",
    subtitle: "Road Running",
    stat: "Nerul Marathon",
    description:
      "Participating in marathon events across Mumbai is both a physical and mental challenge. Running through the city’s streets alongside thousands of runners creates an incredible atmosphere of energy, endurance, and determination.",
    detail:
      "Events like the Mumbai International Marathon and local city runs push runners to test their limits while celebrating community fitness. Training on Mumbai’s roads and parks builds discipline, stamina, and the motivation to keep improving every race.",
    stats: [
      { label: "Event", value: "wakad Marathon" },
      { label: "Race Distance", value: "42.2 km" },
      { label: "Training Routes", value: "Mumbai City Roads" },
    ],
    images: [
      Images.Hobbies.Marathon.A,
      Images.Hobbies.Marathon.B,
      Images.Hobbies.Marathon.C,
    ],
  },
  {
    id: 4,
    icon: BookOpen,
    tag: "Continuous Learning",
    title: "Reading & Thought Leadership",
    subtitle: "AI, Strategy & Leadership",
    stat: "200+ Books",
    description:
      "Reading fuels my curiosity and shapes the way I think about technology, leadership, and innovation. From artificial intelligence to business strategy, books help me stay ahead in an ever-evolving digital world.",
    detail:
      "As a founder and product leader, continuous learning is essential. I regularly explore books on AI, entrepreneurship, management, and philosophy to refine my thinking and build better systems, products, and organisations.",
    stats: [
      { label: "Books Read", value: "200+" },
      { label: "Favorite Topics", value: "AI & Leadership" },
      { label: "Current Focus", value: "Innovation & Strategy" },
    ],
    images: [
      "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=900&q=85",
      "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=900&q=85",
      "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=900&q=85",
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
  {
    title: "On My Terms: From the Grassroots to the Corridors of Power",
    author: "Sharad Pawar",
    image: "https://covers.openlibrary.org/b/isbn/9789385755392-L.jpg",
  },
  {
    title: "Tribal Leadership",
    author: "Dave Logan",
    image: "https://covers.openlibrary.org/b/isbn/9780061251320-L.jpg",
  },
  {
    title: "The Power of Your Subconscious Mind",
    author: "Joseph Murphy",
    image: "https://covers.openlibrary.org/b/isbn/9789353338459-L.jpg",
  },
  {
    title: "Maverick",
    author: "Ricardo Semler",
    image: "https://covers.openlibrary.org/b/isbn/9780446670555-L.jpg",
  },
  {
    title: "The Biology of Belief",
    author: "Bruce H. Lipton",
    image: "https://covers.openlibrary.org/b/isbn/9781401923112-L.jpg",
  },
  {
    title: "The Psychology of Money",
    author: "Morgan Housel",
    image: "https://covers.openlibrary.org/b/isbn/9780857197689-L.jpg",
  },
  {
    title: "Scrum: The Art of Doing Twice the Work in Half the Time",
    author: "Jeff Sutherland",
    image: "https://covers.openlibrary.org/b/isbn/9780385346450-L.jpg",
  },
  {
    title: "CHANGE",
    author: "John P. Kotter",
    image: "https://covers.openlibrary.org/b/isbn/9781422186435-L.jpg",
  },
  {
    title: "The Lean Machine",
    author: "Dantar P. Oosterwal",
    image: "https://covers.openlibrary.org/b/isbn/9780814434321-L.jpg",
  },
  {
    title: "The Lean Machine",
    author: "Dantar P. Oosterwal",
    image: "https://m.media-amazon.com/images/I/81T-wCZqvYL._SY425_.jpg",
  },
  {
    title: "CHANGE",
    author: "John P. Kotter",
    image:
      "https://www.porchlightbooks.com/cdn/shop/files/9781119815846.jpg?v=1729553896&width=720",
  },
  {
    title: "The Google Story",
    author: "David A. Vise",
    image: "https://covers.openlibrary.org/b/isbn/9780553804577-L.jpg",
  },
  {
    title: "The Z Factor",
    author: "Subhash Chandra, Pranjal Sharma",
    image: "https://covers.openlibrary.org/b/isbn/9789351951209-L.jpg",
  },
  {
    title: "What Happened",
    author: "Hillary Rodham Clinton",
    image: "https://covers.openlibrary.org/b/isbn/9781501175565-L.jpg",
  },
  {
    title:
      "Accelerate: The Science of Lean Software and DevOps - Building and Scaling High Performing Technology Organizations",
    author: "Nicole Forsgren, Jez Humble, Gene Kim",
    image: "https://covers.openlibrary.org/b/isbn/9781942788331-L.jpg",
  },
];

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
          loading="lazy"
        />
      </AnimatePresence>

      <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent" />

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

function Hero() {
  const navigate = useNavigate();
  const handleBack = () => {
    sessionStorage.setItem("scrollTarget", "explore");
    navigate("/");
  };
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
          <motion.button
            onClick={handleBack}
            className="group relative inline-flex items-center gap-2.5 px-6 py-2.5
             overflow-hidden rounded-xl text-sm font-medium cursor-pointer
             border border-blue-500/30 text-blue-400
             hover:text-blue-100 hover:border-blue-400
             transition-colors duration-250"
            style={{
              boxShadow: "0 0 0 0 transparent",
            }}
            whileHover={{
              scale: 1.05,
              boxShadow:
                "0 0 18px 3px rgba(55,138,221,0.35), 0 0 6px 1px rgba(24,95,165,0.4), inset 0 0 12px 0px rgba(55,138,221,0.12)",
            }}
            whileTap={{
              scale: 0.96,
              boxShadow:
                "0 0 28px 6px rgba(55,138,221,0.5), inset 0 0 16px 2px rgba(55,138,221,0.2)",
            }}
            transition={{ type: "spring", stiffness: 400, damping: 20 }}
          >
            <span
              className="absolute inset-0 bg-gradient-to-br from-blue-600/10 to-blue-400/15 
                   opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            />

            <motion.span
              className="relative z-10 flex items-center"
              whileHover={{ x: -3 }}
              transition={{ type: "spring", stiffness: 400, damping: 18 }}
            >
              <ArrowLeft className="w-4 h-4" />
            </motion.span>

            <span className="relative z-10">Back to Portfolio</span>
          </motion.button>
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
      </div>
    </section>
  );
}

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
          </div>
          <p className="mt-2 text-zinc-500 text-sm">
            Click any card below to spotlight it here.
          </p>
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.div
            key={hobby.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="flex flex-col lg:grid lg:grid-cols-5 gap-0 rounded-2xl overflow-hidden border border-zinc-800"
          >
            <div className="lg:col-span-3 relative h-64 sm:h-80 lg:h-auto min-h-[260px] lg:min-h-[320px]">
              <ImageCarousel images={hobby.images} title={hobby.title} />

              <div className="absolute inset-0 z-10 bg-gradient-to-br from-black/65 via-black/15 to-transparent pointer-events-none" />

              <AnimatePresence mode="wait">
                <motion.div
                  key={hobby.tag}
                  initial={{ opacity: 0, scale: 0.75, y: -6 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.8, y: -4 }}
                  transition={{
                    duration: 0.4,
                    delay: 0.15,
                    ease: [0.34, 1.56, 0.64, 1],
                  }}
                  className="absolute top-4 left-4 z-20"
                >
                  <span
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full
                               text-xs font-bold tracking-wide text-white
                               bg-zinc-900/80 backdrop-blur-md
                               border border-white/20
                               shadow-[0_2px_12px_rgba(0,0,0,0.7),0_0_0_1px_rgba(255,255,255,0.05)]"
                  >
                    {hobby.tag}
                  </span>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="lg:col-span-2 bg-zinc-900 p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div className="space-y-4 min-w-0">
                <p className="text-zinc-300 leading-relaxed text-sm break-words">
                  {hobby.description}
                </p>
                <p className="text-zinc-500 leading-relaxed text-sm break-words">
                  {hobby.detail}
                </p>
              </div>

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
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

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
      <div className="relative h-52 flex-shrink-0">
        <ImageCarousel images={hobby.images} title={hobby.title} />

        <div className="absolute inset-0 z-10 bg-gradient-to-br from-black/65 via-black/15 to-transparent pointer-events-none" />

        <motion.div
          initial={{ opacity: 0, scale: 0.75, y: -6 }}
          animate={isInView ? { opacity: 1, scale: 1, y: 0 } : {}}
          transition={{
            duration: 0.4,
            delay: 0.15 + index * 0.08,
            ease: [0.34, 1.56, 0.64, 1],
          }}
          className="absolute top-3 left-3 z-20"
        >
          <span
            className="inline-flex items-center gap-1.5 px-1 py-1 rounded-full
                       text-xs tracking-wide  text-white
                       bg-zinc-900/80 backdrop-blur-md
                       border border-white/20
                       shadow-[0_2px_12px_rgba(0,0,0,0.7),0_0_0_1px_rgba(255,255,255,0.05)]
                       group-hover:bg-blue-600/90 group-hover:border-blue-400/50
                       group-hover:shadow-[0_2px_16px_rgba(59,130,246,0.5)]
                       transition-all duration-300"
          >
            {hobby.tag}
          </span>
        </motion.div>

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

      <div className="flex flex-col flex-1 p-6 gap-4">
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

        <h3
          className="text-base font-bold text-white leading-snug
                       group-hover:text-blue-200 transition-colors duration-300"
        >
          {hobby.title}
        </h3>

        <p className="text-zinc-400 text-sm leading-relaxed line-clamp-3 flex-1">
          {hobby.description}
        </p>

        <div className="w-full h-px bg-zinc-800" />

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

function ScrollingColumn  ({
  items,
  duration,
  reverse = false,
}: ScrollingColumnProps)  {
  const controls = useAnimationControls();
  const containerRef = useRef<HTMLDivElement>(null);

  const duplicatedItems = [...items, ...items, ...items];

  useEffect(() => {
    const startAnimation = () => {
      if (!containerRef.current) return;

      const totalHeight = containerRef.current.scrollHeight;

      const oneSetHeight = totalHeight / 3;

      controls.start({
        y: reverse
          ? [-oneSetHeight * 2, 0] 
          : [0, -oneSetHeight], 
        transition: {
          duration,
          ease: "linear",
          repeat: Infinity,
          repeatType: "loop",
        },
      });
    };


    const timeout = setTimeout(startAnimation, 50);
    return () => clearTimeout(timeout);
  }, []);

  const handleMouseEnter = () => controls.stop();

  const handleMouseLeave = () => {
    if (!containerRef.current) return;
    const totalHeight = containerRef.current.scrollHeight;
    const oneSetHeight = totalHeight / 3;

    controls.start({
      y: reverse ? [-oneSetHeight * 2, 0] : [0, -oneSetHeight],
      transition: {
        duration,
        ease: "linear",
        repeat: Infinity,
        repeatType: "loop",
      },
    });
  };

  return (
    <div
      className="relative h-[550px] overflow-hidden"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <motion.div
        ref={containerRef}
        className="flex flex-col gap-4"
        initial={{ y: 0 }}
        animate={controls}
        style={{ pointerEvents: "auto" }}
      >
        {duplicatedItems.map((book, idx) => (
          <div
            key={`${book.title}-${idx}`}
            className="group relative aspect-[2/3] w-full overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900 transition-all duration-500 hover:border-blue-500/50 shadow-lg"
          >
            <img
              src={book.image}
              alt={book.title}
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-70 group-hover:opacity-100"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
              <h4 className="text-white text-xs font-bold leading-tight line-clamp-2">
                {book.title}
              </h4>
              <p className="text-zinc-400 text-[10px] mt-1 truncate">
                {book.author}
              </p>
            </div>
          </div>
        ))}
      </motion.div>
    </div>
  );
};

function ReadingList() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const col1 = READING_LIST.slice(0, 3);
  const col2 = READING_LIST.slice(3, 6);
  const col3 = READING_LIST.slice(6, 9);
  const col4 = READING_LIST.slice(9, 12);

  return (
    <section ref={ref} className="py-20 bg-zinc-950 overflow-hidden">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 flex flex-col gap-8"
          >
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

            <div className="w-12 h-px bg-zinc-800" />

            <div className="pl-5 border-l-2 border-blue-600">
              <p className="text-zinc-300 italic text-sm leading-relaxed">
                "The impediment to action advances action. What stands in the
                way becomes the way."
              </p>
              <p className="text-zinc-500 text-xs mt-2">— Marcus Aurelius</p>
            </div>

            <p className="text-xs text-zinc-600">
              200+ books read · shelf shows current favourites
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-7 relative"
          >
            <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-b from-zinc-950 via-zinc-950/40 to-transparent z-20 pointer-events-none" />
            <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent z-20 pointer-events-none" />


            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-h-[550px] overflow-hidden">
              <div className="contents overflow-hidden">
                <ScrollingColumn items={col1} duration={28} />
                <ScrollingColumn items={col2} duration={34} reverse={true} />
                <ScrollingColumn items={col3} duration={24} />
                <ScrollingColumn items={col4} duration={30} reverse={true} />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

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

export default function HobbiesPage() {
  const defaultHobby = HOBBY_CARDS.find((h) => h.featured) ?? HOBBY_CARDS[0];
  const [selectedHobby, setSelectedHobby] = useState<HobbyType>(defaultHobby);
  const featuredRef = useRef<HTMLElement>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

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
