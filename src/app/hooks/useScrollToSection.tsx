import { useNavigate, useLocation } from "react-router";
import { useEffect } from "react";

export const useScrollToSection = () => {
  const navigate = useNavigate();
  const location = useLocation();



  const scrollToTop = (path: string) => {
    if (location.pathname !== path) {
      navigate(path, { state: { scrollTo: "top" } });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return { scrollToTop };
};

export const useHandleScrollOnLoad = () => {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (location.state?.scrollTo) {
      const sectionId = location.state.scrollTo;

      setTimeout(() => {
        if (sectionId === "top") {
          window.scrollTo({ top: 0, behavior: "smooth" });
        } else {
          const section = document.querySelector(sectionId);
          section?.scrollIntoView({ behavior: "smooth" });
        }
      }, 100);

      navigate(location.pathname, { replace: true, state: {} });
    }
  }, [location.state]);
};
