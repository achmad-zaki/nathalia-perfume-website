import { useRef, useState } from "react";
import { Link } from "react-router";
import { useCart } from "~/context/cart-context";
import { formatIDR, PRODUCTS } from "~/data/products";
import { useDialog } from "~/hooks/use-dialog";

export function SearchModal() {
  const { isSearchOpen, closeSearch } = useCart();
  const [query, setQuery] = useState("");
  const panelRef = useRef<HTMLDivElement>(null);

  useDialog(isSearchOpen, panelRef, closeSearch);

  if (!isSearchOpen) return null;

  const normalized = query.trim().toLowerCase();
  const results = normalized
    ? PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(normalized) ||
          p.tagline.toLowerCase().includes(normalized) ||
          p.category.toLowerCase().includes(normalized) ||
          [...p.notes.top, ...p.notes.heart, ...p.notes.base].some((note) =>
            note.toLowerCase().includes(normalized)
          )
      )
    : PRODUCTS;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4"
      role="dialog"
      aria-modal="true"
      aria-label="Cari Wewangian"
    >
      <div
        className="fixed inset-0 bg-obsidian/35 backdrop-blur-[2px]"
        onClick={closeSearch}
      />

      <div
        ref={panelRef}
        className="relative z-10 w-full max-w-2xl bg-alabaster border border-hairline shadow-xl p-6 sm:p-8"
      >
        <div className="flex items-center justify-between border-b border-hairline pb-4">
          <input
            type="search"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari parfum, kategori, atau aroma (mis. Bergamot, Iris, Amber)..."
            className="w-full bg-transparent text-base text-obsidian placeholder:text-taupe-muted focus:outline-none"
          />
          <button
            type="button"
            onClick={closeSearch}
            aria-label="Tutup pencarian"
            className="ml-4 text-xs uppercase tracking-[0.14em] text-umber-ink hover:text-obsidian cursor-pointer"
          >
            Tutup
          </button>
        </div>

        <div className="mt-6 max-h-96 overflow-y-auto">
          {results.length === 0 ? (
            <p className="py-8 text-center text-sm text-umber-ink">
              Tidak ditemukan wewangian untuk &ldquo;{query}&rdquo;.
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {results.map((product) => (
                <Link
                  key={product.slug}
                  to={`/product/${product.slug}`}
                  onClick={closeSearch}
                  className="flex items-center gap-4 border border-hairline bg-parchment p-3 transition-colors hover:border-stone-border"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="size-16 shrink-0 object-cover bg-linen"
                  />
                  <div className="min-w-0">
                    <p className="text-[11px] uppercase tracking-[0.12em] text-antique-gold">
                      {product.number}
                    </p>
                    <p className="font-serif text-lg text-obsidian truncate">
                      {product.name}
                    </p>
                    <p className="text-xs tabular-nums text-umber-ink">
                      {formatIDR(product.price)}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
