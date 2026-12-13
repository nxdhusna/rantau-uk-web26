import React, { useRef, useState } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { contentData } from "../data/content";
import { HistoryIllustration } from "./HistoryIllustrations";

export const HistorySection: React.FC = () => {
  const { history } = contentData;
  const [selectedYear, setSelectedYear] = useState<number>(
    history.milestones[0].year
  );
  const timelineRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 70%"],
  });

  const smoothScaleY = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 28,
    restDelta: 0.001,
  });

  const handleYearJump = (year: number) => {
    setSelectedYear(year);
    const el = document.getElementById(`milestone-${year}`);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  return (
    <section
      id="history"
      aria-labelledby="history-heading"
      className="py-16 sm:py-24 bg-royal-batik-alt border-y border-[#0B1033]/8 dark:border-[#F5C400]/25 transition-colors duration-300"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.35 }}
          className="max-w-3xl space-y-3"
        >
          <p className="text-sm font-semibold text-[#B4182D] dark:text-[#F5C400]">
            02. History
          </p>
          <h2
            id="history-heading"
            className="font-display text-3xl sm:text-4xl font-semibold text-[#0B1033] dark:text-[#F5F6FA]"
          >
            {history.intro}
          </h2>
        </motion.div>

        {/* Interactive Chronological Year Selector */}
        <div
          aria-label="Jump to milestone year"
          className="flex flex-wrap sm:flex-nowrap items-center gap-2 sm:overflow-x-auto pb-1"
        >
          {history.milestones.map((m) => {
            const isSelected = selectedYear === m.year;
            return (
              <button
                key={m.year}
                type="button"
                aria-pressed={isSelected}
                aria-label={`Jump to ${m.year} milestone: ${m.title}`}
                onClick={() => handleYearJump(m.year)}
                className={`min-h-[44px] sm:min-h-0 px-4 py-2 rounded-lg text-sm font-semibold tabular-nums transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0 ${
                  isSelected
                    ? "bg-[#0B1033] text-[#F5C400] dark:bg-[#F5C400] dark:text-[#0B1033]"
                    : "bg-[#F5F6FA] dark:bg-[#131A4A] text-[#0B1033] dark:text-[#DDE3F4] hover:bg-[#0B1033]/10 dark:hover:bg-[#1C2561] border border-transparent dark:border-[#F5C400]/25"
                }`}
              >
                {m.year}
              </button>
            );
          })}
        </div>

        {/* Chronological Timeline with Animated GPU SVG Connecting Spine (1998–2026) */}
        <div ref={timelineRef} className="relative pl-7 md:pl-0">
          {/* Background static SVG track */}
          <svg
            aria-hidden="true"
            viewBox="0 0 8 100"
            preserveAspectRatio="none"
            className="pointer-events-none absolute top-3 bottom-3 left-2.5 md:left-1/2 md:-translate-x-1/2 w-2 h-[calc(100%-1.5rem)] overflow-visible"
          >
            <line
              x1="4"
              y1="0"
              x2="4"
              y2="100"
              stroke="currentColor"
              strokeWidth="2"
              strokeDasharray="3 3"
              vectorEffect="non-scaling-stroke"
              className="text-[#0B1033]/18 dark:text-[#F5C400]/25"
            />
          </svg>

          {/* Animated scroll-driven GPU scaleY progress SVG line */}
          <motion.svg
            aria-hidden="true"
            viewBox="0 0 8 100"
            preserveAspectRatio="none"
            style={{ scaleY: smoothScaleY, originY: 0 }}
            className="pointer-events-none absolute top-3 bottom-3 left-2.5 md:left-1/2 md:-translate-x-1/2 w-2 h-[calc(100%-1.5rem)] overflow-visible will-change-transform"
          >
            <line
              x1="4"
              y1="0"
              x2="4"
              y2="100"
              stroke="currentColor"
              strokeWidth="2.6"
              vectorEffect="non-scaling-stroke"
              className="text-[#B4182D] dark:text-[#F5C400]"
            />
          </motion.svg>

          <ol className="grid grid-cols-1 md:grid-cols-2 gap-y-8 md:gap-x-14 lg:gap-x-16">
            {history.milestones.map((milestone, index) => {
              const isFocused = selectedYear === milestone.year;
              const isRightCol = index % 2 === 1;
              return (
                <motion.li
                  key={milestone.year}
                  id={`milestone-${milestone.year}`}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, delay: (index % 2) * 0.07 }}
                  className={`relative ${isRightCol ? "md:mt-10" : ""}`}
                >
                  {/* Milestone spine connector node */}
                  <span
                    aria-hidden="true"
                    className={`absolute top-6 w-3.5 h-3.5 rounded-full border-2 transition-transform duration-200 ${
                      isFocused
                        ? "scale-125 bg-[#F5C400] border-[#B4182D] dark:border-[#0B1033]"
                        : "bg-[#B4182D] dark:bg-[#F5C400] border-white dark:border-[#0B1033]"
                    } -left-[1.6rem] md:left-auto ${
                      isRightCol
                        ? "md:-left-[2.2rem] lg:-left-[2.45rem]"
                        : "md:-right-[2.2rem] lg:-right-[2.45rem]"
                    }`}
                  />

                  <article
                    className={`pasar-card group rounded-xl overflow-hidden border transition-all duration-200 bg-[#F5F6FA] dark:bg-[#131A4A] flex flex-col ${
                      isFocused
                        ? "border-[#0B1033] dark:border-[#F5C400] ring-1 ring-[#0B1033]/20 dark:ring-[#F5C400]/40"
                        : "border-[#0B1033]/12 dark:border-[#F5C400]/25 hover:border-[#0B1033]/35 dark:hover:border-[#F5C400]/60"
                    }`}
                  >
                    {/* Bespoke 16:10 milestone illustration */}
                    <div className="aspect-[16/9.5] w-full overflow-hidden bg-[#0B1033]">
                      <HistoryIllustration
                        year={milestone.year}
                        title={milestone.title}
                      />
                    </div>

                    {/* Milestone copy */}
                    <div className="p-6 flex-1 flex flex-col gap-2.5">
                      <div className="flex items-center gap-2 text-sm">
                        <span className="font-display font-bold text-lg text-[#B4182D] dark:text-[#F5C400] tabular-nums">
                          {milestone.year}
                        </span>
                        <span
                          className="text-[#475069] dark:text-[#C8CFE3]"
                          aria-hidden="true"
                        >
                          ·
                        </span>
                        <span className="text-xs font-medium text-[#475069] dark:text-[#C8CFE3]">
                          Milestone {index + 1} of {history.milestones.length}
                        </span>
                      </div>

                      <h3 className="font-display text-xl font-semibold text-[#0B1033] dark:text-[#F5F6FA]">
                        {milestone.title}
                      </h3>

                      <p className="text-sm sm:text-base leading-relaxed text-[#2C3553] dark:text-[#DDE3F4]">
                        {milestone.body}
                      </p>
                    </div>
                  </article>
                </motion.li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
};
