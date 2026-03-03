import { createBrowserRouter } from "react-router";
import { Root } from "./Root";
import { Home } from "./pages/Home";
import { ProductsPage } from "./pages/ProductsPage";
import { ProductDetailPage } from "./pages/ProductDetail";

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
            Component: m.ProductsPage,
          })),
      },
      {
        path: "ai-products/:slug",
        Component: ProductDetailPage,
      },
    ],
  },
]);
