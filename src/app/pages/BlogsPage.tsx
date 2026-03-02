import { motion } from 'motion/react';
import { ArrowRight, Clock, Calendar, ExternalLink } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { blogs } from '../data/blogs';
import { Link } from 'react-router';

export function BlogsPage() {
  return (
    <div className="min-h-screen bg-zinc-900 pt-24 pb-20">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">Blog & Articles</h1>
          <div className="w-24 h-1 bg-blue-600 mx-auto mb-6"></div>
          <p className="text-xl text-zinc-300 max-w-3xl mx-auto">
            Insights, lessons, and perspectives from 26 years of product ownership, agile transformation, and AI consulting
          </p>
        </motion.div>

        {/* Blog Grid */}
        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {blogs.map((blog, index) => (
            <motion.article
              key={blog.id}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group bg-zinc-950 rounded-xl overflow-hidden hover:shadow-2xl transition-all duration-300"
            >
              {blog.isExternal ? (
                // External Blog - Link opens in new tab
                <a
                  href={blog.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block"
                >
                  <BlogCard blog={blog} isExternal />
                </a>
              ) : (
                // Internal Blog - React Router Link
                <Link to={`/blogs/${blog.id}`} className="block">
                  <BlogCard blog={blog} />
                </Link>
              )}
            </motion.article>
          ))}
        </div>
      </div>
    </div>
  );
}

interface BlogCardProps {
  blog: typeof blogs[0];
  isExternal?: boolean;
}

function BlogCard({ blog, isExternal }: BlogCardProps) {
  return (
    <>
      {/* Image */}
      <div className="relative h-56 overflow-hidden">
        <ImageWithFallback
          src={blog.image}
          alt={blog.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/50 to-transparent"></div>
        
        {/* Category Badge */}
        <div className="absolute top-4 left-4">
          <span className="px-3 py-1 bg-blue-600 text-white text-sm font-semibold rounded-full">
            {blog.category}
          </span>
        </div>

        {/* External Link Badge */}
        {isExternal && (
          <div className="absolute top-4 right-4">
            <div className="flex items-center gap-1 px-3 py-1 bg-zinc-900/80 backdrop-blur text-white text-sm font-semibold rounded-full">
              <ExternalLink className="w-3 h-3" />
              External
            </div>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex items-center gap-4 text-sm text-zinc-400 mb-3">
          <div className="flex items-center gap-1">
            <Calendar className="w-4 h-4" />
            <span>{blog.date}</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            <span>{blog.readTime}</span>
          </div>
        </div>

        <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors">
          {blog.title}
        </h3>

        <p className="text-zinc-300 leading-relaxed mb-4">
          {blog.excerpt}
        </p>

        <div className="flex items-center text-blue-400 font-semibold group-hover:gap-2 transition-all">
          {isExternal ? 'Read on External Site' : 'Read Full Article'}
          <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
        </div>
      </div>
    </>
  );
}
