import { RiArrowRightLine } from "@remixicon/react";
import { useState } from "react";
import type { Route } from "./+types/journal";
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

  const tallLeft = JOURNAL_ARTICLES.find((a) => a.layout === "tall-left");
  const splitCards = JOURNAL_ARTICLES.filter(
    (a) => a.layout === "split-horizontal"
  );
  const tallRight = JOURNAL_ARTICLES.find((a) => a.layout === "tall-right");
  const darkBanners = JOURNAL_ARTICLES.filter(
    (a) => a.layout === "dark-banner"
  );

  return (
    <section className="bg-alabaster py-16 lg:py-24">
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
            <div
              className={`mt-12 grid grid-cols-1 gap-6 ${
                tallLeft ? "lg:grid-cols-3" : "lg:grid-cols-2"
              }`}
            >
              {tallLeft && (
                <article className="bg-linen flex flex-col overflow-hidden">
                  <div className="aspect-[4/3.6] overflow-hidden">
                    <img
                      src={tallLeft.image}
                      alt={tallLeft.title}
                      className="size-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-7">
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.16em] text-taupe-muted">
                        {tallLeft.category}
                      </p>
                      <h2 className="mt-2.5 font-serif text-2xl leading-snug text-obsidian">
                        {tallLeft.title}
                      </h2>
                      <p className="mt-2.5 text-xs leading-relaxed text-umber-ink">
                        {tallLeft.excerpt}
                      </p>
                    </div>
                    <p className="mt-6 flex items-center justify-end gap-2 text-xs text-obsidian">
                      <span>{tallLeft.readLabel}</span>
                      <RiArrowRightLine className="size-3.5" aria-hidden="true" />
                    </p>
                  </div>
                </article>
              )}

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
                        <h2 className="mt-3 font-serif text-xl leading-snug text-obsidian">
                          {article.title}
                        </h2>
                        <p className="mt-2 text-xs leading-relaxed text-umber-ink">
                          {article.excerpt}
                        </p>
                      </div>
                      <p className="mt-5 inline-flex items-center gap-2 text-xs text-obsidian">
                        <span>{article.readLabel}</span>
                        <RiArrowRightLine className="size-3.5" aria-hidden="true" />
                      </p>
                    </div>
                    <div className="aspect-square sm:aspect-auto overflow-hidden">
                      <img
                        src={article.image}
                        alt={article.title}
                        className="size-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                      />
                    </div>
                  </article>
                ))}
              </div>

              {tallRight && (
                <article className="relative overflow-hidden bg-linen min-h-[420px] flex flex-col justify-start">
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
                      <h2 className="mt-4 font-serif text-3xl leading-snug text-obsidian">
                        {tallRight.title}
                      </h2>
                      <p className="mt-3 text-xs leading-relaxed text-umber-ink">
                        {tallRight.excerpt}
                      </p>
                      <p className="mt-6 inline-flex items-center gap-2 text-xs text-obsidian">
                        <span>{tallRight.readLabel}</span>
                        <RiArrowRightLine
                          className="size-3.5"
                          aria-hidden="true"
                        />
                      </p>
                    </div>
                  </div>
                </article>
              )}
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
