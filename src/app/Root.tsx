import { Outlet, useLocation } from "react-router";
import { Header } from "./components/Header";
import { lazy, Suspense, useEffect } from "react";

const Footer = lazy(() => import("./components/Footer").then(m => ({ default: m.Footer })));
const WhatsAppButton = lazy(() => import("./components/Whatsapp"));

  function ScrollToTop() {
    const { pathname, state } = useLocation();

    useEffect(() => {
      if (state?.scrollTo) return;

      window.scrollTo({ top: 0, behavior: "instant" });
    }, [pathname]);

    return null;
  }

export function Root() {

  return (
    <div className="flex flex-col min-h-screen bg-zinc-900">
      <ScrollToTop />
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Suspense fallback={null}>
        <WhatsAppButton />
        <Footer />
      </Suspense>
    </div>
  );
}
