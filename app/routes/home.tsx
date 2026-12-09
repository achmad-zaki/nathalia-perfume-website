import { RiArrowRightLine } from "@remixicon/react";
import { Link } from "react-router";
import type { Route } from "./+types/home";
import { ProductCard } from "~/components/ProductCard";
import { Testimonials } from "~/components/Testimonials";
import { JOURNAL_ARTICLES } from "~/data/journal";
import { PRODUCTS } from "~/data/products";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Nathalia Parfums — Seni Kemewahan yang Tenang" },
    {
      name: "description",
      content:
        "Wewangian abadi yang diracik dengan intensi. Koleksi Eau de Parfum eksklusif dari Nathalia Parfums.",
    },
  ];
}

export default function Home() {
  const collectionPreview = PRODUCTS.slice(0, 4);
  const splitCards = JOURNAL_ARTICLES.filter(
    (a) => a.layout === "split-horizontal"
  );
  const tallRight = JOURNAL_ARTICLES.find((a) => a.layout === "tall-right");

  return (
    <div>
      {/* 1. HERO SECTION — Quiet Luxury Editorial */}
      <section className="relative min-h-dvh w-full overflow-hidden bg-alabaster">
        {/* Background Product Composition */}
        <img
          src="/images/Nathalia Fleur Vanille Perfume Elegance.png"
          alt="Nathalia Parfums No. 01 Fleur Vanille di atas batu travertine dan sutra hangat"
          className="absolute inset-0 size-full object-cover object-center lg:object-right"
        />
        {/* Soft Alabaster Left Scrim for Crisp Editorial Legibility */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-alabaster/95 via-alabaster/75 to-transparent lg:via-alabaster/45"
        />

        <div className="relative z-10 mx-auto flex min-h-dvh max-w-7xl flex-col justify-between px-6 py-16 lg:px-10 lg:py-20">
          <div className="my-auto max-w-xl pt-6">
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-antique-gold">
              NATHALIA PARFUMS
            </p>
            <h1 className="mt-4 font-serif text-5xl leading-[1.04] font-normal tracking-[-0.01em] text-obsidian sm:text-6xl lg:text-[74px]">
              Seni Kemewahan yang Tenang
            </h1>
            <p className="mt-6 max-w-md text-[15px] leading-relaxed text-umber-ink">
              Wewangian abadi yang diracik dengan intensi, dirancang untuk
              dirasakan secara intim—bukan sekadar diumumkan.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                to="/collection"
                className="inline-block bg-obsidian px-8 py-4 text-xs uppercase tracking-[0.14em] text-white transition-colors duration-150 hover:bg-charcoal/85"
              >
                Jelajahi Koleksi
              </Link>
              <Link
                to={`/product/${PRODUCTS[0].slug}`}
                className="inline-block border border-stone-border bg-alabaster/70 px-7 py-4 text-xs uppercase tracking-[0.14em] text-obsidian backdrop-blur-xs transition-colors duration-150 hover:border-obsidian"
              >
                Fleur Vanille No. 01
              </Link>
            </div>
          </div>

          {/* Bottom 3 Pillars */}
          <div className="pt-12 flex flex-wrap items-center gap-8 sm:gap-12 text-[11px] uppercase tracking-[0.22em] text-umber-ink">
            <span>ELEGANSI</span>
            <span>INTENSI</span>
            <span>ESENSI</span>
          </div>
        </div>
      </section>

      {/* 2. THE COLLECTION PREVIEW */}
      <section className="bg-alabaster py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-hairline pb-8">
            <div>
              <h2 className="font-serif text-4xl sm:text-5xl font-normal text-obsidian">
                Koleksi Kami
              </h2>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-umber-ink">
                Empat komposisi Eau de Parfum yang lahir dari bahan botani
                pilihan dan kesabaran proses maserasi.
              </p>
            </div>
            <Link
              to="/collection"
              className="text-xs uppercase tracking-[0.14em] text-obsidian border-b border-obsidian pb-1 self-start sm:self-auto transition-opacity hover:opacity-70"
            >
              Lihat Semua ({PRODUCTS.length})
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {collectionPreview.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>

          <div className="mt-14 flex justify-center">
            <Link
              to="/collection"
              className="border border-stone-border px-9 py-3.5 text-xs uppercase tracking-[0.14em] text-obsidian transition-colors duration-150 hover:bg-obsidian hover:text-white hover:border-obsidian"
            >
              Jelajahi Seluruh Koleksi
            </Link>
          </div>
        </div>
      </section>

      {/* 3. EDITORIAL JOURNAL PREVIEW */}
      <section className="bg-alabaster py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-10">
            <div>
              <h2 className="font-serif text-4xl sm:text-5xl font-normal text-obsidian">
                Jurnal Editorial
              </h2>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-umber-ink">
                Kisah tentang aroma, keahlian meracik, dan ritme hidup yang
                lebih penuh intensi.
              </p>
            </div>
            <Link
              to="/journal"
              className="text-xs uppercase tracking-[0.14em] text-obsidian border-b border-obsidian pb-1 self-start sm:self-auto hover:opacity-70"
            >
              Baca Semua Artikel
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Center Stack: Two Split Horizontal Cards */}
            <div className="flex flex-col gap-6">
              {splitCards.map((article) => (
                <article
                  key={article.slug}
                  className="bg-linen grid grid-cols-1 sm:grid-cols-2 flex-1 overflow-hidden"
                >
                  <div className="p-6 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2 text-[10px] uppercase tracking-[0.14em] text-taupe-muted">
                        <span>{article.category}</span>
                        <span>{article.date}</span>
                      </div>
                      <h3 className="mt-3 font-serif text-xl leading-snug text-obsidian">
                        {article.title}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-umber-ink">
                        {article.excerpt}
                      </p>
                    </div>
                    <Link
                      to="/journal"
                      className="mt-4 inline-flex items-center gap-2 text-xs text-obsidian hover:text-antique-gold"
                    >
                      <span>{article.readLabel}</span>
                      <RiArrowRightLine className="size-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                  <div className="aspect-square sm:aspect-auto overflow-hidden">
                    <img
                      src={article.image}
                      alt={article.title}
                      className="size-full object-cover"
                    />
                  </div>
                </article>
              ))}
            </div>

            {/* Right Tall Editorial Card */}
            {tallRight && (
              <article className="relative overflow-hidden bg-linen min-h-[380px] flex flex-col justify-start">
                <img
                  src={tallRight.image}
                  alt={tallRight.title}
                  className="absolute inset-0 size-full object-cover object-right-bottom"
                />
                <div className="relative z-10 p-7">
                  <div className="flex items-center justify-between gap-4 text-[10px] uppercase tracking-[0.16em] text-taupe-muted">
                    <span>{tallRight.category}</span>
                    <span>{tallRight.date}</span>
                  </div>
                  <div className="max-w-[68%]">
                    <h3 className="mt-4 font-serif text-3xl leading-snug text-obsidian">
                      {tallRight.title}
                    </h3>
                    <p className="mt-3 text-xs leading-relaxed text-umber-ink">
                      {tallRight.excerpt}
                    </p>
                    <Link
                      to="/journal"
                      className="mt-6 inline-flex items-center gap-3 text-xs text-obsidian hover:text-antique-gold"
                    >
                      <span>{tallRight.readLabel}</span>
                      <RiArrowRightLine className="size-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            )}
          </div>
        </div>
      </section>

      {/* 4. TESTIMONIALS */}
      <Testimonials />

      {/* 5. ABOUT / FILOSOFI (#tentang) */}
      <section
        id="tentang"
        className="border-t border-hairline bg-parchment py-20 lg:py-24"
      >
        <div className="mx-auto max-w-4xl px-6 text-center">
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-antique-gold">
            TENTANG RUMAH PARFUM
          </p>
          <h2 className="mt-4 font-serif text-3xl sm:text-5xl font-normal leading-tight text-obsidian">
            &ldquo;Kemewahan sejati tidak pernah tergesa-gesa; ia menetap
            perlahan dalam ingatan.&rdquo;
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-sm leading-relaxed text-umber-ink">
            Nathalia Parfums berdiri di atas keyakinan bahwa wewangian adalah
            arsitektur tak kasatmata. Setiap botol diracik dalam jumlah terbatas
            dengan bahan botani terkurasi, menghadirkan keseimbangan antara
            kemurnian alam dan ketenangan desain kontemporer.
          </p>
        </div>
      </section>
    </div>
  );
}
