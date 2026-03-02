import { useNavigate, useLocation } from "react-router";
import { useEffect } from "react";

export const useScrollToSection = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const scrollToSection = (href: string, path?: string) => {
    if (path && location.pathname !== path) {
      navigate(path, { state: { scrollTo: href } });
    } else {
      const section = document.querySelector(href);
      section?.scrollIntoView({ behavior: "smooth" });
    }
  };

  const scrollToTop = (path: string) => {
    if (location.pathname !== path) {
      // Different page → navigate then scroll to top
      navigate(path, { state: { scrollTo: "top" } });
    } else {
      // Same page → just scroll to top
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return { scrollToSection, scrollToTop };
};

export const useHandleScrollOnLoad = () => {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (location.state?.scrollTo) {
      const sectionId = location.state.scrollTo;

      setTimeout(() => {
        if (sectionId === "top") {
          // Scroll to top
          window.scrollTo({ top: 0, behavior: "smooth" });
        } else {
          // Scroll to section
          const section = document.querySelector(sectionId);
          section?.scrollIntoView({ behavior: "smooth" });
        }
      }, 100);

      navigate(location.pathname, { replace: true, state: {} });
    }
  }, [location.state]);
};
