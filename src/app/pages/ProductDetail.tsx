import { useParams, Link, Navigate } from 'react-router';
import { motion } from 'motion/react';
import { ArrowLeft, Briefcase, Calendar, CheckCircle, Lightbulb, Target, TrendingUp, Zap, Sparkles } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { aiProducts } from '../data/products';

export function ProductDetail() {
  const { id } = useParams();
  const product = aiProducts.find(p => p.id === id);

  // If product not found, redirect
  if (!product) {
    return <Navigate to="/ai-products" replace />;
  }

  return (
    <div className="min-h-screen bg-zinc-900 pt-24 pb-20">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Back Button */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <Link
            to="/ai-products"
            className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to All Products
          </Link>
        </motion.div>

        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <motion.header
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <div className="flex flex-wrap gap-3 mb-4">
              <div className="flex items-center gap-1.5 px-4 py-2 bg-gradient-to-r from-blue-600 to-cyan-600 text-white text-sm font-bold rounded-full">
                <Sparkles className="w-4 h-4" />
                AI POWERED
              </div>
              <span className="px-4 py-2 bg-zinc-800 text-zinc-200 text-sm font-semibold rounded-full">
                {product.industry}
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              {product.name}
            </h1>

            <p className="text-2xl text-cyan-400 mb-6 font-semibold">
              {product.tagline}
            </p>

            <div className="flex items-center gap-6 text-zinc-400 mb-6">
              <div className="flex items-center gap-2">
                <Briefcase className="w-5 h-5 text-blue-400" />
                <span className="text-white font-semibold">{product.role}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-blue-400" />
                <span>{product.year}</span>
              </div>
            </div>

            <p className="text-xl text-zinc-300 leading-relaxed">
              {product.description}
            </p>
          </motion.header>

          {/* Featured Image */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-12 rounded-2xl overflow-hidden"
          >
            <ImageWithFallback
              src={product.image}
              alt={product.name}
              className="w-full h-auto"
            />
          </motion.div>

          {/* Key Outcomes Grid */}
          <motion.section
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mb-12"
          >
            <div className="flex items-center gap-2 mb-6">
              <TrendingUp className="w-6 h-6 text-green-400" />
              <h2 className="text-3xl font-bold text-white">Key Outcomes</h2>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {product.outcomes.map((outcome, idx) => (
                <div
                  key={idx}
                  className="bg-gradient-to-br from-zinc-950 to-zinc-900 border border-zinc-800 rounded-xl p-6 text-center"
                >
                  <div className="text-3xl md:text-4xl font-bold text-blue-400 mb-2">
                    {outcome.metric}
                  </div>
                  <div className="text-zinc-300 text-sm leading-relaxed">
                    {outcome.description}
                  </div>
                </div>
              ))}
            </div>
          </motion.section>

          {/* Challenges & Solutions */}
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {/* Challenges */}
            <motion.section
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="bg-zinc-950 border border-zinc-800 rounded-xl p-8"
            >
              <div className="flex items-center gap-2 mb-6">
                <Target className="w-6 h-6 text-red-400" />
                <h2 className="text-2xl font-bold text-white">Challenges</h2>
              </div>
              <ul className="space-y-3">
                {product.challenges.map((challenge, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-zinc-300">
                    <div className="w-2 h-2 bg-red-400 rounded-full mt-2 flex-shrink-0"></div>
                    <span>{challenge}</span>
                  </li>
                ))}
              </ul>
            </motion.section>

            {/* Solutions */}
            <motion.section
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="bg-zinc-950 border border-zinc-800 rounded-xl p-8"
            >
              <div className="flex items-center gap-2 mb-6">
                <Lightbulb className="w-6 h-6 text-yellow-400" />
                <h2 className="text-2xl font-bold text-white">Solutions</h2>
              </div>
              <ul className="space-y-3">
                {product.solutions.map((solution, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-zinc-300">
                    <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                    <span>{solution}</span>
                  </li>
                ))}
              </ul>
            </motion.section>
          </div>

          {/* Key Features */}
          <motion.section
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mb-12"
          >
            <div className="flex items-center gap-2 mb-6">
              <Zap className="w-6 h-6 text-blue-400" />
              <h2 className="text-3xl font-bold text-white">Key Features</h2>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {product.features.map((feature, idx) => (
                <div
                  key={idx}
                  className="bg-zinc-950 border border-zinc-800 hover:border-blue-600/50 rounded-xl p-6 transition-colors"
                >
                  <h3 className="text-lg font-bold text-white mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-zinc-300 text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </motion.section>

          {/* Technologies */}
          <motion.section
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mb-12"
          >
            <h2 className="text-2xl font-bold text-white mb-4">Technologies Used</h2>
            <div className="flex flex-wrap gap-3">
              {product.technologies.map((tech, idx) => (
                <span
                  key={idx}
                  className="px-4 py-2 bg-blue-600/10 border border-blue-600/30 text-blue-400 font-semibold rounded-lg"
                >
                  {tech}
                </span>
              ))}
            </div>
          </motion.section>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="mt-12 p-8 bg-gradient-to-r from-blue-600/20 to-cyan-600/20 border border-blue-600/30 rounded-2xl text-center"
          >
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
              Want to Build Similar AI Solutions?
            </h3>
            <p className="text-zinc-300 mb-6 text-lg">
              Let's discuss how I can help bring your AI product vision to life
            </p>
            <Link
              to="/#contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors font-semibold text-lg"
            >
              Get In Touch
              <ArrowLeft className="w-5 h-5 rotate-180" />
            </Link>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
