import {
  isRouteErrorResponse,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from "react-router";

import type { Route } from "./+types/root";
import "./app.css";
import { CartProvider } from "~/context/cart-context";
import { Navbar } from "~/components/navbar";
import { Footer } from "~/components/footer";
import { CartDrawer } from "~/components/cart-drawer";
import { SearchModal } from "~/components/search-modal";

export const links: Route.LinksFunction = () => [
  { rel: "preconnect", href: "https://fonts.googleapis.com" },
  {
    rel: "preconnect",
    href: "https://fonts.gstatic.com",
    crossOrigin: "anonymous",
  },
];

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
      </head>
      <body className="min-h-dvh flex flex-col bg-alabaster text-obsidian">
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return (
    <CartProvider>
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <CartDrawer />
      <SearchModal />
    </CartProvider>
  );
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  let message = "Terjadi Kesalahan";
  let details = "Maaf, terjadi gangguan yang tidak terduga.";
  let stack: string | undefined;

  if (isRouteErrorResponse(error)) {
    message = error.status === 404 ? "404" : "Kesalahan";
    details =
      error.status === 404
        ? "Halaman yang Anda cari tidak dapat ditemukan."
        : error.statusText || details;
  } else if (import.meta.env.DEV && error && error instanceof Error) {
    details = error.message;
    stack = error.stack;
  }

  return (
    <main className="pt-20 p-6 container mx-auto max-w-3xl text-center">
      <h1 className="font-serif text-5xl text-obsidian">{message}</h1>
      <p className="mt-4 text-umber-ink">{details}</p>
      {stack && (
        <pre className="mt-6 w-full p-4 overflow-x-auto text-left text-xs bg-linen">
          <code>{stack}</code>
        </pre>
      )}
    </main>
  );
}
