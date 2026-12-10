import { useState } from "react";
import type { Route } from "./+types/collection";
import { ProductCard } from "~/components/product-card";
import { PRODUCTS, type ScentCategory } from "~/data/products";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Koleksi — Nathalia Parfums" },
    {
      name: "description",
      content:
        "Jelajahi seluruh koleksi Eau de Parfum Nathalia Parfums dalam keluarga aroma Floral, Fresh, dan Woody & Amber.",
    },
  ];
}

const CATEGORIES: ("Semua" | ScentCategory)[] = [
  "Semua",
  "Floral",
  "Fresh",
  "Woody & Amber",
];

export default function Collection() {
  const [selectedCategory, setSelectedCategory] = useState<
    "Semua" | ScentCategory
  >("Semua");

  const filteredProducts =
    selectedCategory === "Semua"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === selectedCategory);

  return (
    <section className="bg-alabaster pt-28 pb-16 lg:pt-32 lg:pb-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Header matching reference b710badcfbaab1a421f8408586ea52ce.webp */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-hairline pb-8">
          <div>
            <h1 className="font-serif text-5xl sm:text-6xl font-normal tracking-[-0.01em] text-obsidian">
              Koleksi Kami
            </h1>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-umber-ink">
              Wewangian abadi yang diracik dengan intensi, dirancang untuk
              dirasakan secara intim—bukan sekadar diumumkan.
            </p>
          </div>

          {/* Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter kategori aroma"
            className="flex flex-wrap items-center gap-6 text-xs tracking-[0.08em] text-umber-ink"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`pb-1.5 transition-colors cursor-pointer ${
                    active
                      ? "text-obsidian border-b border-obsidian font-medium"
                      : "hover:text-obsidian"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Product Grid */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredProducts.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
