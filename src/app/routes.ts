import { createBrowserRouter } from "react-router";
import { Root } from "./Root";
import {lazy} from "react"
// import { Home } from "./pages/Home";
// import { ProductsPage } from "./pages/ProductsPage";
// import { ProductDetailPage } from "./pages/ProductDetail";
// import { HobbiesPage } from "./pages/HobbiesPage";
// import { TalkShowsPage } from "./pages/TalkShowPage";

const Home = lazy(() => import("./pages/Home"));
const ProductsPage = lazy(() => import("./pages/ProductsPage"));
const ProductDetailPage = lazy(() => import("./pages/ProductDetail"));
const HobbiesPage = lazy(() => import("./pages/HobbiesPage"));
const TalkShowsPage = lazy(() => import("./pages/TalkShowPage"));

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path: "blogs",
        lazy: () =>
          import("./pages/BlogListPage").then((m) => ({
            Component: m.BlogListPage,
          })),
      },
      {
        path: "blog/:slug",
        lazy: () =>
          import("./pages/BlogDetailPage").then((m) => ({
            Component: m.BlogDetailPage,
          })),
      },
      {
        path: "case-studies",
        lazy: () =>
          import("./pages/CaseStudyListPage").then((m) => ({
            Component: m.CaseStudyListPage,
          })),
      },
      {
        path: "case-studies/:slug",
        lazy: () =>
          import("./pages/CaseStudyDetailPage").then((m) => ({
            Component: m.CaseStudyDetailPage,
          })),
      },
      {
        path: "ai-products",
        lazy: () =>
          import("./pages/ProductsPage").then((m) => ({
            Component: m.default,
          })),
      },
      {
        path: "hobbies-interests/",
        lazy: () =>
          import("./pages/HobbiesPage").then((m) => ({
            Component: HobbiesPage,
          })),
      },
      {
        path: "talkshow-engagements/",
        lazy: () =>
          import("./pages/TalkShowPage").then((m) => ({
            Component: TalkShowsPage,
          })),
      },
      {
        path: "ai-products/:slug",
        Component: ProductDetailPage,
      },
    ],
  },
]);
