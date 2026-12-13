import React, { useEffect, useState } from "react";
import { Menu, MoonStar, Sun, X } from "lucide-react";
import { RantauLogo } from "./BrandMark";
import { DEMO_BANNER_TEXT, ModalType } from "../data/content";

interface HeaderProps {
  onOpenModal: (modal: ModalType) => void;
  isPasarMalam: boolean;
  onToggleTheme: () => void;
}

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "History", href: "#history" },
  { label: "Vision", href: "#vision" },
  { label: "Committee", href: "#committee" },
  { label: "Festival", href: "#festival" },
] as const;

export const Header: React.FC<HeaderProps> = ({
  onOpenModal,
  isPasarMalam,
  onToggleTheme,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Mandatory persistent demo banner */}
      <div
        role="status"
        aria-label="Demonstration notice"
        className="bg-[#F5C400] text-[#0B1033] text-center text-xs font-semibold tracking-wide px-3 py-1.5 border-b border-[#0B1033]/15"
      >
        {DEMO_BANNER_TEXT}
      </div>

      {/* Main navigation bar */}
      <div
        className={`bg-[#0B1033]/96 backdrop-blur-md border-b transition-colors duration-300 ${
          isPasarMalam
            ? "border-[#F5C400]/35 shadow-[0_4px_24px_-8px_rgba(245,196,0,0.3)]"
            : "border-white/10"
        }`}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-3 sm:gap-6">
          {/* Brand lockup (single line) */}
          <a
            href="#top"
            className="flex items-center gap-2 text-[#F5F6FA] hover:opacity-90 transition-opacity whitespace-nowrap shrink-0 focus-visible:rounded-md"
            aria-label="Rantau UK home"
          >
            <RantauLogo className="w-8 h-8 sm:w-9 sm:h-9 shrink-0" variant="dark" />
            <span className="font-display text-lg sm:text-xl font-semibold tracking-tight">
              Rantau UK
            </span>
          </a>

          {/* 5 clean single-line navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-6"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-[#E1E6F5] hover:text-[#F5C400] transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-[#F5C400]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right action group: Pasar Malam Night Mode Pill Toggle + CTA / Menu */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {/* Daylight / Pasar Malam Mode Pill Toggle */}
            <button
              type="button"
              onClick={onToggleTheme}
              aria-pressed={isPasarMalam}
              aria-label={
                isPasarMalam
                  ? "Switch to Daylight mode"
                  : "Switch to Pasar Malam Mode"
              }
              className={`inline-flex items-center gap-1.5 min-h-[38px] sm:min-h-[40px] px-3 sm:px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                isPasarMalam
                  ? "bg-[#F5C400]/18 text-[#F5C400] border-[#F5C400]/60 shadow-[0_0_14px_-2px_rgba(245,196,0,0.45)]"
                  : "bg-white/10 text-[#F5F6FA] border-white/25 hover:border-[#F5C400]/60 hover:text-[#F5C400]"
              }`}
            >
              {isPasarMalam ? (
                <>
                  <MoonStar className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span className="hidden min-[400px]:inline">
                    Pasar Malam Mode
                  </span>
                  <span className="min-[400px]:hidden">Pasar Malam</span>
                </>
              ) : (
                <>
                  <Sun className="w-3.5 h-3.5 shrink-0 text-[#F5C400]" aria-hidden="true" />
                  <span>Daylight</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => onOpenModal("tickets")}
              aria-label="Open Festival Rantau 2027 tickets dialog"
              className="hidden md:inline-flex items-center justify-center px-4 py-2 rounded-lg bg-[#F5C400] text-[#0B1033] text-sm font-semibold hover:bg-[#ffd226] active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap shrink-0"
            >
              Festival Tickets
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#F5F6FA] hover:bg-white/10 transition-colors cursor-pointer"
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile navigation drawer */}
        {mobileOpen && (
          <nav
            id="mobile-nav-drawer"
            aria-label="Mobile navigation"
            className="lg:hidden bg-[#0B1033] border-t border-white/10 px-4 pt-3 pb-5 space-y-1"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex items-center min-h-[44px] px-3 py-2.5 rounded-lg text-base font-medium text-[#F5F6FA] hover:bg-white/10 hover:text-[#F5C400] transition-colors"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-3 flex flex-col gap-2">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenModal("tickets");
                }}
                aria-label="Open Festival Rantau 2027 tickets dialog"
                className="w-full min-h-[44px] py-2.5 px-4 rounded-lg bg-[#F5C400] text-[#0B1033] text-sm font-semibold hover:bg-[#ffd226] transition-colors cursor-pointer"
              >
                Get Festival Rantau tickets
              </button>
            </div>
          </nav>
        )}

        {/* Subtle glowing Pasar Malam string-light accent bar when Night Mode is enabled */}
        {isPasarMalam && (
          <div
            aria-hidden="true"
            className="w-full h-[3px] overflow-hidden bg-[#0B1033]"
          >
            <svg
              viewBox="0 0 1200 6"
              preserveAspectRatio="none"
              className="w-full h-full block"
            >
              <line
                x1="0"
                y1="3"
                x2="1200"
                y2="3"
                stroke="#F5C400"
                strokeOpacity="0.35"
                strokeWidth="1"
              />
              {Array.from({ length: 24 }).map((_, i) => (
                <circle
                  key={i}
                  cx={25 + i * 50}
                  cy="3"
                  r="2.4"
                  fill={i % 3 === 0 ? "#F59E0B" : "#F5C400"}
                  fillOpacity="0.9"
                />
              ))}
            </svg>
          </div>
        )}
      </div>
    </header>
  );
};
