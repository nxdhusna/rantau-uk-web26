import React from "react";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { contentData, ModalType } from "../data/content";
import { HeroWauComposition, KampungRoofDivider } from "./BrandMark";

interface HeroSectionProps {
  onOpenModal: (modal: ModalType) => void;
  isPasarMalam: boolean;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onOpenModal,
  isPasarMalam,
}) => {
  const { about } = contentData;

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative bg-songket-dark text-[#F5F6FA] overflow-hidden"
    >
      {/* Subtle radial glow behind hero artwork */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -top-24 right-0 w-[520px] h-[520px] rounded-full blur-3xl transition-colors duration-300 ${
          isPasarMalam ? "bg-[#F5C400]/16" : "bg-[#B4182D]/15"
        }`}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left editorial copy column */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-6"
          >
            {/* Clean unboxed bilingual identity line */}
            <div className="space-y-1">
              <p className="text-sm font-semibold text-[#F5C400] tracking-wide">
                {about.full_name}
              </p>
              <p className="text-sm text-[#C8CFE3] italic font-display">
                {about.full_name_malay}
              </p>
            </div>

            <div className="space-y-3">
              <h1
                id="hero-heading"
                className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold leading-[1.1] tracking-tight text-[#F5F6FA]"
              >
                {about.name}.{" "}
                <span className="text-[#F5C400] block sm:inline">
                  {about.tagline}
                </span>
              </h1>
            </div>

            <p className="text-base sm:text-lg leading-relaxed text-[#DDE3F4] max-w-2xl">
              {about.summary}
            </p>

            {/* Unboxed founding metadata line */}
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[#C8CFE3]">
              <span>Founded {about.founded}</span>
              <span aria-hidden="true">·</span>
              <span>{about.based_in}</span>
            </div>

            {/* Hero Primary & Secondary CTAs */}
            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5 pt-2">
              <a
                href={about.hero_cta_primary.href}
                className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3.5 rounded-lg bg-[#F5C400] text-[#0B1033] text-sm sm:text-base font-semibold hover:bg-[#ffd226] active:scale-[0.99] transition-all text-center"
              >
                <span>{about.hero_cta_primary.label}</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={() => onOpenModal("member")}
                aria-label="Join Rantau UK membership form — it's free"
                className="inline-flex items-center justify-center min-h-[46px] px-6 py-3.5 rounded-lg border border-white/30 bg-white/5 text-[#F5F6FA] text-sm sm:text-base font-semibold hover:bg-white/12 hover:border-[#F5C400]/60 transition-all cursor-pointer text-center"
              >
                {about.hero_cta_secondary.label}
              </button>
            </div>
          </motion.div>

          {/* Right custom Wau & Kampung-UK Bridge artwork */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <HeroWauComposition />
          </motion.div>
        </div>
      </div>

      <KampungRoofDivider
        topColor="#0B1033"
        bottomColor={isPasarMalam ? "#0E1542" : "#F5F6FA"}
      />
    </section>
  );
};
