import { Menu, X } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Link, useNavigate, useLocation } from "react-router";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { label: "Home", href: "home" },
    { label: "About", href: "about" },
    { label: "Services", href: "services" },
    { label: "Case Studies", href: "case-studies" },
    { label: "AI Products", href: "ai-products" },
    { label: "Blogs", href: "blog-snippets" },
    { label: "Contact", href: "contact" },
  ];

  const scrollToSectionOnPage = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 30;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  const scrollToContactOnPage = () => {
    window.scrollTo({ top: document.body.scrollHeight, behavior: "instant" });

    let lastHeight = document.body.scrollHeight;
    let stableCount = 0;

    const waitForStable = () => {
      const currentHeight = document.body.scrollHeight;
      window.scrollTo({ top: currentHeight, behavior: "instant" });

      if (currentHeight === lastHeight) {
        stableCount++;
      } else {
        stableCount = 0;
        lastHeight = currentHeight;
      }

      if (stableCount >= 3) {
        const el = document.getElementById("contact");
        if (el) {
          const top = el.getBoundingClientRect().top + window.scrollY - 30;
          window.scrollTo({ top: 0, behavior: "instant" });
          requestAnimationFrame(() => {
            window.scrollTo({ top, behavior: "smooth" });
          });
        }
      } else {
        setTimeout(waitForStable, 150);
      }
    };

    setTimeout(waitForStable, 100);
  };

  const handleNavClick = (sectionId: string, isMobile = false) => {
    const isOnHome = location.pathname === "/";

    // Close mobile menu first
    setMobileMenuOpen(false);

    // On mobile, wait for the menu close animation (~300ms) to finish
    // before scrolling — prevents layout shift from interrupting the scroll
    const delay = isMobile ? 350 : 0;

    if (isOnHome) {
      setTimeout(() => {
        if (sectionId === "home") {
          window.scrollTo({ top: 0, behavior: "smooth" });
        } else if (sectionId === "contact") {
          scrollToContactOnPage();
        } else {
          scrollToSectionOnPage(sectionId);
        }
      }, delay);
    } else {
      // On a different route — store target, navigate home, Home.tsx scrolls on mount
      if (sectionId !== "home") {
        sessionStorage.setItem("scrollTarget", sectionId);
      }
      setTimeout(() => navigate("/"), delay);
    }
  };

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

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item, index) => (
              <motion.div
                key={item.href}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <button
                  onClick={() => handleNavClick(item.href, false)}
                  className="text-zinc-300 hover:text-white transition-colors cursor-pointer bg-transparent border-none p-0"
                >
                  {item.label}
                </button>
              </motion.div>
            ))}
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Nav */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="md:hidden overflow-hidden"
            >
              <div className="py-4 space-y-4">
                {navItems.map((item) => (
                  <button
                    key={item.href}
                    onClick={() => handleNavClick(item.href, true)}
                    className="block w-full text-left text-zinc-300 hover:text-white transition-colors cursor-pointer"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}