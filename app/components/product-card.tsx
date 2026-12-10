import { RiAddLine } from "@remixicon/react";
import { Link } from "react-router";
import { useCart } from "~/context/cart-context";
import { formatIDR, type Product } from "~/data/products";

export function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();

  return (
    <article className="flex flex-col">
      <div className="relative w-full bg-linen">
        <Link
          to={`/product/${product.slug}`}
          className="block w-full focus-visible:outline-none"
        >
          <img
            src={product.image}
            alt={`${product.number} ${product.name}`}
            className="block w-full h-auto"
            loading="lazy"
          />
        </Link>

        <button
          type="button"
          onClick={() => addItem(product, 1)}
          aria-label={`Tambah ${product.name} ke tas`}
          className="absolute top-3.5 right-3.5 flex size-9 items-center justify-center rounded-full border border-white/75 bg-obsidian/15 text-white backdrop-blur-xs transition-colors duration-150 hover:bg-obsidian hover:border-obsidian cursor-pointer"
        >
          <RiAddLine className="size-4" aria-hidden="true" />
        </button>
      </div>

      <div className="pt-4">
        <Link to={`/product/${product.slug}`} className="block">
          <h3 className="font-serif text-[22px] leading-snug text-obsidian">
            {product.number} {product.name}
          </h3>
        </Link>
        <p className="mt-1 text-[13px] text-umber-ink">{product.tagline}</p>
        <p className="mt-2 text-[14px] font-medium tabular-nums text-obsidian">
          {formatIDR(product.price)}
        </p>
      </div>
    </article>
  );
}
