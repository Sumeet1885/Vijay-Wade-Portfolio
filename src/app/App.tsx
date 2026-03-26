import { lazy, Suspense, useEffect } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation } from "react-router";
import { HelmetProvider } from "react-helmet-async";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import Home from "./pages/Home";

const queryClient = new QueryClient();

const WhatsAppButton    = lazy(() => import("./components/Whatsapp"));
const BlogListPage      = lazy(() => import("./pages/BlogListPage").then(m => ({ default: m.BlogListPage })));
const BlogDetailPage    = lazy(() => import("./pages/BlogDetailPage").then(m => ({ default: m.BlogDetailPage })));
const CaseStudyListPage = lazy(() => import("./pages/CaseStudyListPage").then(m => ({ default: m.CaseStudyListPage })));
const CaseStudyDetail   = lazy(() => import("./pages/CaseStudyDetailPage").then(m => ({ default: m.CaseStudyDetailPage })));
const ProductsPage      = lazy(() => import("./pages/ProductsPage"));
const ProductDetailPage = lazy(() => import("./pages/ProductDetail"));
const HobbiesPage       = lazy(() => import("./pages/HobbiesPage"));
const TalkShowsPage     = lazy(() => import("./pages/TalkShowPage"));

const PageLoader = () => (
  <div className="flex h-[70vh] w-full items-center justify-center">
    <div className="h-12 w-12 animate-spin rounded-full border-4 border-primary border-t-transparent" />
  </div>
);

function ScrollToTop() {
  const { pathname, state } = useLocation();

  useEffect(() => {
    if (state?.scrollTo) return;
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);

  return null;
}

function AppLayout() {
  return (
    <div className="flex flex-col min-h-screen bg-zinc-900">
      <ScrollToTop />
      <Header />
      <main className="flex-1">
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/"                     element={<Home />} />
            <Route path="/blogs"                element={<BlogListPage />} />
            <Route path="/blog/:slug"           element={<BlogDetailPage />} />
            <Route path="/case-studies"         element={<CaseStudyListPage />} />
            <Route path="/case-studies/:slug"   element={<CaseStudyDetail />} />
            <Route path="/ai-products"          element={<ProductsPage />} />
            <Route path="/ai-products/:slug"    element={<ProductDetailPage />} />
            <Route path="/hobbies-interests"    element={<HobbiesPage />} />
            <Route path="/talkshow-engagements" element={<TalkShowsPage />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
      <Suspense fallback={null}>
        <WhatsAppButton />
      </Suspense>
    </div>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <HelmetProvider>
        <BrowserRouter>
          <AppLayout />
        </BrowserRouter>
      </HelmetProvider>
    </QueryClientProvider>
  );
}