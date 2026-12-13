import React, { useState } from "react";
import { motion } from "motion/react";
import { MapPin } from "lucide-react";
import { contentData } from "../data/content";
import { AnimatedStatValue } from "./AnimatedCounter";
import { CommitteeAvatar } from "./CommitteeAvatars";
import { CHAPTER_HUB_INFO, UKChaptersVisual } from "./FestivalArtwork";

interface AboutSectionProps {
  isPasarMalam: boolean;
}

const CHAPTER_CONTEXT: Record<string, string> = {
  "London & South East":
    "Where Rantau UK began in 1998 and home to Festival Rantau at Riverside Fields.",
  Midlands:
    "Home to Birmingham's affiliated associations and the Midlands family programme.",
  "North West":
    "Connecting Manchester's campus societies, families and community associations since 2006.",
  "Yorkshire & North East":
    "Supporting students and families across Leeds and the North East, including Arrival Buddies.",
  Scotland:
    "Linking Malaysian societies from Glasgow to Aberdeen, hosting annual community iftars.",
  Wales:
    "Anchoring community ties in Cardiff and across Wales alongside our volunteer welfare rota.",
  "South West":
    "Connecting Malaysians from Bristol to Plymouth across campus societies and regional groups.",
};

const CHAPTER_CITY_BASES: Record<string, string[]> = {
  "London & South East": ["London"],
  Midlands: ["Birmingham"],
  "North West": ["Manchester"],
  "Yorkshire & North East": ["Leeds"],
  Scotland: ["Glasgow"],
  Wales: ["Cardiff"],
  "South West": ["Bristol"],
};

export const AboutSection: React.FC<AboutSectionProps> = ({ isPasarMalam }) => {
  const { about, committee } = contentData;
  const [activeChapter, setActiveChapter] = useState<string>(about.chapters[0]);

  const regionalMembers = committee.members.filter((m) =>
    (CHAPTER_CITY_BASES[activeChapter] || []).includes(m.uk_base)
  );

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="py-16 sm:py-24 bg-songket-light transition-colors duration-300"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Intro & Name Meaning */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5 space-y-4">
            <p className="text-sm font-semibold text-[#B4182D] dark:text-[#F5C400]">
              01. What is Rantau UK
            </p>
            <h2
              id="about-heading"
              className="font-display text-3xl sm:text-4xl font-semibold text-[#0B1033] dark:text-[#F5F6FA] leading-tight"
            >
              Why we call ourselves{" "}
              <span className="italic text-[#B4182D] dark:text-[#F5C400]">
                anak rantau
              </span>
            </h2>
            <p className="text-sm text-[#475069] dark:text-[#C8CFE3] flex items-center gap-2 pt-1">
              <MapPin
                className="w-4 h-4 text-[#B4182D] dark:text-[#F5C400] shrink-0"
                aria-hidden="true"
              />
              <span>{about.based_in}</span>
            </p>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <blockquote className="pasar-card font-display text-xl sm:text-2xl leading-relaxed text-[#0B1033] dark:text-[#F5F6FA] bg-white dark:bg-[#131A4A] p-6 sm:p-8 rounded-xl border border-[#0B1033]/10 dark:border-[#F5C400]/30">
              {about.name_meaning}
            </blockquote>

            <p className="text-base sm:text-lg leading-relaxed text-[#2C3553] dark:text-[#DDE3F4]">
              {about.description}
            </p>
          </div>
        </div>

        {/* All 5 Key Facts Stat Cards */}
        <div
          aria-label="Rantau UK key facts"
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5"
        >
          {about.key_facts.map((fact, idx) => (
            <motion.div
              key={fact.label}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              className="pasar-card bg-white dark:bg-[#131A4A] rounded-xl border border-[#0B1033]/10 dark:border-[#F5C400]/25 p-5 sm:p-6 flex flex-col justify-between gap-2"
            >
              <AnimatedStatValue
                value={fact.value}
                animate={fact.value !== "1998"}
                className="font-display text-3xl sm:text-4xl font-bold text-[#0B1033] dark:text-[#F5C400] tabular-nums tracking-tight"
              />
              <span className="text-sm text-[#475069] dark:text-[#DDE3F4] leading-snug">
                {fact.label}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Interactive Showcase of all 7 UK Chapters + Regional Committee Member */}
        <div className="pasar-card bg-white dark:bg-[#131A4A] rounded-2xl border border-[#0B1033]/10 dark:border-[#F5C400]/35 p-6 sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-2">
                <p className="text-sm font-semibold text-[#B4182D] dark:text-[#F5C400]">
                  7 Regional Chapters
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#0B1033] dark:text-[#F5F6FA]">
                  From Aberdeen to Plymouth
                </h3>
                <p className="text-sm sm:text-base text-[#475069] dark:text-[#C8CFE3]">
                  Select any chapter node on the UK map or below to see its
                  regional focus and which Rantau UK committee member is based
                  there.
                </p>
              </div>

              {/* Interactive chapter selector buttons */}
              <div
                role="tablist"
                aria-label="Rantau UK regional chapters"
                className="flex flex-wrap gap-2"
              >
                {about.chapters.map((chapter, idx) => {
                  const isActive = activeChapter === chapter;
                  const tabId = `chapter-tab-${idx}`;
                  const handleKeyDown = (
                    e: React.KeyboardEvent<HTMLButtonElement>
                  ) => {
                    let nextIdx: number | null = null;
                    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
                      nextIdx = (idx + 1) % about.chapters.length;
                    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
                      nextIdx =
                        (idx - 1 + about.chapters.length) %
                        about.chapters.length;
                    } else if (e.key === "Home") {
                      nextIdx = 0;
                    } else if (e.key === "End") {
                      nextIdx = about.chapters.length - 1;
                    }
                    if (nextIdx !== null) {
                      e.preventDefault();
                      setActiveChapter(about.chapters[nextIdx]);
                      document.getElementById(`chapter-tab-${nextIdx}`)?.focus();
                    }
                  };

                  return (
                    <button
                      key={chapter}
                      id={tabId}
                      type="button"
                      role="tab"
                      tabIndex={isActive ? 0 : -1}
                      aria-selected={isActive}
                      aria-controls="chapter-tabpanel"
                      aria-label={`View ${chapter} regional chapter details`}
                      onClick={() => setActiveChapter(chapter)}
                      onKeyDown={handleKeyDown}
                      className={`min-h-[44px] sm:min-h-0 px-3.5 sm:px-4 py-2.5 rounded-lg text-sm font-medium transition-all cursor-pointer max-w-full ${
                        isActive
                          ? "bg-[#0B1033] text-[#F5C400] dark:bg-[#F5C400] dark:text-[#0B1033] font-semibold"
                          : "bg-[#F5F6FA] dark:bg-[#0B1033] text-[#0B1033] dark:text-[#DDE3F4] hover:bg-[#0B1033]/8 dark:hover:bg-[#1C2561] border border-transparent dark:border-[#F5C400]/20"
                      }`}
                    >
                      {chapter}
                    </button>
                  );
                })}
              </div>

              {/* Active chapter readout + Regional Committee Representative(s) */}
              <div
                id="chapter-tabpanel"
                role="tabpanel"
                aria-labelledby={`chapter-tab-${about.chapters.indexOf(
                  activeChapter
                )}`}
                aria-live="polite"
                className="pt-5 border-t border-[#0B1033]/10 dark:border-[#F5C400]/25 space-y-4"
              >
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-baseline gap-x-2 text-sm">
                    <span className="font-display text-lg font-semibold text-[#0B1033] dark:text-[#F5F6FA]">
                      {activeChapter}
                    </span>
                    <span
                      className="text-[#475069] dark:text-[#C8CFE3]"
                      aria-hidden="true"
                    >
                      ·
                    </span>
                    <span className="font-medium text-[#B4182D] dark:text-[#F5C400]">
                      {CHAPTER_HUB_INFO[activeChapter]?.hub}
                    </span>
                  </div>
                  <p className="text-sm sm:text-base text-[#2C3553] dark:text-[#DDE3F4] leading-relaxed">
                    {CHAPTER_CONTEXT[activeChapter]}
                  </p>
                </div>

                {/* Regional Committee Member(s) */}
                {regionalMembers.length > 0 && (
                  <div className="space-y-2.5 pt-2">
                    <p className="text-xs font-semibold text-[#475069] dark:text-[#F5C400]">
                      Committee{" "}
                      {regionalMembers.length > 1
                        ? "members based in this chapter"
                        : "member based in this chapter"}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {regionalMembers.map((member) => (
                        <div
                          key={member.name}
                          className="flex items-center gap-3 p-3 rounded-xl bg-[#F5F6FA] dark:bg-[#0B1033] border border-[#0B1033]/10 dark:border-[#F5C400]/25"
                        >
                          <CommitteeAvatar name={member.name} />
                          <div className="min-w-0 space-y-0.5">
                            <p className="font-display text-sm font-semibold text-[#0B1033] dark:text-[#F5F6FA] truncate">
                              {member.name}
                            </p>
                            <p className="text-xs font-semibold text-[#B4182D] dark:text-[#F5C400] truncate">
                              {member.role}
                            </p>
                            <p className="text-xs text-[#475069] dark:text-[#C8CFE3] truncate">
                              {member.hometown} → {member.uk_base}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Interactive UK Chapter Geometric Map */}
            <div className="lg:col-span-5 flex flex-col items-center">
              <UKChaptersVisual
                chapters={about.chapters}
                activeChapter={activeChapter}
                onSelectChapter={setActiveChapter}
                isPasarMalam={isPasarMalam}
              />
              <p className="text-xs text-[#475069] dark:text-[#C8CFE3] text-center mt-2">
                Click any chapter pin on the map or select a region
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
