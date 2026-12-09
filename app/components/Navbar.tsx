import { RiCloseLine, RiMenuLine, RiSearchLine } from "@remixicon/react";
import { useCallback, useEffect, useState } from "react";
import { Link, NavLink } from "react-router";
import { useCart } from "~/context/cart-context";
import { useEscapeKey } from "~/hooks/use-escape-key";

const NAV_LINKS = [
  { to: "/", label: "Beranda", end: true },
  { to: "/collection", label: "Koleksi", end: false },
  { to: "/journal", label: "Jurnal", end: false },
  { to: "/#tentang", label: "Tentang", end: false },
];

export function Navbar() {
  const { totalItems, openCart, openSearch } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const closeMobile = useCallback(() => setMobileOpen(false), []);
  useEscapeKey(mobileOpen, closeMobile);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 border-b transition-colors duration-300 ${
        isScrolled || mobileOpen
          ? "bg-alabaster/90 backdrop-blur-md border-hairline/70"
          : "bg-transparent border-transparent"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-10">
        {/* Brand Logo */}
        <Link
          to="/"
          className="flex items-center shrink-0 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-obsidian"
          aria-label="Nathalia Parfums Beranda"
        >
          <img
            src="/images/Elegant Nathalia Calligraphy Wordmark.png"
            alt="Nathalia Parfums"
            className="h-10 w-auto object-contain mix-blend-multiply"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Navigasi Utama"
          className="hidden md:flex items-center gap-9 text-[13px] tracking-[0.04em] text-umber-ink"
        >
          {NAV_LINKS.map((item) =>
            item.to.startsWith("/#") ? (
              <a
                key={item.to}
                href={item.to}
                className="py-1 transition-colors duration-150 hover:text-obsidian"
              >
                {item.label}
              </a>
            ) : (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `py-1 transition-colors duration-150 ${
                    isActive
                      ? "text-obsidian border-b border-obsidian"
                      : "hover:text-obsidian"
                  }`
                }
              >
                {item.label}
              </NavLink>
            )
          )}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-6 text-[13px] tracking-[0.04em] text-obsidian">
          <button
            type="button"
            onClick={openSearch}
            className="flex items-center gap-2 py-1 text-umber-ink transition-colors duration-150 hover:text-obsidian cursor-pointer"
            aria-label="Cari parfum"
          >
            <span className="hidden sm:inline">Cari</span>
            <RiSearchLine className="size-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={openCart}
            className="py-1 tabular-nums text-obsidian transition-opacity duration-150 hover:opacity-70 cursor-pointer"
          >
            Tas ({totalItems})
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden p-1.5 text-obsidian cursor-pointer"
            aria-label={mobileOpen ? "Tutup menu" : "Buka menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? (
              <RiCloseLine className="size-5" aria-hidden="true" />
            ) : (
              <RiMenuLine className="size-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Panel */}
      {mobileOpen && (
        <nav
          aria-label="Navigasi Mobile"
          className="md:hidden border-t border-hairline bg-alabaster px-6 py-5 flex flex-col gap-4 text-sm text-umber-ink"
        >
          {NAV_LINKS.map((item) =>
            item.to.startsWith("/#") ? (
              <a
                key={item.to}
                href={item.to}
                onClick={() => setMobileOpen(false)}
                className="py-1 hover:text-obsidian"
              >
                {item.label}
              </a>
            ) : (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className="py-1 hover:text-obsidian"
              >
                {item.label}
              </Link>
            )
          )}
        </nav>
      )}
    </header>
  );
}
