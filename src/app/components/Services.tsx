import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";
import {
  Lightbulb,
  Users,
  Rocket,
  Bot,
  Target,
  Zap,
  ClipboardList,
  RefreshCw,
} from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import Product from "../../assets/images/Product-Owner.webp";
import Agile from "../../assets/images/Agile.webp";
import AI from "../../assets/images/AI.webp";
import Strategic from "../../assets/images/Strategic.webp";
import Team from "../../assets/images/Team.webp";
import Process from "../../assets/images/Process.webp";

export function Services() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const services = [
    {
      icon: ClipboardList,
      title: "Product Ownership",
      description:
        "Strategic product vision and backlog management to maximize business value and customer satisfaction.",
      image: Product,
    },
    {
      icon: RefreshCw,
      title: "Agile Transformation",
      description:
        "Comprehensive agile coaching and organizational change management to build high-performing teams.",
      image:Agile,
    },
    {
      icon: Bot,
      title: "AI Integration",
      description:
        "Cutting-edge AI strategy and implementation to drive innovation and competitive advantage.",
      image:AI,
    },
    {
      icon: Lightbulb,
      title: "Strategic Consulting",
      description:
        "Business strategy and digital transformation roadmaps tailored to your unique challenges.",
      image:Strategic,
    },
    {
      icon: Rocket,
      title: "Team Enablement",
      description:
        "Training and mentorship programs to build internal capabilities and foster continuous improvement.",
      image:Team,
    },
    {
      icon: Zap,
      title: "Process Optimization",
      description:
        "Streamline workflows and eliminate bottlenecks for maximum efficiency and delivery speed.",
      image:Process,
    },
  ];

  return (
    <section id="services" ref={ref} className="py-20 bg-zinc-900">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Services & Expertise
          </h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto mb-6"></div>
          <p className="text-xl text-zinc-300 max-w-3xl mx-auto">
            Comprehensive solutions to transform your organization and achieve
            measurable results
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative bg-zinc-800 rounded-xl overflow-hidden hover:shadow-2xl transition-shadow duration-300"
            >
              {/* Image Background */}
              <div className="absolute inset-0 opacity-20 group-hover:opacity-30 transition-opacity">
                <ImageWithFallback
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="relative p-8">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-600/20 rounded-lg mb-6 group-hover:bg-blue-600/30 transition-colors">
                  <service.icon className="w-8 h-8 text-blue-400" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">
                  {service.title}
                </h3>
                <p className="text-zinc-300 leading-relaxed">
                  {service.description}
                </p>
              </div>

              {/* Hover Effect Border */}
              <div className="absolute inset-0 border-2 border-transparent group-hover:border-blue-600/50 rounded-xl transition-colors pointer-events-none"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
