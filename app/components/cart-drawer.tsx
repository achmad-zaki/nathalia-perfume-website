import { RiAddLine, RiCloseLine, RiSubtractLine } from "@remixicon/react";
import { useRef, useState } from "react";
import { Link } from "react-router";
import { useCart } from "~/context/cart-context";
import { formatIDR } from "~/data/products";
import { useDialog } from "~/hooks/use-dialog";

export function CartDrawer() {
  const {
    items,
    isCartOpen,
    closeCart,
    updateQuantity,
    removeItem,
    subtotal,
  } = useCart();
  const [checkedOut, setCheckedOut] = useState(false);
  const panelRef = useRef<HTMLElement>(null);

  useDialog(isCartOpen, panelRef, closeCart);

  if (!isCartOpen) return null;

  const handleCheckout = () => {
    setCheckedOut(true);
    setTimeout(() => setCheckedOut(false), 3500);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Tas Belanja"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-obsidian/35 backdrop-blur-[2px] transition-opacity"
        onClick={closeCart}
      />

      {/* Drawer Panel */}
      <aside
        ref={panelRef}
        className="relative z-10 flex h-dvh w-full max-w-md flex-col bg-parchment border-l border-hairline shadow-xl"
      >
        <div className="flex items-center justify-between border-b border-hairline px-6 py-5">
          <h2 className="font-serif text-2xl text-obsidian">Tas Belanja</h2>
          <button
            type="button"
            onClick={closeCart}
            aria-label="Tutup tas belanja"
            className="p-1.5 text-umber-ink hover:text-obsidian cursor-pointer"
          >
            <RiCloseLine className="size-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center py-12">
              <p className="font-serif text-2xl text-obsidian">
                Tas Anda masih kosong
              </p>
              <p className="mt-2 max-w-xs text-sm text-umber-ink">
                Temukan wewangian khas Nathalia Parfums yang dirancang untuk
                keseharian yang penuh intensi.
              </p>
              <Link
                to="/collection"
                onClick={closeCart}
                className="mt-6 inline-block border border-stone-border px-6 py-3 text-xs uppercase tracking-[0.14em] text-obsidian transition-colors hover:bg-obsidian hover:text-white"
              >
                Jelajahi Koleksi
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-hairline">
              {items.map(({ product, quantity }) => (
                <li key={product.slug} className="flex gap-4 py-5 first:pt-0">
                  <Link
                    to={`/product/${product.slug}`}
                    onClick={closeCart}
                    className="size-24 shrink-0 overflow-hidden bg-linen"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="size-full object-cover"
                    />
                  </Link>

                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-[11px] uppercase tracking-[0.14em] text-antique-gold">
                          {product.number}
                        </p>
                        <Link
                          to={`/product/${product.slug}`}
                          onClick={closeCart}
                          className="font-serif text-lg text-obsidian hover:underline"
                        >
                          {product.name}
                        </Link>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(product.slug)}
                        className="text-xs text-taupe-muted hover:text-obsidian cursor-pointer"
                      >
                        Hapus
                      </button>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="flex items-center border border-outline-muted/70">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(product.slug, quantity - 1)
                          }
                          aria-label="Kurangi jumlah"
                          className="flex items-center justify-center px-2.5 py-1.5 text-obsidian hover:bg-linen cursor-pointer"
                        >
                          <RiSubtractLine className="size-3.5" aria-hidden="true" />
                        </button>
                        <span className="px-3 text-xs tabular-nums text-obsidian">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(product.slug, quantity + 1)
                          }
                          aria-label="Tambah jumlah"
                          className="flex items-center justify-center px-2.5 py-1.5 text-obsidian hover:bg-linen cursor-pointer"
                        >
                          <RiAddLine className="size-3.5" aria-hidden="true" />
                        </button>
                      </div>
                      <p className="text-sm font-medium tabular-nums text-obsidian">
                        {formatIDR(product.price * quantity)}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-hairline bg-alabaster px-6 py-6">
            <div className="flex items-center justify-between text-sm">
              <span className="text-umber-ink">Subtotal</span>
              <span className="font-medium tabular-nums text-obsidian text-base">
                {formatIDR(subtotal)}
              </span>
            </div>
            <p className="mt-1.5 text-xs text-taupe-muted">
              Termasuk sampel parfum 2 ml gratis dan kemasan linen eksklusif.
            </p>
            <button
              type="button"
              onClick={handleCheckout}
              className="mt-5 w-full bg-charcoal py-3.5 text-xs uppercase tracking-[0.16em] text-white transition-colors hover:bg-obsidian cursor-pointer"
            >
              {checkedOut
                ? "Pesanan Diterima — Terima Kasih"
                : "Lanjutkan Pembayaran"}
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
