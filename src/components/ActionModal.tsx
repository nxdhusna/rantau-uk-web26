import React, { useEffect, useRef, useState } from "react";
import { CheckCircle2, Plane, X } from "lucide-react";
import { contentData, DEMO_BANNER_TEXT, ModalType } from "../data/content";
import { RantauLogo } from "./BrandMark";

interface ActionModalProps {
  activeModal: ModalType;
  preselectedTicket?: string;
  onClose: () => void;
}

interface ModalMeta {
  title: string;
  subtitle: string;
  ctaLabel: string;
  confirmationTitle: string;
  confirmationBody: string;
}

const MODAL_CONFIG: Record<Exclude<ModalType, null>, ModalMeta> = {
  tickets: {
    title: "Festival Rantau 2027 Tickets",
    subtitle:
      "Sat 12 – Sun 13 June 2027 · 11:00–21:00 (Europe/London) · Riverside Fields, London (fictional venue)",
    ctaLabel: "Generate boarding pass",
    confirmationTitle: "Festival Rantau 2027 Boarding Pass",
    confirmationBody:
      "Demo pass preview only — no tickets were booked and no personal data was stored.",
  },
  member: {
    title: "Join Rantau UK — it's free",
    subtitle:
      "Get event updates across all 7 regional chapters and access to our volunteer welfare helpline.",
    ctaLabel: "Complete demo sign-up",
    confirmationTitle: "Welcome to Rantau UK (demo)!",
    confirmationBody:
      "Selamat datang! You have completed the demo membership preview. No personal information has been saved or transmitted.",
  },
  volunteer: {
    title: "Volunteer with Rantau UK",
    subtitle:
      "Help at Festival Rantau 2027, become an Arrival Buddy, or join the volunteer welfare helpline rota.",
    ctaLabel: "Submit volunteer interest",
    confirmationTitle: "Terima kasih for offering to help!",
    confirmationBody:
      "Your demo volunteer expression of interest has been previewed. No data was stored — this is a frontend-only demonstration.",
  },
  stall: {
    title: "Apply for a Festival Rantau Stall",
    subtitle:
      "60 food and craft stalls planned along Jalan Makan and Pasar Malam for June 2027.",
    ctaLabel: "Submit demo stall enquiry",
    confirmationTitle: "Demo stall enquiry received!",
    confirmationBody:
      "We've simulated your Jalan Makan / Pasar Malam stall application. No details were saved on any server.",
  },
  affiliate: {
    title: "Affiliate your association",
    subtitle:
      "Join 42 Malaysian campus societies and regional associations across the UK.",
    ctaLabel: "Send demo affiliation request",
    confirmationTitle: "Association preview submitted!",
    confirmationBody:
      "Thanks for testing the association affiliation flow. No organisation or contact data has been stored.",
  },
  partner: {
    title: "Partner with Rantau UK",
    subtitle:
      "Sponsor Festival Rantau 2027 or support a community programme across Britain.",
    ctaLabel: "Send demo partnership note",
    confirmationTitle: "Partnership demo noted!",
    confirmationBody:
      "Thank you for exploring how sponsors partner with Rantau UK. As this is a fictional organisation, no enquiry was sent or stored.",
  },
};

const FOCUSABLE_SELECTOR =
  'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

interface BoardingPassProps {
  passengerName: string;
  ticketType: string;
  ticketPrice: string;
  quantity: string;
  selectedDay: string;
}

/**
 * Illustrated KUL -> LHR "Festival Rantau 2027 Boarding Pass" preview
 * with perforated tear-off stub, decorative SVG barcode, and subtle shimmer sweep.
 */
const FestivalBoardingPass: React.FC<BoardingPassProps> = ({
  passengerName,
  ticketType,
  ticketPrice,
  quantity,
  selectedDay,
}) => (
  <div
    tabIndex={0}
    className="group relative overflow-hidden rounded-2xl border border-[#F5C400]/65 bg-[#0B1033] text-[#F5F6FA] shadow-xl text-left transition-transform duration-200 hover:-translate-y-0.5"
    aria-label={`KUL to LHR Festival Rantau 2027 E-Pass for ${passengerName}`}
  >
    {/* Ambient compositor-only shimmer sweep */}
    <div
      aria-hidden="true"
      className="boarding-shimmer-layer pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-[#F5C400]/16 to-transparent"
    />

    {/* Holographic hover shimmer sheen (GPU transform + opacity only) */}
    <div
      aria-hidden="true"
      className="epass-holo-sheen pointer-events-none absolute inset-y-0 left-0 w-2/3 bg-gradient-to-r from-transparent via-[#F5C400]/26 via-50% to-transparent"
    />

    {/* Top Boarding Pass Strip */}
    <div className="bg-[#151C4D] px-5 py-3.5 border-b border-[#F5C400]/30 flex items-center justify-between gap-3">
      <div className="flex items-center gap-2.5 min-w-0">
        <RantauLogo className="w-7 h-7 shrink-0" variant="dark" />
        <div className="min-w-0">
          <p className="text-[11px] font-semibold tracking-wider text-[#F5C400] uppercase truncate">
            Festival Rantau 2027 E-Pass · Boarding Pass
          </p>
          <p className="text-[11px] text-[#C8CFE3] truncate">
            27th Edition · Riverside Fields, London
          </p>
        </div>
      </div>
      <span className="font-display text-lg font-bold text-[#F5C400] tabular-nums shrink-0">
        {ticketPrice}
      </span>
    </div>

    {/* Main KUL -> LHR Flight Route Header */}
    <div className="px-5 pt-5 pb-4 space-y-4">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#F5F6FA] tabular-nums">
            KUL
          </p>
          <p className="text-xs text-[#C8CFE3]">Malaysia</p>
        </div>

        {/* Dotted flight path with plane icon */}
        <div className="flex-1 flex flex-col items-center gap-1 px-2">
          <div className="w-full flex items-center gap-2">
            <span className="h-[1.5px] flex-1 border-b border-dashed border-[#F5C400]/60" />
            <Plane
              className="w-4 h-4 text-[#F5C400] rotate-45 shrink-0"
              aria-hidden="true"
            />
            <span className="h-[1.5px] flex-1 border-b border-dashed border-[#F5C400]/60" />
          </div>
          <span className="text-[10px] font-semibold text-[#F5C400] tracking-wide">
            FLIGHT MY27 · BALIK KAMPUNG
          </span>
        </div>

        <div className="text-right">
          <p className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#F5C400] tabular-nums">
            LHR
          </p>
          <p className="text-xs text-[#C8CFE3]">London UK</p>
        </div>
      </div>

      {/* Passenger & Pass Metadata Grid */}
      <dl className="grid grid-cols-2 gap-x-4 gap-y-3 pt-3 border-t border-white/12 text-xs">
        <div>
          <dt className="text-[#C8CFE3] text-[11px]">Anak Rantau / Guest</dt>
          <dd className="font-semibold text-[#F5F6FA] truncate mt-0.5">
            {passengerName}
          </dd>
        </div>
        <div>
          <dt className="text-[#C8CFE3] text-[11px]">Dates (UK Time)</dt>
          <dd className="font-semibold text-[#F5C400] tabular-nums mt-0.5">
            12–13 June 2027
          </dd>
        </div>
        <div className="col-span-2">
          <dt className="text-[#C8CFE3] text-[11px]">Ticket Tier</dt>
          <dd className="font-semibold text-[#F5F6FA] mt-0.5">
            {quantity} × {ticketType}
          </dd>
        </div>
        <div>
          <dt className="text-[#C8CFE3] text-[11px]">Attendance</dt>
          <dd className="font-medium text-[#DDE3F4] mt-0.5 truncate">
            {selectedDay}
          </dd>
        </div>
        <div>
          <dt className="text-[#C8CFE3] text-[11px]">Gates Open</dt>
          <dd className="font-medium text-[#DDE3F4] tabular-nums mt-0.5">
            11:00–21:00 BST
          </dd>
        </div>
      </dl>
    </div>

    {/* Perforated Tear-off Divider */}
    <div className="relative flex items-center" aria-hidden="true">
      <div className="w-4 h-7 rounded-r-full bg-white dark:bg-[#131A4A] -ml-1 border-r border-y border-[#F5C400]/40" />
      <div className="flex-1 border-t-2 border-dashed border-[#F5C400]/35 mx-2" />
      <div className="w-4 h-7 rounded-l-full bg-white dark:bg-[#131A4A] -mr-1 border-l border-y border-[#F5C400]/40" />
    </div>

    {/* Bottom Stub with Inline SVG Barcode */}
    <div className="px-5 py-3.5 bg-[#080C28] flex items-center justify-between gap-4">
      <div className="space-y-0.5 min-w-0">
        <p className="text-[10px] font-semibold text-[#F5C400] tracking-wider uppercase">
          DEMO PASS · FICTIONAL VENUE
        </p>
        <p className="text-[11px] text-[#C8CFE3] tabular-nums">
          GATE RANTAU-27 · REF KUL-LHR-2027
        </p>
      </div>

      {/* Lightweight Decorative SVG Barcode */}
      <svg
        viewBox="0 0 96 28"
        className="w-24 h-7 shrink-0 text-[#F5F6FA]"
        aria-hidden="true"
      >
        {[
          { x: 2, w: 3 },
          { x: 7, w: 1.5 },
          { x: 11, w: 4 },
          { x: 17, w: 2 },
          { x: 22, w: 1.5 },
          { x: 26, w: 3.5 },
          { x: 32, w: 2 },
          { x: 37, w: 4.5 },
          { x: 44, w: 1.5 },
          { x: 48, w: 3 },
          { x: 54, w: 2 },
          { x: 59, w: 4 },
          { x: 66, w: 1.5 },
          { x: 70, w: 3 },
          { x: 76, w: 2 },
          { x: 81, w: 4 },
          { x: 88, w: 2 },
          { x: 92, w: 2.5 },
        ].map((bar, i) => (
          <rect
            key={i}
            x={bar.x}
            y="2"
            width={bar.w}
            height="24"
            fill={i % 5 === 0 ? "#F5C400" : "currentColor"}
            fillOpacity={i % 5 === 0 ? "0.95" : "0.85"}
          />
        ))}
      </svg>
    </div>
  </div>
);

export const ActionModal: React.FC<ActionModalProps> = ({
  activeModal,
  preselectedTicket,
  onClose,
}) => {
  const modalRef = useRef<HTMLDivElement>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [chapter, setChapter] = useState(contentData.about.chapters[0]);
  const [ticketTier, setTicketTier] = useState(
    preselectedTicket || contentData.flagship_event.tickets[0].type
  );
  const [ticketDay, setTicketDay] = useState(
    contentData.flagship_event.programme[0].day
  );
  const [quantity, setQuantity] = useState("2");
  const [roleOrDetails, setRoleOrDetails] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  // Reset form state whenever modal changes
  useEffect(() => {
    if (activeModal) {
      setName("");
      setEmail("");
      setChapter(contentData.about.chapters[0]);
      setTicketTier(
        preselectedTicket || contentData.flagship_event.tickets[0].type
      );
      setTicketDay(contentData.flagship_event.programme[0].day);
      setQuantity("2");
      setRoleOrDetails("");
      setError(null);
      setSubmitted(false);
    }
  }, [activeModal, preselectedTicket]);

  // Focus trap, Escape close, focus restoration, and background scroll lock
  useEffect(() => {
    if (!activeModal) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => {
      const firstInput = modalRef.current?.querySelector<HTMLElement>(
        "input, select, textarea, button"
      );
      firstInput?.focus();
    }, 0);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key === "Tab" && modalRef.current) {
        const focusables = Array.from(
          modalRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      previouslyFocused?.focus();
    };
  }, [activeModal, onClose]);

  if (!activeModal) return null;

  const meta = MODAL_CONFIG[activeModal];
  const matchedTicket =
    contentData.flagship_event.tickets.find((t) => t.type === ticketTier) ||
    contentData.flagship_event.tickets[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError("Please enter a sample name to preview the confirmation.");
      return;
    }
    if (!email.trim() || !email.includes("@")) {
      setError(
        "Please enter a valid sample email address (e.g. demo@example.com)."
      );
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B1033]/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-heading"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={modalRef}
        className="w-full max-w-lg rounded-2xl bg-white dark:bg-[#131A4A] text-[#0B1033] dark:text-[#F5F6FA] border border-[#0B1033]/15 dark:border-[#F5C400]/40 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
      >
        {/* Top bar */}
        <div className="bg-[#0B1033] text-[#F5F6FA] px-6 py-5 flex items-start justify-between gap-4 border-b border-white/10 dark:border-[#F5C400]/25">
          <div className="space-y-1">
            <p className="text-xs font-semibold text-[#F5C400]">
              {DEMO_BANNER_TEXT}
            </p>
            <h2
              id="modal-heading"
              className="font-display text-2xl font-semibold text-[#F5F6FA]"
            >
              {meta.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-10 h-10 rounded-lg text-[#C8CFE3] hover:text-[#F5C400] hover:bg-white/10 inline-flex items-center justify-center transition-colors cursor-pointer shrink-0"
            aria-label={`Close ${meta.title} dialog`}
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto space-y-5">
          {submitted ? (
            activeModal === "tickets" ? (
              <div className="space-y-5 text-center">
                <FestivalBoardingPass
                  passengerName={name.trim()}
                  ticketType={matchedTicket.type}
                  ticketPrice={matchedTicket.price}
                  quantity={quantity}
                  selectedDay={ticketDay}
                />

                <p className="text-xs sm:text-sm text-[#475069] dark:text-[#C8CFE3] leading-relaxed">
                  {meta.confirmationBody}
                </p>

                <div className="flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    aria-label="Edit Festival Rantau boarding pass details"
                    className="min-h-[44px] px-4 py-2.5 rounded-lg border border-[#0B1033]/20 dark:border-[#F5C400]/35 text-sm font-semibold text-[#0B1033] dark:text-[#F5F6FA] hover:bg-[#F5F6FA] dark:hover:bg-white/10 transition-colors cursor-pointer"
                  >
                    Edit pass details
                  </button>
                  <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close boarding pass confirmation"
                    className="min-h-[44px] px-6 py-2.5 rounded-lg bg-[#0B1033] dark:bg-[#F5C400] text-[#F5F6FA] dark:text-[#0B1033] text-sm font-semibold hover:opacity-90 transition-opacity cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <div className="py-6 text-center space-y-4">
                <div className="w-14 h-14 rounded-full bg-[#0B1033] dark:bg-[#F5C400] text-[#F5C400] dark:text-[#0B1033] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" aria-hidden="true" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-display text-2xl font-semibold text-[#0B1033] dark:text-[#F5F6FA]">
                    {meta.confirmationTitle}
                  </h3>
                  <p className="text-sm sm:text-base text-[#2C3553] dark:text-[#DDE3F4] leading-relaxed">
                    {meta.confirmationBody}
                  </p>
                </div>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close confirmation and return to Rantau UK"
                    className="min-h-[44px] px-6 py-2.5 rounded-lg bg-[#0B1033] dark:bg-[#F5C400] text-[#F5F6FA] dark:text-[#0B1033] text-sm font-semibold hover:opacity-90 transition-opacity cursor-pointer"
                  >
                    Back to Rantau UK
                  </button>
                </div>
              </div>
            )
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <p className="text-sm text-[#475069] dark:text-[#C8CFE3] leading-relaxed">
                {meta.subtitle}
              </p>

              <div className="rounded-lg bg-[#F5F6FA] dark:bg-[#0B1033] border border-[#0B1033]/10 dark:border-[#F5C400]/25 px-3.5 py-2.5 text-xs text-[#2C3553] dark:text-[#DDE3F4]">
                Frontend demo only — please use sample details. No personal data
                is collected or stored.
              </div>

              {error && (
                <p
                  role="alert"
                  className="rounded-lg bg-[#B4182D]/12 dark:bg-[#B4182D]/30 text-[#B4182D] dark:text-[#FFD6DC] px-3.5 py-2.5 text-xs font-semibold"
                >
                  {error}
                </p>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="demo-name"
                    className="block text-xs font-semibold text-[#0B1033] dark:text-[#F5F6FA]"
                  >
                    Sample name
                  </label>
                  <input
                    id="demo-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Aina Binti Demo"
                    className="w-full min-h-[44px] rounded-lg border border-[#0B1033]/20 dark:border-[#F5C400]/30 bg-white dark:bg-[#0B1033] px-3.5 py-2.5 text-sm text-[#0B1033] dark:text-[#F5F6FA] placeholder:text-[#6B7490] dark:placeholder:text-[#8E98B8] focus:border-[#0B1033] dark:focus:border-[#F5C400] focus:outline-none"
                    required
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="demo-email"
                    className="block text-xs font-semibold text-[#0B1033] dark:text-[#F5F6FA]"
                  >
                    Sample email
                  </label>
                  <input
                    id="demo-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="demo@rantau-uk.example"
                    className="w-full min-h-[44px] rounded-lg border border-[#0B1033]/20 dark:border-[#F5C400]/30 bg-white dark:bg-[#0B1033] px-3.5 py-2.5 text-sm text-[#0B1033] dark:text-[#F5F6FA] placeholder:text-[#6B7490] dark:placeholder:text-[#8E98B8] focus:border-[#0B1033] dark:focus:border-[#F5C400] focus:outline-none"
                    required
                  />
                </div>
              </div>

              {activeModal === "tickets" ? (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="sm:col-span-2 space-y-1.5">
                    <label
                      htmlFor="ticket-tier"
                      className="block text-xs font-semibold text-[#0B1033] dark:text-[#F5F6FA]"
                    >
                      Ticket type
                    </label>
                    <select
                      id="ticket-tier"
                      value={ticketTier}
                      onChange={(e) => setTicketTier(e.target.value)}
                      className="w-full min-h-[44px] rounded-lg border border-[#0B1033]/20 dark:border-[#F5C400]/30 bg-white dark:bg-[#0B1033] px-3 py-2.5 text-sm text-[#0B1033] dark:text-[#F5F6FA] focus:border-[#0B1033] dark:focus:border-[#F5C400] focus:outline-none"
                    >
                      {contentData.flagship_event.tickets.map((t) => (
                        <option key={t.type} value={t.type}>
                          {t.type} — {t.price}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="ticket-qty"
                      className="block text-xs font-semibold text-[#0B1033] dark:text-[#F5F6FA]"
                    >
                      Quantity
                    </label>
                    <select
                      id="ticket-qty"
                      value={quantity}
                      onChange={(e) => setQuantity(e.target.value)}
                      className="w-full min-h-[44px] rounded-lg border border-[#0B1033]/20 dark:border-[#F5C400]/30 bg-white dark:bg-[#0B1033] px-3 py-2.5 text-sm text-[#0B1033] dark:text-[#F5F6FA] tabular-nums focus:border-[#0B1033] dark:focus:border-[#F5C400] focus:outline-none"
                    >
                      {["1", "2", "3", "4", "5"].map((q) => (
                        <option key={q} value={q}>
                          {q}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="sm:col-span-3 space-y-1.5">
                    <label
                      htmlFor="ticket-day"
                      className="block text-xs font-semibold text-[#0B1033] dark:text-[#F5F6FA]"
                    >
                      Festival day (UK time)
                    </label>
                    <select
                      id="ticket-day"
                      value={ticketDay}
                      onChange={(e) => setTicketDay(e.target.value)}
                      className="w-full min-h-[44px] rounded-lg border border-[#0B1033]/20 dark:border-[#F5C400]/30 bg-white dark:bg-[#0B1033] px-3 py-2.5 text-sm text-[#0B1033] dark:text-[#F5F6FA] focus:border-[#0B1033] dark:focus:border-[#F5C400] focus:outline-none"
                    >
                      {contentData.flagship_event.programme.map((d) => (
                        <option key={d.day} value={d.day}>
                          {d.day} (11:00–21:00)
                        </option>
                      ))}
                      <option value="Both days (Sat 12 – Sun 13 June 2027)">
                        Both days (Sat 12 – Sun 13 June 2027)
                      </option>
                    </select>
                  </div>
                </div>
              ) : (
                <>
                  <div className="space-y-1.5">
                    <label
                      htmlFor="demo-chapter"
                      className="block text-xs font-semibold text-[#0B1033] dark:text-[#F5F6FA]"
                    >
                      Nearest UK regional chapter
                    </label>
                    <select
                      id="demo-chapter"
                      value={chapter}
                      onChange={(e) => setChapter(e.target.value)}
                      className="w-full min-h-[44px] rounded-lg border border-[#0B1033]/20 dark:border-[#F5C400]/30 bg-white dark:bg-[#0B1033] px-3 py-2.5 text-sm text-[#0B1033] dark:text-[#F5F6FA] focus:border-[#0B1033] dark:focus:border-[#F5C400] focus:outline-none"
                    >
                      {contentData.about.chapters.map((ch) => (
                        <option key={ch} value={ch}>
                          {ch}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="demo-details"
                      className="block text-xs font-semibold text-[#0B1033] dark:text-[#F5F6FA]"
                    >
                      {activeModal === "stall"
                        ? "What Malaysian food or craft would you like to bring?"
                        : activeModal === "affiliate"
                        ? "Association or campus society name"
                        : activeModal === "partner"
                        ? "Organisation & sponsorship interest"
                        : "How would you like to get involved? (optional)"}
                    </label>
                    <textarea
                      id="demo-details"
                      rows={3}
                      value={roleOrDetails}
                      onChange={(e) => setRoleOrDetails(e.target.value)}
                      placeholder="Enter a short sample note..."
                      className="w-full rounded-lg border border-[#0B1033]/20 dark:border-[#F5C400]/30 bg-white dark:bg-[#0B1033] px-3.5 py-2.5 text-sm text-[#0B1033] dark:text-[#F5F6FA] placeholder:text-[#6B7490] dark:placeholder:text-[#8E98B8] focus:border-[#0B1033] dark:focus:border-[#F5C400] focus:outline-none"
                    />
                  </div>
                </>
              )}

              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Cancel and close dialog"
                  className="min-h-[44px] px-4 py-2.5 rounded-lg text-sm font-semibold text-[#475069] dark:text-[#C8CFE3] hover:bg-[#F5F6FA] dark:hover:bg-white/10 transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  aria-label={meta.ctaLabel}
                  className="min-h-[44px] px-6 py-2.5 rounded-lg bg-[#B4182D] text-white text-sm font-semibold hover:bg-[#961224] transition-colors cursor-pointer"
                >
                  {meta.ctaLabel}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
