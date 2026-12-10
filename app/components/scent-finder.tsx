import { RiArrowLeftLine, RiArrowRightLine, RiRefreshLine } from "@remixicon/react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { useCart } from "~/context/cart-context";
import { formatIDR, PRODUCTS, type Product } from "~/data/products";
import { SCENT_QUIZ } from "~/data/scent-quiz";

function getRecommendedProduct(answers: number[]): Product {
  const tally = new Map<string, number>();

  answers.forEach((optIdx, questionIdx) => {
    const option = SCENT_QUIZ[questionIdx]?.options[optIdx];
    if (!option) return;
    option.scores.forEach((slug) => {
      tally.set(slug, (tally.get(slug) ?? 0) + 1);
    });
  });

  return PRODUCTS.reduce((best, product) =>
    (tally.get(product.slug) ?? 0) > (tally.get(best.slug) ?? 0)
      ? product
      : best
  );
}

export function ScentFinder() {
  const { addItem } = useCart();
  const shouldReduceMotion = useReducedMotion();

  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);

  const hasInteractedRef = useRef(false);
  const stepFocusRef = useRef<HTMLHeadingElement | null>(null);

  const isResultStep = step >= SCENT_QUIZ.length;
  const currentQuestion = !isResultStep ? SCENT_QUIZ[step] : null;
  const recommended = isResultStep ? getRecommendedProduct(answers) : null;

  useEffect(() => {
    if (!hasInteractedRef.current) return;
    stepFocusRef.current?.focus();
  }, [step]);

  function handleSelectOption(optionIndex: number) {
    hasInteractedRef.current = true;
    const nextAnswers = [...answers];
    nextAnswers[step] = optionIndex;
    setAnswers(nextAnswers);
    setStep((prev) => prev + 1);
  }

  function handleBack() {
    if (step <= 0) return;
    hasInteractedRef.current = true;
    setStep((prev) => prev - 1);
  }

  function handleReset() {
    hasInteractedRef.current = true;
    setAnswers([]);
    setStep(0);
  }

  const transition = shouldReduceMotion
    ? { duration: 0 }
    : { duration: 0.22, ease: "easeOut" as const };

  return (
    <section
      id="temukan-aroma"
      className="border-t border-hairline bg-parchment py-20 lg:py-28 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
          {/* Left Editorial Intro */}
          <div className="lg:col-span-5">
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-antique-gold">
              SCENT FINDER
            </p>
            <h2 className="mt-4 font-serif text-4xl font-normal leading-tight text-obsidian sm:text-5xl">
              Temukan Aroma Anda
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-umber-ink">
              Belum sempat mencoba langsung? Jawab tiga pertanyaan singkat ini
              untuk menemukan komposisi Eau de Parfum yang paling selaras dengan
              ritme dan karakter Anda.
            </p>
          </div>

          {/* Right Interactive Quiz / Result Card */}
          <div className="lg:col-span-7">
            <div className="border border-stone-border/80 bg-alabaster p-6 sm:p-10">
              <AnimatePresence mode="wait">
                {currentQuestion ? (
                  <motion.div
                    key={currentQuestion.id}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={shouldReduceMotion ? undefined : { opacity: 0, y: -6 }}
                    transition={transition}
                  >
                    <fieldset>
                      <div className="flex items-center justify-between border-b border-hairline pb-4">
                        <span className="tabular-nums text-[11px] font-medium uppercase tracking-[0.2em] text-antique-gold">
                          {String(step + 1).padStart(2, "0")} /{" "}
                          {String(SCENT_QUIZ.length).padStart(2, "0")}
                        </span>
                        {step > 0 && (
                          <button
                            type="button"
                            onClick={handleBack}
                            className="inline-flex items-center gap-1.5 text-xs text-umber-ink transition-colors hover:text-obsidian cursor-pointer"
                          >
                            <RiArrowLeftLine
                              className="size-3.5"
                              aria-hidden="true"
                            />
                            <span>Kembali</span>
                          </button>
                        )}
                      </div>

                      <legend className="sr-only">
                        {currentQuestion.title}
                      </legend>
                      <h3
                        ref={stepFocusRef}
                        tabIndex={-1}
                        className="mt-6 font-serif text-2xl font-normal leading-snug text-obsidian focus:outline-none sm:text-3xl"
                      >
                        {currentQuestion.title}
                      </h3>

                      <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                        {currentQuestion.options.map((option, idx) => {
                          const isSelected = answers[step] === idx;
                          return (
                            <button
                              key={option.label}
                              type="button"
                              aria-pressed={isSelected}
                              onClick={() => handleSelectOption(idx)}
                              className={`flex items-center justify-between border px-5 py-4 text-left text-sm transition-colors duration-150 cursor-pointer ${isSelected
                                  ? "border-obsidian bg-obsidian text-white"
                                  : "border-stone-border bg-parchment/60 text-obsidian hover:border-obsidian hover:bg-obsidian hover:text-white"
                                }`}
                            >
                              <span>{option.label}</span>
                              <RiArrowRightLine
                                className="size-4 shrink-0 opacity-60"
                                aria-hidden="true"
                              />
                            </button>
                          );
                        })}
                      </div>
                    </fieldset>
                  </motion.div>
                ) : recommended ? (
                  <motion.div
                    key="quiz-result"
                    aria-live="polite"
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={shouldReduceMotion ? undefined : { opacity: 0, y: -6 }}
                    transition={transition}
                  >
                    <div className="flex items-center justify-between border-b border-hairline pb-4">
                      <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-antique-gold">
                        REKOMENDASI UNTUK ANDA
                      </span>
                      <button
                        type="button"
                        onClick={handleReset}
                        className="inline-flex items-center gap-1.5 text-xs text-umber-ink transition-colors hover:text-obsidian cursor-pointer"
                      >
                        <RiRefreshLine
                          className="size-3.5"
                          aria-hidden="true"
                        />
                        <span>Ulangi</span>
                      </button>
                    </div>

                    <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-12 sm:items-center">
                      <div className="sm:col-span-5 bg-linen overflow-hidden">
                        <Link
                          to={`/product/${recommended.slug}`}
                          className="block"
                        >
                          <img
                            src={recommended.image}
                            alt={`${recommended.number} ${recommended.name}`}
                            className="block w-full h-auto object-cover"
                          />
                        </Link>
                      </div>

                      <div className="sm:col-span-7">
                        <p className="text-[11px] uppercase tracking-[0.18em] text-taupe-muted">
                          {recommended.number} · {recommended.category}
                        </p>
                        <h3
                          ref={stepFocusRef}
                          tabIndex={-1}
                          className="mt-1.5 font-serif text-3xl font-normal text-obsidian focus:outline-none"
                        >
                          {recommended.name}
                        </h3>
                        <p className="mt-1 text-sm text-umber-ink">
                          {recommended.tagline}
                        </p>

                        <dl className="mt-4 space-y-1.5 border-y border-hairline py-3.5 text-xs">
                          <div className="flex justify-between gap-4">
                            <dt className="uppercase tracking-[0.12em] text-taupe-muted">
                              Atas
                            </dt>
                            <dd className="text-right text-obsidian">
                              {recommended.notes.top.join(", ")}
                            </dd>
                          </div>
                          <div className="flex justify-between gap-4">
                            <dt className="uppercase tracking-[0.12em] text-taupe-muted">
                              Tengah
                            </dt>
                            <dd className="text-right text-obsidian">
                              {recommended.notes.heart.join(", ")}
                            </dd>
                          </div>
                          <div className="flex justify-between gap-4">
                            <dt className="uppercase tracking-[0.12em] text-taupe-muted">
                              Dasar
                            </dt>
                            <dd className="text-right text-obsidian">
                              {recommended.notes.base.join(", ")}
                            </dd>
                          </div>
                        </dl>

                        <p className="mt-4 font-serif text-xl text-obsidian tabular-nums">
                          {formatIDR(recommended.price)}
                        </p>

                        <div className="mt-5 flex flex-wrap items-center gap-3">
                          <button
                            type="button"
                            onClick={() => addItem(recommended, 1)}
                            className="bg-obsidian px-6 py-3 text-xs uppercase tracking-[0.14em] text-white transition-colors duration-150 hover:bg-charcoal/85 cursor-pointer"
                          >
                            Tambah ke Tas
                          </button>
                          <Link
                            to={`/product/${recommended.slug}`}
                            className="border border-stone-border px-6 py-3 text-xs uppercase tracking-[0.14em] text-obsidian transition-colors duration-150 hover:border-obsidian"
                          >
                            Lihat Detail
                          </Link>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
