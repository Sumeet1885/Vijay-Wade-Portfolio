import { Menu, X } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Link, useLocation } from "react-router";
import { useScrollToSection } from "../hooks/useScrollToSection";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { scrollToSection, scrollToTop } = useScrollToSection();
  const navItems = [
    { label: "Home", href: "#home", path: "/" },
    { label: "About", href: "#about", path: "/" },
    { label: "Services", href: "#services", path: "/" },
    { label: "Case Studies", href: "#case-studies", path: "/" },
    {
      label: "AI Products",
      href: "/ai-products",
      path: "/ai-products",
      isRoute: true,
    },
    { label: "Blogs", href: "/blogs", path: "/blogs", isRoute: true },
    { label: "Contact", href: "#contact", path: "/" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-zinc-900/80 backdrop-blur-lg border-b border-zinc-800">
      <nav className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Link to="/" className="text-xl font-semibold text-white">
              VIJAY WADE
            </Link>
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item, index) => (
              <motion.div
                key={item.href}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                {item.isRoute ? (
                  <Link
                    to={item.href}
                    className="text-zinc-300 hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                ) : (
                  <button
                    onClick={() => scrollToSection(item.href, item.path)}
                    className="text-zinc-300 hover:text-white transition-colors"
                  >
                    {item.label}
                  </button>
                )}
              </motion.div>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden overflow-hidden"
            >
              <div className="py-4 space-y-4">
                {navItems.map((item) => (
                  <div key={item.href}>
                    {item.isRoute ? (
                      <Link
                        to={item.href}
                        onClick={() => scrollToTop(item.href)} // ✅ Scroll to top on route change
                        className="text-zinc-300 hover:text-white transition-colors"
                      >
                        {item.label}
                      </Link>
                    ) : (
                      <button
                        onClick={() => scrollToSection(item.href, item.path)}
                        className="text-zinc-300 hover:text-white transition-colors"
                      >
                        {item.label}
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
