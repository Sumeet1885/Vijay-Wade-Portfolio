import { useParams, Link, Navigate } from 'react-router';
import { motion } from 'motion/react';
import { ArrowLeft, Clock, Calendar, Share2 } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { blogs } from '../data/blogs';

export function BlogPost() {
  const { id } = useParams();
  const blog = blogs.find(b => b.id === id);

  // If blog not found or is external, redirect
  if (!blog || blog.isExternal) {
    return <Navigate to="/blogs" replace />;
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
            to="/blogs"
            className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to All Articles
          </Link>
        </motion.div>

        <article className="max-w-4xl mx-auto">
          {/* Header */}
          <motion.header
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-8"
          >
            <div className="mb-4">
              <span className="px-4 py-2 bg-blue-600 text-white text-sm font-semibold rounded-full">
                {blog.category}
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
              {blog.title}
            </h1>

            <div className="flex items-center gap-6 text-zinc-400 mb-6">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <span>{blog.date}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                <span>{blog.readTime}</span>
              </div>
            </div>

            <p className="text-xl text-zinc-300 leading-relaxed">
              {blog.excerpt}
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
              src={blog.image}
              alt={blog.title}
              className="w-full h-auto"
            />
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="prose prose-invert prose-lg max-w-none"
          >
            <div className="text-zinc-300 leading-relaxed space-y-6 blog-content">
              {blog.content.split('\n').map((paragraph, index) => {
                // Handle headings
                if (paragraph.startsWith('# ')) {
                  return (
                    <h1 key={index} className="text-4xl font-bold text-white mt-12 mb-6">
                      {paragraph.replace('# ', '')}
                    </h1>
                  );
                }
                if (paragraph.startsWith('## ')) {
                  return (
                    <h2 key={index} className="text-3xl font-bold text-white mt-10 mb-4">
                      {paragraph.replace('## ', '')}
                    </h2>
                  );
                }
                if (paragraph.startsWith('### ')) {
                  return (
                    <h3 key={index} className="text-2xl font-bold text-blue-400 mt-8 mb-3">
                      {paragraph.replace('### ', '')}
                    </h3>
                  );
                }
                
                // Handle list items
                if (paragraph.startsWith('- ')) {
                  return (
                    <li key={index} className="ml-6 text-zinc-300">
                      {paragraph.replace('- ', '')}
                    </li>
                  );
                }
                
                // Handle numbered lists
                if (/^\d+\./.test(paragraph)) {
                  return (
                    <li key={index} className="ml-6 text-zinc-300">
                      {paragraph.replace(/^\d+\.\s/, '')}
                    </li>
                  );
                }
                
                // Regular paragraphs
                if (paragraph.trim()) {
                  return (
                    <p key={index} className="text-zinc-300 leading-relaxed text-lg">
                      {paragraph}
                    </p>
                  );
                }
                
                return null;
              })}
            </div>
          </motion.div>

          {/* Footer */}
          <motion.footer
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mt-16 pt-8 border-t border-zinc-800"
          >
            <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
              <div className="text-center sm:text-left">
                <p className="text-zinc-400 mb-2">Written by</p>
                <p className="text-white font-semibold text-lg">Vijay Wade</p>
                <p className="text-zinc-400 text-sm">Product Owner & Agile Consultant</p>
              </div>

              <button
                onClick={() => {
                  if (navigator.share) {
                    navigator.share({
                      title: blog.title,
                      text: blog.excerpt,
                      url: window.location.href,
                    });
                  }
                }}
                className="flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors font-semibold"
              >
                <Share2 className="w-4 h-4" />
                Share Article
              </button>
            </div>
          </motion.footer>

          {/* More Articles CTA */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="mt-12 p-8 bg-gradient-to-r from-blue-600/20 to-cyan-600/20 border border-blue-600/30 rounded-2xl text-center"
          >
            <h3 className="text-2xl font-bold text-white mb-4">
              Enjoyed This Article?
            </h3>
            <p className="text-zinc-300 mb-6">
              Explore more insights on product ownership, agile transformation, and AI integration
            </p>
            <Link
              to="/blogs"
              className="inline-flex items-center gap-2 px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors font-semibold"
            >
              View All Articles
              <ArrowLeft className="w-5 h-5 rotate-180" />
            </Link>
          </motion.div>
        </article>
      </div>
    </div>
  );
}
