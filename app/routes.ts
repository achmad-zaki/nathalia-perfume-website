import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("collection", "routes/collection.tsx"),
  route("product/:slug", "routes/product.tsx"),
  route("journal", "routes/journal.tsx"),
] satisfies RouteConfig;
