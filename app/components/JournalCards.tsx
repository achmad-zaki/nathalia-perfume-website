import { RiArrowRightLine } from "@remixicon/react";
import { Link } from "react-router";
import type { JournalArticle } from "~/data/journal";

interface CardProps {
  article: JournalArticle;
  headingAs?: "h2" | "h3";
  linkTo?: string;
}

export function SplitHorizontalCard({
  article,
  headingAs: Heading = "h2",
  linkTo,
}: CardProps) {
  const ctaClass = linkTo
    ? "mt-4 inline-flex items-center gap-2 text-xs text-obsidian hover:text-antique-gold"
    : "mt-5 inline-flex items-center gap-2 text-xs text-obsidian";

  return (
    <article className="bg-linen grid grid-cols-1 sm:grid-cols-2 flex-1 overflow-hidden">
      <div className="p-6 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-2 text-[10px] uppercase tracking-[0.14em] text-taupe-muted">
            <span>{article.category}</span>
            <span>{article.date}</span>
          </div>
          <Heading className="mt-3 font-serif text-xl leading-snug text-obsidian">
            {article.title}
          </Heading>
          <p className="mt-2 text-xs leading-relaxed text-umber-ink">
            {article.excerpt}
          </p>
        </div>
        {linkTo ? (
          <Link to={linkTo} className={ctaClass}>
            <span>{article.readLabel}</span>
            <RiArrowRightLine className="size-3.5" aria-hidden="true" />
          </Link>
        ) : (
          <p className={ctaClass}>
            <span>{article.readLabel}</span>
            <RiArrowRightLine className="size-3.5" aria-hidden="true" />
          </p>
        )}
      </div>
      <div className="aspect-square sm:aspect-auto overflow-hidden">
        <img
          src={article.image}
          alt={article.title}
          className="size-full object-cover transition-transform duration-500 hover:scale-[1.03]"
        />
      </div>
    </article>
  );
}

export function TallRightCard({
  article,
  headingAs: Heading = "h2",
  linkTo,
}: CardProps) {
  const ctaClass = linkTo
    ? "mt-6 inline-flex items-center gap-3 text-xs text-obsidian hover:text-antique-gold"
    : "mt-6 inline-flex items-center gap-2 text-xs text-obsidian";

  return (
    <article
      className={`relative overflow-hidden bg-linen flex flex-col justify-start ${
        linkTo ? "min-h-[380px]" : "min-h-[420px]"
      }`}
    >
      <img
        src={article.image}
        alt={article.title}
        className="absolute inset-0 size-full object-cover object-right-bottom"
      />
      <div className="relative z-10 p-7">
        <div className="flex items-center justify-between gap-4 text-[10px] uppercase tracking-[0.16em] text-taupe-muted">
          <span>{article.category}</span>
          <span>{article.date}</span>
        </div>
        <div className="max-w-[68%]">
          <Heading className="mt-4 font-serif text-3xl leading-snug text-obsidian">
            {article.title}
          </Heading>
          <p className="mt-3 text-xs leading-relaxed text-umber-ink">
            {article.excerpt}
          </p>
          {linkTo ? (
            <Link to={linkTo} className={ctaClass}>
              <span>{article.readLabel}</span>
              <RiArrowRightLine className="size-3.5" aria-hidden="true" />
            </Link>
          ) : (
            <p className={ctaClass}>
              <span>{article.readLabel}</span>
              <RiArrowRightLine className="size-3.5" aria-hidden="true" />
            </p>
          )}
        </div>
      </div>
    </article>
  );
}
