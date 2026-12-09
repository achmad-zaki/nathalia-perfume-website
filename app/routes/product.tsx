import { RiAddLine, RiSubtractLine } from "@remixicon/react";
import { useEffect, useState } from "react";
import { data, Link } from "react-router";
import type { Route } from "./+types/product";
import { useCart } from "~/context/cart-context";
import { formatIDR, PRODUCTS } from "~/data/products";

export function loader({ params }: Route.LoaderArgs) {
  const product = PRODUCTS.find((p) => p.slug === params.slug);
  if (!product) {
    throw data("Parfum tidak ditemukan", { status: 404 });
  }
  const related = PRODUCTS.filter((p) => p.slug !== product.slug).slice(0, 4);
  return { product, related };
}

export function meta({ loaderData }: Route.MetaArgs) {
  if (!loaderData) {
    return [{ title: "Produk Tidak Ditemukan — Nathalia Parfums" }];
  }
  return [
    {
      title: `${loaderData.product.number} ${loaderData.product.name} — Nathalia Parfums`,
    },
    { name: "description", content: loaderData.product.description },
  ];
}

export default function ProductDetail({ loaderData }: Route.ComponentProps) {
  const { product, related } = loaderData;
  const { addItem } = useCart();
  const [activeImage, setActiveImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [openAccordion, setOpenAccordion] = useState<string | null>(
    "ingredient"
  );

  useEffect(() => {
    setActiveImage(0);
    setQuantity(1);
  }, [product.slug]);

  const toggleAccordion = (key: string) => {
    setOpenAccordion((prev) => (prev === key ? null : key));
  };

  return (
    <div className="bg-parchment">
      {/* Main Product Section matching 3b60efb0f2349c3997783ca4847520e0.webp */}
      <section className="mx-auto max-w-7xl px-6 pt-28 pb-12 lg:px-10 lg:pt-32 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Gallery */}
          <div className="lg:col-span-7 flex flex-col-reverse sm:flex-row gap-4">
            <div className="flex sm:flex-col gap-3 shrink-0">
              {product.gallery.map((imgSrc, idx) => (
                <button
                  key={`${product.slug}-${idx}`}
                  type="button"
                  onClick={() => setActiveImage(idx)}
                  aria-label={`Gambar ${idx + 1} ${product.name}`}
                  className={`size-20 overflow-hidden bg-linen border transition-colors cursor-pointer ${
                    activeImage === idx
                      ? "border-obsidian"
                      : "border-transparent hover:border-stone-border"
                  }`}
                >
                  <img
                    src={imgSrc}
                    alt=""
                    className="size-full object-cover"
                  />
                </button>
              ))}
            </div>

            <div className="flex-1 bg-linen">
              <img
                src={product.gallery[activeImage] ?? product.image}
                alt={`${product.number} ${product.name}`}
                className="block w-full h-auto"
              />
            </div>
          </div>

          {/* Right Info Column */}
          <div className="lg:col-span-5">
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-champagne-gold">
              {product.concentration} · {product.volume}
            </p>

            <div className="mt-2 flex items-baseline justify-between gap-4">
              <h1 className="font-serif text-4xl sm:text-5xl leading-tight font-normal text-obsidian">
                {product.number} {product.name}
              </h1>
              <span className="font-serif text-2xl tabular-nums text-obsidian shrink-0">
                {formatIDR(product.price)}
              </span>
            </div>

            <p className="mt-2 text-sm text-obsidian">{product.tagline}</p>

            <p className="mt-5 text-sm leading-relaxed text-umber-ink">
              {product.description}
            </p>

            {/* Scent Notes */}
            <div className="mt-7 border-t border-hairline pt-6">
              <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-taupe-muted">
                PIRAMIDA AROMA
              </p>
              <div className="mt-4 grid grid-cols-3 gap-4 text-xs">
                <div>
                  <p className="font-medium uppercase tracking-[0.12em] text-obsidian">
                    TOP
                  </p>
                  <ul className="mt-2 space-y-1 text-umber-ink">
                    {product.notes.top.map((n) => (
                      <li key={n}>{n}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="font-medium uppercase tracking-[0.12em] text-obsidian">
                    HEART
                  </p>
                  <ul className="mt-2 space-y-1 text-umber-ink">
                    {product.notes.heart.map((n) => (
                      <li key={n}>{n}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="font-medium uppercase tracking-[0.12em] text-obsidian">
                    BASE
                  </p>
                  <ul className="mt-2 space-y-1 text-umber-ink">
                    {product.notes.base.map((n) => (
                      <li key={n}>{n}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Accordions */}
            <div className="mt-7 border-t border-hairline divide-y divide-hairline">
              <div>
                <button
                  type="button"
                  onClick={() => toggleAccordion("ingredient")}
                  className="flex w-full items-center justify-between py-3.5 text-left text-[11px] font-medium uppercase tracking-[0.14em] text-obsidian cursor-pointer"
                >
                  <span>KISAH BAHAN</span>
                  <span className="text-base font-light">
                    {openAccordion === "ingredient" ? "−" : "+"}
                  </span>
                </button>
                {openAccordion === "ingredient" && (
                  <p className="pb-4 text-xs leading-relaxed text-umber-ink">
                    {product.ingredientStory}
                  </p>
                )}
              </div>

              <div>
                <button
                  type="button"
                  onClick={() => toggleAccordion("bottle")}
                  className="flex w-full items-center justify-between py-3.5 text-left text-[11px] font-medium uppercase tracking-[0.14em] text-obsidian cursor-pointer"
                >
                  <span>DESAIN BOTOL</span>
                  <span className="text-base font-light">
                    {openAccordion === "bottle" ? "−" : "+"}
                  </span>
                </button>
                {openAccordion === "bottle" && (
                  <p className="pb-4 text-xs leading-relaxed text-umber-ink">
                    {product.bottleDetails}
                  </p>
                )}
              </div>

              <div>
                <button
                  type="button"
                  onClick={() => toggleAccordion("details")}
                  className="flex w-full items-center justify-between py-3.5 text-left text-[11px] font-medium uppercase tracking-[0.14em] text-obsidian cursor-pointer"
                >
                  <span>DETAIL PRODUK</span>
                  <span className="text-base font-light">
                    {openAccordion === "details" ? "−" : "+"}
                  </span>
                </button>
                {openAccordion === "details" && (
                  <ul className="pb-4 space-y-1 text-xs text-umber-ink">
                    {product.specs.map((spec) => (
                      <li key={spec}>• {spec}</li>
                    ))}
                  </ul>
                )}
              </div>
            </div>

            {/* Stepper & Add to Cart */}
            <div className="mt-6 flex items-stretch gap-3">
              <div className="flex items-center border border-outline-muted bg-alabaster">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Kurangi jumlah"
                  className="flex items-center justify-center px-4 py-3 text-obsidian hover:bg-linen cursor-pointer"
                >
                  <RiSubtractLine className="size-3.5" aria-hidden="true" />
                </button>
                <span className="w-8 text-center text-xs tabular-nums text-obsidian">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Tambah jumlah"
                  className="flex items-center justify-center px-4 py-3 text-obsidian hover:bg-linen cursor-pointer"
                >
                  <RiAddLine className="size-3.5" aria-hidden="true" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => addItem(product, quantity)}
                className="flex-1 bg-charcoal py-3.5 text-xs uppercase tracking-[0.16em] text-white transition-colors hover:bg-obsidian cursor-pointer"
              >
                Tambah ke Tas
              </button>
            </div>

            <Link
              to="/collection"
              className="mt-3 block w-full border border-outline-muted py-3.5 text-center text-xs uppercase tracking-[0.16em] text-obsidian transition-colors hover:border-obsidian"
            >
              Jelajahi Koleksi
            </Link>
          </div>
        </div>
      </section>

      {/* Recommendations Row ("YOU MAY ALSO LOVE") */}
      <section className="mx-auto max-w-7xl px-6 pb-20 pt-6 lg:px-10">
        <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-obsidian">
          ANDA MUNGKIN JUGA MENYUKAI
        </p>

        <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {related.map((item) => (
            <div
              key={item.slug}
              className="flex items-stretch bg-sand-card/65 border border-hairline overflow-hidden"
            >
              <Link
                to={`/product/${item.slug}`}
                className="w-2/5 shrink-0 bg-linen overflow-hidden"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="size-full object-cover"
                />
              </Link>
              <div className="flex flex-1 flex-col justify-between p-4">
                <div>
                  <Link
                    to={`/product/${item.slug}`}
                    className="font-serif text-lg leading-snug text-obsidian hover:text-antique-gold"
                  >
                    {item.number} {item.name}
                  </Link>
                  <p className="mt-1 text-[11px] text-umber-ink line-clamp-2">
                    {item.tagline}
                  </p>
                </div>
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-xs font-medium tabular-nums text-obsidian">
                    {formatIDR(item.price)}
                  </span>
                  <button
                    type="button"
                    onClick={() => addItem(item, 1)}
                    aria-label={`Tambah ${item.name} ke tas`}
                    className="flex items-center justify-center text-obsidian hover:text-antique-gold cursor-pointer"
                  >
                    <RiAddLine className="size-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
