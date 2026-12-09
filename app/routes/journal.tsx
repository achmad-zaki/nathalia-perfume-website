import { RiArrowRightLine } from "@remixicon/react";
import { useState } from "react";
import type { Route } from "./+types/journal";
import {
  SplitHorizontalCard,
  TallRightCard,
} from "~/components/JournalCards";
import {
  JOURNAL_ARTICLES,
  JOURNAL_CATEGORIES,
  type JournalArticle,
  type JournalCategory,
} from "~/data/journal";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Jurnal — Nathalia Parfums" },
    {
      name: "description",
      content:
        "Kisah tentang aroma, keahlian meracik parfum, dan inspirasi gaya hidup yang penuh intensi dari Nathalia Parfums.",
    },
  ];
}

function DarkBannerCard({ article }: { article: JournalArticle }) {
  return (
    <article className="relative min-h-[240px] overflow-hidden bg-espresso-overlay text-white flex flex-col justify-between p-7">
      <img
        src={article.image}
        alt={article.title}
        className="absolute inset-0 size-full object-cover opacity-45"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-espresso-overlay/65"
      />
      <div className="relative z-10 flex items-center justify-between text-[10px] uppercase tracking-[0.16em] text-alabaster/80">
        <span>{article.category}</span>
        <span>{article.date}</span>
      </div>
      <div className="relative z-10 mt-8 max-w-xs">
        <h2 className="font-serif text-2xl leading-snug text-white">
          {article.title}
        </h2>
        <p className="mt-2 text-xs leading-relaxed text-alabaster/85">
          {article.excerpt}
        </p>
        <p className="mt-5 inline-flex items-center gap-2 text-xs text-white/95">
          <span>{article.readLabel}</span>
          <RiArrowRightLine className="size-3.5" aria-hidden="true" />
        </p>
      </div>
    </article>
  );
}

function StandardCard({ article }: { article: JournalArticle }) {
  return (
    <article className="bg-linen flex flex-col overflow-hidden">
      <div className="aspect-[4/3] overflow-hidden">
        <img
          src={article.image}
          alt={article.title}
          className="size-full object-cover transition-transform duration-500 hover:scale-[1.03]"
        />
      </div>
      <div className="flex flex-1 flex-col justify-between p-7">
        <div>
          <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.16em] text-taupe-muted">
            <span>{article.category}</span>
            <span>{article.date}</span>
          </div>
          <h2 className="mt-3 font-serif text-2xl leading-snug text-obsidian">
            {article.title}
          </h2>
          <p className="mt-2.5 text-xs leading-relaxed text-umber-ink">
            {article.excerpt}
          </p>
        </div>
        <p className="mt-6 inline-flex items-center gap-2 text-xs text-obsidian">
          <span>{article.readLabel}</span>
          <RiArrowRightLine className="size-3.5" aria-hidden="true" />
        </p>
      </div>
    </article>
  );
}

export default function Journal() {
  const [selectedCategory, setSelectedCategory] =
    useState<JournalCategory>("Semua");

  const filteredArticles =
    selectedCategory === "Semua"
      ? JOURNAL_ARTICLES
      : JOURNAL_ARTICLES.filter((a) => a.category === selectedCategory);

  const splitCards = JOURNAL_ARTICLES.filter(
    (a) => a.layout === "split-horizontal"
  );
  const tallRight = JOURNAL_ARTICLES.find((a) => a.layout === "tall-right");
  const darkBanners = JOURNAL_ARTICLES.filter(
    (a) => a.layout === "dark-banner"
  );

  return (
    <section className="bg-alabaster pt-28 pb-16 lg:pt-32 lg:pb-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Header matching 45d1745ca594732d08a06bd896174397.webp */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-hairline pb-8">
          <div>
            <h1 className="font-serif text-5xl sm:text-6xl font-normal tracking-[-0.01em] text-obsidian">
              Jurnal
            </h1>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-umber-ink">
              Kisah tentang aroma, keahlian meracik, dan penemuan. Bacaan abadi
              untuk hidup yang lebih penuh intensi.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter kategori jurnal"
            className="flex flex-wrap items-center gap-6 text-xs tracking-[0.06em] text-umber-ink"
          >
            {JOURNAL_CATEGORIES.map((category) => {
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

        {selectedCategory === "Semua" ? (
          <>
            {/* Top Editorial Bento Grid matching 45d1745ca594732d08a06bd896174397.webp */}
            <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
              <div className="flex flex-col gap-6">
                {splitCards.map((article) => (
                  <SplitHorizontalCard key={article.slug} article={article} />
                ))}
              </div>

              {tallRight && <TallRightCard article={tallRight} />}
            </div>

            {darkBanners.length > 0 && (
              <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                {darkBanners.map((article) => (
                  <DarkBannerCard key={article.slug} article={article} />
                ))}
              </div>
            )}
          </>
        ) : (
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredArticles.map((article) =>
              article.layout === "dark-banner" ? (
                <DarkBannerCard key={article.slug} article={article} />
              ) : (
                <StandardCard key={article.slug} article={article} />
              )
            )}
          </div>
        )}
      </div>
    </section>
  );
}
