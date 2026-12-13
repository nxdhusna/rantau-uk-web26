import React, { useEffect, useRef, useState } from "react";

interface AnimatedStatValueProps {
  value: string;
  animate?: boolean;
  className?: string;
}

/**
 * Lightweight IntersectionObserver count-up for numeric statistics
 * (e.g. "42", "7", "5,800+", "7,400", "58", "31", "120").
 * Respects prefers-reduced-motion and preserves exact original formatting.
 */
export const AnimatedStatValue: React.FC<AnimatedStatValueProps> = ({
  value,
  animate = true,
  className = "",
}) => {
  const match = value.match(/^([^0-9]*)([0-9][0-9,]*)([^0-9]*)$/);
  const numericTarget = match ? parseInt(match[2].replace(/,/g, ""), 10) : null;
  const prefix = match ? match[1] : "";
  const suffix = match ? match[3] : "";
  const hasCommas = match ? match[2].includes(",") : false;

  const ref = useRef<HTMLSpanElement>(null);
  const [displayValue, setDisplayValue] = useState<string>(value);
  const hasAnimatedRef = useRef<boolean>(false);

  useEffect(() => {
    if (!animate || numericTarget === null || hasAnimatedRef.current) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") return;

    let frameId = 0;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting || hasAnimatedRef.current) return;
        hasAnimatedRef.current = true;
        observer.disconnect();

        const duration = numericTarget >= 1000 ? 950 : 700;
        const startTime = performance.now();

        const tick = (now: number) => {
          const elapsed = now - startTime;
          const progress = Math.min(elapsed / duration, 1);
          // Smooth ease-out cubic
          const eased = 1 - Math.pow(1 - progress, 3);
          const current = Math.round(eased * numericTarget);
          const formatted = hasCommas
            ? current.toLocaleString("en-GB")
            : String(current);
          setDisplayValue(`${prefix}${formatted}${suffix}`);

          if (progress < 1) {
            frameId = window.requestAnimationFrame(tick);
          } else {
            setDisplayValue(value);
          }
        };

        frameId = window.requestAnimationFrame(tick);
      },
      { threshold: 0.35 }
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
      if (frameId) window.cancelAnimationFrame(frameId);
    };
  }, [animate, numericTarget, prefix, suffix, hasCommas, value]);

  return (
    <span ref={ref} className={className} aria-label={value}>
      {displayValue}
    </span>
  );
};
