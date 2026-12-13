import React, { useState } from "react";
import { motion } from "motion/react";
import {
  Calendar,
  Clock,
  MapPin,
  MessageSquare,
  Mic2,
  MoonStar,
  Utensils,
} from "lucide-react";
import { contentData, ModalType } from "../data/content";
import { AnimatedStatValue } from "./AnimatedCounter";
import { KampungRoofDivider, WauKiteIcon } from "./BrandMark";
import {
  FestivalSceneIllustration,
  RiversideFieldsVenueIllustration,
} from "./FestivalArtwork";
import { FlyingKiteConfig } from "./BatikWauStudio";
import {
  CornerTabId,
  KampungInteractiveCorner,
} from "./KampungInteractiveCorner";

interface FestivalSectionProps {
  onOpenModal: (modal: ModalType, preselectedTicket?: string) => void;
  isPasarMalam: boolean;
  flyingKite: FlyingKiteConfig | null;
  onLaunchKite: (config: FlyingKiteConfig) => void;
  onLandKite: () => void;
}

const getHighlightIcon = (title: string) => {
  if (title.startsWith("Jalan Makan")) {
    return <Utensils className="w-5 h-5" aria-hidden="true" />;
  }
  if (title.startsWith("Pentas Utama")) {
    return <Mic2 className="w-5 h-5" aria-hidden="true" />;
  }
  if (title.startsWith("Kampung Kids")) {
    return <WauKiteIcon className="w-5 h-5" />;
  }
  if (title.startsWith("Rantau Talks")) {
    return <MessageSquare className="w-5 h-5" aria-hidden="true" />;
  }
  return <MoonStar className="w-5 h-5" aria-hidden="true" />;
};

const SCENE_LABELS = [
  "Summer tents across Riverside Fields",
  "Charcoal-grilled satay at dusk",
  "Handmade wau kites at Kampung Kids",
  "Pasar Malam under warm string lights",
];

export const FestivalSection: React.FC<FestivalSectionProps> = ({
  onOpenModal,
  isPasarMalam,
  flyingKite,
  onLaunchKite,
  onLandKite,
}) => {
  const { flagship_event: event } = contentData;
  const [activeDay, setActiveDay] = useState<string>("all");
  const [activeZone, setActiveZone] = useState<string>(
    event.highlights[0].title
  );
  const [cornerTab, setCornerTab] = useState<CornerTabId>("congkak");

  const selectedHighlight =
    event.highlights.find((hl) => hl.title === activeZone) ||
    event.highlights[0];

  const programmeTabs = [
    { id: "all", label: "Both days" },
    ...event.programme.map((d) => ({ id: d.day, label: d.day })),
  ];

  const visibleDays =
    activeDay === "all"
      ? event.programme
      : event.programme.filter((d) => d.day === activeDay);

  const handleSelectMapZone = (zoneTitle: string) => {
    setActiveZone(zoneTitle);
  };

  const handleCtaAction = (label: string) => {
    if (label.toLowerCase().includes("ticket")) {
      onOpenModal("tickets", event.tickets[0].type);
    } else if (label.toLowerCase().includes("volunteer")) {
      onOpenModal("volunteer");
    } else {
      onOpenModal("stall");
    }
  };

  return (
    <section
      id="festival"
      aria-labelledby="festival-heading"
      className="bg-songket-dark text-[#F5F6FA]"
    >
      <KampungRoofDivider
        topColor={isPasarMalam ? "#0B1033" : "#FFFFFF"}
        bottomColor="#0B1033"
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 space-y-16">
        {/* Top Hero Split: Festival Overview + Interactive 5-Zone Riverside Fields Map */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-2">
              <p className="text-sm font-semibold text-[#F5C400]">
                05. Flagship Event · {event.edition}
              </p>
              <h2
                id="festival-heading"
                className="font-display text-3xl sm:text-5xl font-semibold text-[#F5F6FA] leading-tight"
              >
                {event.name}
              </h2>
              <p className="font-display italic text-xl sm:text-2xl text-[#F5C400]">
                {event.tagline}
              </p>
            </div>

            <p className="text-base sm:text-lg text-[#DDE3F4] leading-relaxed">
              {event.description}
            </p>

            {/* Key logistics in clean structured list (UK Time / Europe/London) */}
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-white/15 text-sm">
              <div className="flex items-start gap-2.5">
                <Calendar
                  className="w-4 h-4 text-[#F5C400] mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <div>
                  <dt className="text-[#C8CFE3] text-xs">Dates</dt>
                  <dd className="font-semibold text-[#F5F6FA]">
                    <time dateTime={event.dates.start}>
                      {event.dates.display}
                    </time>
                    <time dateTime={event.dates.end} className="sr-only">
                      {" "}
                      to {event.dates.end}
                    </time>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Clock
                  className="w-4 h-4 text-[#F5C400] mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <div>
                  <dt className="text-[#C8CFE3] text-xs">
                    Hours ({event.dates.timezone})
                  </dt>
                  <dd className="font-semibold text-[#F5F6FA] tabular-nums">
                    {event.hours}
                  </dd>
                </div>
              </div>

              <div className="sm:col-span-2 flex items-start gap-2.5">
                <MapPin
                  className="w-4 h-4 text-[#F5C400] mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <div>
                  <dt className="text-[#C8CFE3] text-xs">Venue</dt>
                  <dd className="font-semibold text-[#F5F6FA]">
                    {event.venue}
                  </dd>
                </div>
              </div>
            </dl>
          </div>

          {/* Interactive 5-Zone Fictional Venue Map Card (Zero real maps) */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl overflow-hidden border border-[#F5C400]/35 bg-[#151C4D] shadow-[0_0_32px_-12px_rgba(245,196,0,0.28)]">
              <RiversideFieldsVenueIllustration
                activeZone={activeZone}
                onSelectZone={handleSelectMapZone}
              />

              {/* Selected Zone Spotlight Readout */}
              <div
                aria-live="polite"
                className="px-5 py-4 bg-[#0E143D] border-t border-[#F5C400]/25 space-y-2"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="w-8 h-8 rounded-lg bg-[#F5C400]/18 text-[#F5C400] flex items-center justify-center shrink-0">
                      {getHighlightIcon(selectedHighlight.title)}
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs text-[#F5C400] font-semibold">
                        Selected Festival Zone
                      </p>
                      <p className="font-display text-base font-semibold text-[#F5F6FA] truncate">
                        {selectedHighlight.title}
                      </p>
                    </div>
                  </div>
                  <a
                    href={
                      selectedHighlight.title === "Kampung Kids" ||
                      selectedHighlight.title === "Jalan Makan"
                        ? "#kampung-corner"
                        : "#festival-highlights"
                    }
                    onClick={() => {
                      if (selectedHighlight.title === "Kampung Kids") {
                        setCornerTab("congkak");
                      } else if (selectedHighlight.title === "Jalan Makan") {
                        setCornerTab("jalan-makan");
                      }
                    }}
                    className="text-xs font-semibold text-[#F5C400] hover:underline whitespace-nowrap shrink-0"
                  >
                    {selectedHighlight.title === "Kampung Kids"
                      ? "Play & Paint ↓"
                      : selectedHighlight.title === "Jalan Makan"
                      ? "Play Guess & Match ↓"
                      : "See card ↓"}
                  </a>
                </div>
                <p className="text-xs sm:text-sm text-[#DDE3F4] leading-relaxed">
                  {selectedHighlight.body}
                </p>
              </div>

              <div className="px-5 py-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#C8CFE3] border-t border-white/10">
                <span className="font-semibold text-[#F5F6FA]">
                  {event.venue}
                </span>
                <span>Interactive illustrated map — not a real map</span>
              </div>
            </div>
          </div>
        </div>

        {/* All 4 Last Year (2026) Stats */}
        <div
          aria-label="Festival Rantau 2026 attendance and impact"
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5"
        >
          {event.last_year.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.3, delay: idx * 0.05 }}
              className="rounded-xl bg-[#151C4D] border border-white/12 dark:border-[#F5C400]/30 p-5 sm:p-6 space-y-1.5"
            >
              <p className="font-display text-3xl sm:text-4xl font-bold text-[#F5C400] tabular-nums">
                <AnimatedStatValue value={stat.value} />
              </p>
              <p className="text-sm text-[#DDE3F4]">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* 4 Bespoke Festival Scene Illustrations */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {event.image_prompts.map((promptText, idx) => (
            <figure
              key={idx}
              className="rounded-xl overflow-hidden border border-white/12 dark:border-[#F5C400]/25 bg-[#151C4D] flex flex-col"
            >
              <div className="aspect-[16/10] w-full overflow-hidden">
                <FestivalSceneIllustration index={idx} caption={promptText} />
              </div>
              <figcaption className="px-4 py-3 text-xs text-[#DDE3F4]">
                {SCENE_LABELS[idx]}
              </figcaption>
            </figure>
          ))}
        </div>

        {/* All 5 Festival Highlights — synced bidirectionally with the 5-zone map */}
        <div id="festival-highlights" className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div className="space-y-1.5">
              <p className="text-sm font-semibold text-[#F5C400]">
                Across the Field
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#F5F6FA]">
                Five reasons to spend the weekend with us
              </h3>
            </div>
            <p className="text-xs text-[#C8CFE3]">
              Click any zone card or map marker to highlight it
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {event.highlights.map((hl) => {
              const isSelected = activeZone === hl.title;
              return (
                <button
                  key={hl.title}
                  type="button"
                  onClick={() => {
                    handleSelectMapZone(hl.title);
                    if (hl.title === "Kampung Kids") {
                      setCornerTab("congkak");
                      document
                        .getElementById("kampung-corner")
                        ?.scrollIntoView({ behavior: "smooth", block: "start" });
                    } else if (hl.title === "Jalan Makan") {
                      setCornerTab("jalan-makan");
                      document
                        .getElementById("kampung-corner")
                        ?.scrollIntoView({ behavior: "smooth", block: "start" });
                    }
                  }}
                  aria-pressed={isSelected}
                  aria-label={`Highlight ${hl.title} zone on the Riverside Fields map`}
                  className={`text-left rounded-xl p-5 space-y-3 border transition-all cursor-pointer flex flex-col justify-start ${
                    isSelected
                      ? "bg-[#1C2566] border-[#F5C400] ring-2 ring-[#F5C400]/40 shadow-[0_0_24px_-6px_rgba(245,196,0,0.45)]"
                      : "bg-[#151C4D] border-white/12 hover:border-[#F5C400]/50"
                  }`}
                >
                  <div
                    className={`w-10 h-10 rounded-lg flex items-center justify-center transition-colors ${
                      isSelected
                        ? "bg-[#F5C400] text-[#0B1033]"
                        : "bg-[#F5C400]/15 text-[#F5C400]"
                    }`}
                  >
                    {getHighlightIcon(hl.title)}
                  </div>
                  <h4
                    className={`font-display text-lg font-semibold ${
                      isSelected ? "text-[#F5C400]" : "text-[#F5F6FA]"
                    }`}
                  >
                    {hl.title}
                  </h4>
                  <p className="text-sm text-[#DDE3F4] leading-relaxed">
                    {hl.body}
                  </p>
                  {hl.title === "Kampung Kids" && (
                    <span className="inline-block pt-1 text-xs font-semibold text-[#F5C400] underline underline-offset-4">
                      Play Congkak &amp; Studio below ↓
                    </span>
                  )}
                  {hl.title === "Jalan Makan" && (
                    <span className="inline-block pt-1 text-xs font-semibold text-[#F5C400] underline underline-offset-4">
                      Play Guess &amp; Match below ↓
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Tabbed Kampung Interactive Corner: Batik & Wau Studio, Jalan Makan Match, Mini Congkak */}
        <KampungInteractiveCorner
          activeTab={cornerTab}
          onSelectTab={setCornerTab}
          flyingKite={flyingKite}
          onLaunchKite={onLaunchKite}
          onLandKite={onLandKite}
        />

        {/* Interactive Tabbed 2-Day Programme Schedule */}
        <div
          id="programme"
          className="rounded-2xl bg-[#151C4D] border border-white/15 dark:border-[#F5C400]/30 p-6 sm:p-8 lg:p-10 space-y-6"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <p className="text-sm font-semibold text-[#F5C400]">
                Weekend Programme · UK Time ({event.dates.timezone})
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#F5F6FA]">
                Two full days from 11:00 to 21:00
              </h3>
            </div>

            {/* Day switch tabs — responsive at 375px with full keyboard navigation */}
            <div
              role="tablist"
              aria-label="Festival programme days"
              className="grid grid-cols-1 min-[360px]:grid-cols-3 sm:inline-flex items-center gap-1 p-1 rounded-lg bg-[#0B1033] border border-white/12 w-full sm:w-auto"
            >
              {programmeTabs.map((tab, idx) => {
                const isSelected = activeDay === tab.id;
                const handleTabKeyDown = (
                  e: React.KeyboardEvent<HTMLButtonElement>
                ) => {
                  let nextIdx: number | null = null;
                  if (e.key === "ArrowRight" || e.key === "ArrowDown") {
                    nextIdx = (idx + 1) % programmeTabs.length;
                  } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
                    nextIdx =
                      (idx - 1 + programmeTabs.length) % programmeTabs.length;
                  } else if (e.key === "Home") {
                    nextIdx = 0;
                  } else if (e.key === "End") {
                    nextIdx = programmeTabs.length - 1;
                  }
                  if (nextIdx !== null) {
                    e.preventDefault();
                    setActiveDay(programmeTabs[nextIdx].id);
                    document
                      .getElementById(`programme-tab-${nextIdx}`)
                      ?.focus();
                  }
                };

                return (
                  <button
                    key={tab.id}
                    id={`programme-tab-${idx}`}
                    type="button"
                    role="tab"
                    tabIndex={isSelected ? 0 : -1}
                    aria-selected={isSelected}
                    aria-controls="programme-tabpanel"
                    aria-label={`Show ${tab.label} festival programme`}
                    onClick={() => setActiveDay(tab.id)}
                    onKeyDown={handleTabKeyDown}
                    className={`relative min-h-[44px] sm:min-h-0 px-2.5 sm:px-3.5 py-2 rounded-md text-xs sm:text-sm font-semibold transition-colors duration-200 cursor-pointer text-center sm:whitespace-nowrap ${
                      isSelected
                        ? "text-[#0B1033]"
                        : "text-[#DDE3F4] hover:text-[#F5C400]"
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="festival-programme-active-pill"
                        transition={{
                          duration: 0.24,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        aria-hidden="true"
                        className="absolute inset-0 rounded-md bg-[#F5C400]"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div
            id="programme-tabpanel"
            role="tabpanel"
            aria-labelledby={`programme-tab-${programmeTabs.findIndex(
              (t) => t.id === activeDay
            )}`}
            aria-live="polite"
            className={`grid grid-cols-1 ${
              visibleDays.length > 1 ? "lg:grid-cols-2" : ""
            } gap-8`}
          >
            {visibleDays.map((daySchedule) => (
              <div key={daySchedule.day} className="space-y-4">
                <h4 className="font-display text-xl font-semibold text-[#F5C400] pb-2 border-b border-white/12">
                  {daySchedule.day}
                </h4>
                <ol className="divide-y divide-white/10">
                  {daySchedule.items.map((slot) => (
                    <li
                      key={`${daySchedule.day}-${slot.time}`}
                      className="py-3.5 flex items-baseline gap-5"
                    >
                      <span className="font-semibold text-sm sm:text-base text-[#F5C400] tabular-nums w-14 shrink-0">
                        {slot.time}
                      </span>
                      <span className="text-sm sm:text-base text-[#F5F6FA] leading-snug">
                        {slot.title}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        </div>

        {/* All 4 Tickets Pricing Cards + All 3 Festival CTAs */}
        <div id="tickets" className="space-y-8">
          <div className="space-y-1.5">
            <p className="text-sm font-semibold text-[#F5C400]">
              Tickets & Participation
            </p>
            <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#F5F6FA]">
              Join us at Riverside Fields
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {event.tickets.map((ticket, idx) => {
              const isEarlyBird = idx === 0;
              return (
                <div
                  key={ticket.type}
                  className={`rounded-xl p-6 flex flex-col justify-between gap-6 border ${
                    isEarlyBird
                      ? "bg-[#F5C400] text-[#0B1033] border-[#F5C400]"
                      : "bg-[#151C4D] text-[#F5F6FA] border-white/15 dark:border-[#F5C400]/30"
                  }`}
                >
                  <div className="space-y-2">
                    <p
                      className={`text-sm font-semibold leading-snug ${
                        isEarlyBird ? "text-[#0B1033]" : "text-[#DDE3F4]"
                      }`}
                    >
                      {ticket.type}
                    </p>
                    <p
                      className={`font-display text-4xl font-bold tabular-nums ${
                        isEarlyBird ? "text-[#0B1033]" : "text-[#F5C400]"
                      }`}
                    >
                      {ticket.price}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenModal("tickets", ticket.type)}
                    aria-label={`Reserve ${ticket.type} ticket pass (${ticket.price})`}
                    className={`w-full min-h-[44px] py-2.5 px-4 rounded-lg text-sm font-semibold transition-all cursor-pointer ${
                      isEarlyBird
                        ? "bg-[#0B1033] text-[#F5F6FA] hover:bg-[#151C4D]"
                        : "bg-white/10 text-[#F5F6FA] hover:bg-[#F5C400] hover:text-[#0B1033]"
                    }`}
                  >
                    Reserve pass
                  </button>
                </div>
              );
            })}
          </div>

          {/* All 3 Festival CTAs verbatim */}
          <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5 pt-2">
            {event.ctas.map((cta, idx) => {
              const ctaId = cta.href.replace("#", "");
              return (
                <button
                  key={cta.label}
                  type="button"
                  id={ctaId === "tickets" ? undefined : ctaId}
                  aria-label={cta.label}
                  onClick={() => handleCtaAction(cta.label)}
                  className={`min-h-[46px] px-6 py-3.5 rounded-lg text-sm sm:text-base font-semibold transition-all cursor-pointer text-center ${
                    idx === 0
                      ? "bg-[#B4182D] text-white hover:bg-[#961224]"
                      : "bg-white/10 text-[#F5F6FA] border border-white/25 hover:bg-white/20"
                  }`}
                >
                  {cta.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <KampungRoofDivider
        topColor="#0B1033"
        bottomColor={isPasarMalam ? "#0E1542" : "#F5F6FA"}
      />
    </section>
  );
};
