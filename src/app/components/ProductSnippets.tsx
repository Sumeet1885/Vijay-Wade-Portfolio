import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';
import { ArrowRight, Briefcase, Calendar, Sparkles } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { getFeaturedProducts } from '../data/products';
import { Link } from 'react-router';

export function ProductSnippets() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const featuredProducts = getFeaturedProducts();

  return (
    <section id="ai-products" ref={ref} className="py-20 bg-zinc-900">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600/20 border border-blue-600/30 rounded-full mb-6">
            <Sparkles className="w-5 h-5 text-blue-400" />
            <span className="text-blue-400 font-semibold">AI Products Portfolio</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            AI Products I've Built
          </h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto mb-6"></div>
          <p className="text-xl text-zinc-300 max-w-3xl mx-auto">
            Real-world AI solutions delivering measurable business impact across industries
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {featuredProducts.map((product, index) => (
            <motion.article
              key={product.id}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group bg-zinc-950 rounded-xl overflow-hidden hover:shadow-2xl transition-all duration-300 border border-zinc-800 hover:border-blue-600/50"
            >
              <Link to={`/ai-products/${product.id}`} className="block">
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <ImageWithFallback
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/70 to-transparent"></div>
                  
                  {/* AI Badge */}
                  <div className="absolute top-4 left-4">
                    <div className="flex items-center gap-1.5 px-3 py-1 bg-gradient-to-r from-blue-600 to-cyan-600 text-white text-xs font-bold rounded-full">
                      <Sparkles className="w-3 h-3" />
                      AI POWERED
                    </div>
                  </div>

                  {/* Industry Badge */}
                  <div className="absolute top-4 right-4">
                    <span className="px-3 py-1 bg-zinc-900/80 backdrop-blur text-zinc-200 text-xs font-semibold rounded-full">
                      {product.industry}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="flex items-center gap-4 text-sm text-zinc-400 mb-3">
                    <div className="flex items-center gap-1">
                      <Briefcase className="w-4 h-4" />
                      <span>{product.role}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      <span>{product.year}</span>
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">
                    {product.name}
                  </h3>

                  <p className="text-sm text-cyan-400 mb-3 font-semibold">
                    {product.tagline}
                  </p>

                  <p className="text-zinc-300 leading-relaxed mb-4 line-clamp-3">
                    {product.description}
                  </p>

                  {/* Quick Stats */}
                  {product.outcomes.length > 0 && (
                    <div className="grid grid-cols-2 gap-2 mb-4 p-3 bg-zinc-900/50 rounded-lg">
                      {product.outcomes.slice(0, 2).map((outcome, idx) => (
                        <div key={idx} className="text-center">
                          <div className="text-lg font-bold text-blue-400">
                            {outcome.metric}
                          </div>
                          <div className="text-xs text-zinc-400 line-clamp-1">
                            {outcome.description}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="flex items-center text-blue-400 font-semibold group-hover:gap-2 transition-all">
                    View Details
                    <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>

        {/* View All Products Button */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center"
        >
          <Link
            to="/ai-products"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white rounded-lg transition-all font-semibold text-lg shadow-lg shadow-blue-600/30"
          >
            <Sparkles className="w-5 h-5" />
            Explore All AI Products
            <ArrowRight className="w-5 h-5" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
