/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from "react";
import { MotionConfig } from "motion/react";
import { ModalType } from "./data/content";
import { Header } from "./components/Header";
import { HeroSection } from "./components/HeroSection";
import { AboutSection } from "./components/AboutSection";
import { HistorySection } from "./components/HistorySection";
import { VisionMissionSection } from "./components/VisionMissionSection";
import { CommitteeSection } from "./components/CommitteeSection";
import { FestivalSection } from "./components/FestivalSection";
import { CommunityFooterSection } from "./components/CommunityFooterSection";
import { ActionModal } from "./components/ActionModal";
import {
  FlyingKiteConfig,
  FlyingKiteOverlay,
} from "./components/BatikWauStudio";

export default function App() {
  const [activeModal, setActiveModal] = useState<ModalType>(null);
  const [preselectedTicket, setPreselectedTicket] = useState<
    string | undefined
  >(undefined);
  const [flyingKite, setFlyingKite] = useState<FlyingKiteConfig | null>(null);
  const [isPasarMalam, setIsPasarMalam] = useState<boolean>(() => {
    try {
      return window.localStorage.getItem("rantau-theme") === "pasar-malam";
    } catch {
      return false;
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isPasarMalam) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    try {
      window.localStorage.setItem(
        "rantau-theme",
        isPasarMalam ? "pasar-malam" : "daylight"
      );
    } catch {
      // Ignore storage failures in private browsing
    }
  }, [isPasarMalam]);

  const handleToggleTheme = () => setIsPasarMalam((prev) => !prev);

  const handleOpenModal = (modal: ModalType, ticketType?: string) => {
    setPreselectedTicket(ticketType);
    setActiveModal(modal);
  };

  const handleCloseModal = () => {
    setActiveModal(null);
    setPreselectedTicket(undefined);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#F5F6FA] dark:bg-[#0B1033] text-[#0B1033] dark:text-[#F5F6FA] overflow-x-clip transition-colors duration-300">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#F5C400] focus:text-[#0B1033] focus:font-semibold"
        >
          Skip to main content
        </a>

        <Header
          onOpenModal={handleOpenModal}
          isPasarMalam={isPasarMalam}
          onToggleTheme={handleToggleTheme}
        />

        {/* Custom-colored kite soaring across the Hero/Festival sky when launched */}
        <FlyingKiteOverlay
          flyingKite={flyingKite}
          onLandKite={() => setFlyingKite(null)}
        />

        <main id="main-content" className="flex-1">
          <HeroSection
            onOpenModal={handleOpenModal}
            isPasarMalam={isPasarMalam}
          />
          <AboutSection isPasarMalam={isPasarMalam} />
          <HistorySection />
          <VisionMissionSection />
          <CommitteeSection />
          <FestivalSection
            onOpenModal={handleOpenModal}
            isPasarMalam={isPasarMalam}
            flyingKite={flyingKite}
            onLaunchKite={(cfg) => setFlyingKite(cfg)}
            onLandKite={() => setFlyingKite(null)}
          />
          <CommunityFooterSection onOpenModal={handleOpenModal} />
        </main>

        <ActionModal
          activeModal={activeModal}
          preselectedTicket={preselectedTicket}
          onClose={handleCloseModal}
        />
      </div>
    </MotionConfig>
  );
}
