import { Outlet, useLocation } from "react-router";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { useEffect } from "react";
import WhatsAppButton from "./components/Whatsapp";

  // function ScrollToTop() {
  //   const { pathname, state } = useLocation();

  //   useEffect(() => {
  //     if (state?.scrollTo) return;

  //     window.scrollTo({ top: 0, behavior: "instant" });
  //   }, [pathname]);

  //   return null;
  // }

export function Root() {

  return (
    <div className="flex flex-col min-h-screen bg-zinc-900">
      {/* <ScrollToTop /> */}
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <WhatsAppButton />
      <Footer />
    </div>
  );
}
