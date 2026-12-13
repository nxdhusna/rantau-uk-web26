import React from "react";
import { motion } from "motion/react";
import { BatikWauStudio, FlyingKiteConfig } from "./BatikWauStudio";
import { JalanMakanGame } from "./JalanMakanGame";
import { MiniCongkakGame } from "./MiniCongkakGame";

export type CornerTabId = "congkak" | "studio" | "jalan-makan";

interface KampungInteractiveCornerProps {
  activeTab: CornerTabId;
  onSelectTab: (tab: CornerTabId) => void;
  flyingKite: FlyingKiteConfig | null;
  onLaunchKite: (config: FlyingKiteConfig) => void;
  onLandKite: () => void;
}

const CORNER_TABS: Array<{
  id: CornerTabId;
  label: string;
  shortLabel: string;
}> = [
  {
    id: "congkak",
    label: "🏆 Mini Congkak",
    shortLabel: "🏆 Congkak",
  },
  {
    id: "studio",
    label: "🎨 Batik & Wau Studio",
    shortLabel: "🎨 Studio",
  },
  {
    id: "jalan-makan",
    label: "🍜 Jalan Makan Guess & Match",
    shortLabel: "🍜 Guess & Match",
  },
];

export const KampungInteractiveCorner: React.FC<
  KampungInteractiveCornerProps
> = ({ activeTab, onSelectTab, flyingKite, onLaunchKite, onLandKite }) => {
  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    idx: number
  ) => {
    let nextIdx: number | null = null;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      nextIdx = (idx + 1) % CORNER_TABS.length;
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      nextIdx = (idx - 1 + CORNER_TABS.length) % CORNER_TABS.length;
    } else if (e.key === "Home") {
      nextIdx = 0;
    } else if (e.key === "End") {
      nextIdx = CORNER_TABS.length - 1;
    }
    if (nextIdx !== null) {
      e.preventDefault();
      onSelectTab(CORNER_TABS[nextIdx].id);
      document.getElementById(`kampung-tab-${nextIdx}`)?.focus();
    }
  };

  return (
    <div
      id="kampung-corner"
      className="rounded-2xl bg-[#151C4D] border border-[#F5C400]/35 p-5 sm:p-8 lg:p-9 space-y-7 shadow-[0_0_32px_-12px_rgba(245,196,0,0.24)]"
    >
      {/* Header + Segmented Tab Bar */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 pb-6 border-b border-white/12">
        <div className="space-y-1.5 max-w-xl">
          <p className="text-xs sm:text-sm font-semibold text-[#F5C400]">
            Kampung Interactive Corner
          </p>
          <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#F5F6FA]">
            Play, paint &amp; taste Festival Rantau
          </h3>
          <p className="text-xs sm:text-sm text-[#C8CFE3]">
            Challenge Rantau Buddy Bot at congkak, paint a blank wau or batik to
            fly over Riverside Fields, or crack Teka-Teki Makan clues at Jalan
            Makan.
          </p>
        </div>

        {/* Accessible 3-tab switcher with sliding gold indicator */}
        <div
          role="tablist"
          aria-label="Kampung Interactive Corner activities"
          className="grid grid-cols-1 min-[420px]:grid-cols-3 lg:inline-flex items-center gap-1 p-1 rounded-xl bg-[#0B1033] border border-white/12 w-full lg:w-auto"
        >
          {CORNER_TABS.map((tab, idx) => {
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                id={`kampung-tab-${idx}`}
                type="button"
                role="tab"
                tabIndex={isSelected ? 0 : -1}
                aria-selected={isSelected}
                aria-controls="kampung-tabpanel"
                aria-label={`Switch to ${tab.label.replace(/^[^A-Za-z]+/, "")} activity`}
                onClick={() => onSelectTab(tab.id)}
                onKeyDown={(e) => handleKeyDown(e, idx)}
                className={`relative min-h-[44px] px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors duration-200 cursor-pointer flex items-center justify-center gap-1.5 text-center ${
                  isSelected
                    ? "text-[#0B1033]"
                    : "text-[#DDE3F4] hover:text-[#F5C400]"
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="kampung-corner-active-pill"
                    transition={{
                      duration: 0.24,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    aria-hidden="true"
                    className="absolute inset-0 rounded-lg bg-[#F5C400]"
                  />
                )}
                <span className="relative z-10 inline-flex items-center gap-1.5">
                  <span className="hidden sm:inline whitespace-nowrap">
                    {tab.label}
                  </span>
                  <span className="sm:hidden">{tab.shortLabel}</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Tab Panel */}
      <div
        id="kampung-tabpanel"
        role="tabpanel"
        aria-labelledby={`kampung-tab-${CORNER_TABS.findIndex(
          (t) => t.id === activeTab
        )}`}
      >
        {activeTab === "congkak" && <MiniCongkakGame embedded />}

        {activeTab === "studio" && (
          <BatikWauStudio
            flyingKite={flyingKite}
            onLaunchKite={onLaunchKite}
            onLandKite={onLandKite}
          />
        )}

        {activeTab === "jalan-makan" && <JalanMakanGame />}
      </div>
    </div>
  );
};
