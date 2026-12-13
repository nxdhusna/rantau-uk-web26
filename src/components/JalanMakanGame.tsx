import React, { useCallback, useEffect, useRef, useState } from "react";
import { Play, RotateCcw, Sparkles, Timer } from "lucide-react";

type DishId =
  | "nasi-kandar"
  | "laksa-sarawak"
  | "satay-kajang"
  | "cendol"
  | "teh-tarik";

interface DishOption {
  id: DishId;
  name: string;
  subtitle: string;
}

interface TekaTekiRiddle {
  id: string;
  customerName: string;
  location: string;
  emojiClue: string;
  hintText: string;
  dishId: DishId;
  avatarVariant: number;
}

const DISHES: DishOption[] = [
  { id: "nasi-kandar", name: "Nasi Kandar", subtitle: "Penang curry banjir" },
  { id: "laksa-sarawak", name: "Laksa Sarawak", subtitle: "Spiced prawn broth" },
  { id: "satay-kajang", name: "Satay Kajang", subtitle: "Smoky peanut skewers" },
  { id: "cendol", name: "Cendol", subtitle: "Pandan & gula Melaka" },
  { id: "teh-tarik", name: "Teh Tarik", subtitle: "Frothy mamak pull" },
];

const RIDDLE_DECK: TekaTekiRiddle[] = [
  {
    id: "riddle-satay",
    customerName: "Priya & Family",
    location: "Birmingham",
    emojiClue: "🍢🔥🥜",
    hintText:
      "Skewered marinated meat grilled over charcoal, served with thick spicy peanut sauce!",
    dishId: "satay-kajang",
    avatarVariant: 2,
  },
  {
    id: "riddle-laksa",
    customerName: "Aina",
    location: "Leeds",
    emojiClue: "🍜🦐🍋🌿",
    hintText:
      "Spicy aromatic broth, shredded chicken, prawns, fresh coriander, sambal & lime on rice vermicelli!",
    dishId: "laksa-sarawak",
    avatarVariant: 0,
  },
  {
    id: "riddle-nasikandar",
    customerName: "Danial",
    location: "Glasgow",
    emojiClue: "🍛🍗🌶️🥚",
    hintText:
      "Steamed rice flooded with diverse rich gravies (kuah campur), spiced chicken, and okra!",
    dishId: "nasi-kandar",
    avatarVariant: 4,
  },
  {
    id: "riddle-cendol",
    customerName: "Mei Yan",
    location: "London",
    emojiClue: "🍧🥥🟢🧊",
    hintText:
      "Shaved ice, rich coconut milk, sweet Gula Melaka (palm sugar), and green pandan jelly!",
    dishId: "cendol",
    avatarVariant: 3,
  },
  {
    id: "riddle-tehtarik",
    customerName: "Farhan",
    location: "Manchester",
    emojiClue: "☕💨🫗",
    hintText:
      "Frothy, poured-high pulled tea with condensed milk, sweet and comforting on a winter day!",
    dishId: "teh-tarik",
    avatarVariant: 1,
  },
];

const ROUND_SECONDS = 20;

const shuffleIndices = (length: number, avoidFirst?: number): number[] => {
  const arr = Array.from({ length }, (_, i) => i);
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  if (avoidFirst !== undefined && arr[0] === avoidFirst && arr.length > 1) {
    [arr[0], arr[1]] = [arr[1], arr[0]];
  }
  return arr;
};

const DishIllustration: React.FC<{ id: DishId }> = ({ id }) => {
  switch (id) {
    case "nasi-kandar":
      return (
        <svg
          viewBox="0 0 64 52"
          fill="none"
          className="w-12 h-10 shrink-0"
          aria-hidden="true"
        >
          <ellipse
            cx="32"
            cy="36"
            rx="26"
            ry="12"
            fill="#F5F6FA"
            stroke="#0B1033"
            strokeWidth="1.5"
          />
          <ellipse cx="32" cy="34" rx="20" ry="8.5" fill="#B45309" />
          <path
            d="M18 33C18 22 26 17 33 17C40 17 46 22 46 33Z"
            fill="#FFFDF7"
          />
          <path
            d="M22 25C28 29 38 28 44 24C45 29 41 34 32 34C24 34 20 30 22 25Z"
            fill="#92400E"
            fillOpacity="0.9"
          />
          <ellipse cx="42" cy="32" rx="7" ry="4.5" fill="#B4182D" />
          <rect
            x="17"
            y="29"
            width="9"
            height="4"
            rx="2"
            transform="rotate(-18 17 29)"
            fill="#1A6B3D"
          />
        </svg>
      );

    case "laksa-sarawak":
      return (
        <svg
          viewBox="0 0 64 52"
          fill="none"
          className="w-12 h-10 shrink-0"
          aria-hidden="true"
        >
          <path
            d="M10 24H54C52 39 44 45 32 45C20 45 12 39 10 24Z"
            fill="#0B1033"
            stroke="#F5C400"
            strokeWidth="1.5"
          />
          <ellipse cx="32" cy="24" rx="22" ry="7" fill="#D96B27" />
          <path
            d="M18 24Q26 20 34 25T46 23"
            stroke="#F5C400"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M26 21C30 16 39 17 40 23C36 22 33 24 29 24"
            stroke="#B4182D"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <circle cx="44" cy="24" r="4" fill="#1A6B3D" />
          <path
            d="M24 12C24 8 28 8 28 4M36 11C36 7 40 7 40 3"
            stroke="#F5F6FA"
            strokeOpacity="0.7"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );

    case "satay-kajang":
      return (
        <svg
          viewBox="0 0 64 52"
          fill="none"
          className="w-12 h-10 shrink-0"
          aria-hidden="true"
        >
          <ellipse
            cx="48"
            cy="36"
            rx="11"
            ry="6"
            fill="#D96B27"
            stroke="#F5C400"
            strokeWidth="1.2"
          />
          <rect
            x="8"
            y="31"
            width="12"
            height="12"
            rx="2"
            fill="#F5F6FA"
            stroke="#1A6B3D"
            strokeWidth="1.5"
          />
          {[14, 24, 34].map((x, idx) => (
            <g key={idx} transform={`translate(${x} 8) rotate(22)`}>
              <line
                x1="6"
                y1="0"
                x2="6"
                y2="34"
                stroke="#F5E1B8"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <rect x="1" y="5" width="10" height="7" rx="3" fill="#B45309" />
              <rect x="1" y="13" width="10" height="7" rx="3" fill="#92400E" />
              <rect x="1" y="21" width="10" height="7" rx="3" fill="#B45309" />
            </g>
          ))}
        </svg>
      );

    case "cendol":
      return (
        <svg
          viewBox="0 0 64 52"
          fill="none"
          className="w-12 h-10 shrink-0"
          aria-hidden="true"
        >
          <path
            d="M12 29H52C50 42 42 46 32 46C22 46 14 42 12 29Z"
            fill="#F5F6FA"
            stroke="#0B1033"
            strokeWidth="1.5"
          />
          <path
            d="M16 29C16 14 23 8 32 8C41 8 48 14 48 29Z"
            fill="#E8F4FA"
          />
          <path
            d="M24 12C28 19 36 16 40 24"
            stroke="#78350F"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <path
            d="M21 25L25 22M29 27L34 24M38 26L43 23M25 19L30 17"
            stroke="#1A6B3D"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <circle cx="26" cy="27" r="2.2" fill="#B4182D" />
          <circle cx="37" cy="27" r="2.2" fill="#B4182D" />
        </svg>
      );

    case "teh-tarik":
    default:
      return (
        <svg
          viewBox="0 0 64 52"
          fill="none"
          className="w-12 h-10 shrink-0"
          aria-hidden="true"
        >
          <path
            d="M18 16H44L41 44H21L18 16Z"
            fill="#C88246"
            stroke="#F5F6FA"
            strokeWidth="1.5"
          />
          <path
            d="M43 21C51 21 51 35 42 35"
            stroke="#F5F6FA"
            strokeWidth="3"
            fill="none"
          />
          <ellipse cx="31" cy="16" rx="13" ry="5" fill="#FFF8EB" />
          <circle cx="25" cy="15" r="2" fill="#F5C400" fillOpacity="0.45" />
          <circle cx="35" cy="16" r="2.4" fill="#F5C400" fillOpacity="0.45" />
          <path
            d="M26 8C26 4 30 4 30 1M36 9C36 5 40 5 40 2"
            stroke="#F5C400"
            strokeOpacity="0.8"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );
  }
};

const CustomerAvatar: React.FC<{
  variant: number;
  name: string;
  isHappy?: boolean;
}> = ({ variant, name, isHappy = false }) => {
  const configs = [
    { bg: "#2B2259", skin: "#D9A582", top: "#B4182D", tudung: true },
    { bg: "#1B3358", skin: "#C9936D", top: "#1A6B3D", tudung: false },
    { bg: "#3B1E40", skin: "#AA704E", top: "#F5C400", tudung: false },
    { bg: "#1B2E4B", skin: "#F0C4A7", top: "#2B78C5", tudung: false },
    { bg: "#242A5E", skin: "#B9825E", top: "#B4182D", tudung: false },
  ];
  const c = configs[variant % configs.length];

  return (
    <div
      className={`relative shrink-0 transition-transform duration-200 ${
        isHappy ? "scale-110" : "scale-100"
      }`}
    >
      <svg
        viewBox="0 0 80 80"
        fill="none"
        className={`w-16 h-16 rounded-full border-2 transition-colors duration-200 ${
          isHappy
            ? "border-[#F5C400] shadow-[0_0_16px_rgba(245,196,0,0.75)]"
            : "border-[#F5C400]/60"
        }`}
        role="img"
        aria-label={`Illustrated portrait of ${name}${isHappy ? " smiling happily" : ""}`}
      >
        <rect width="80" height="80" fill={c.bg} />
        <path d="M12 80C12 60 24 54 40 54C56 54 68 60 68 80Z" fill={c.top} />
        {c.tudung ? (
          <path
            d="M22 36C22 18 30 13 40 13C50 13 58 18 58 36L62 66C52 70 28 70 18 66L22 36Z"
            fill="#B4182D"
          />
        ) : (
          <path
            d="M24 34C24 18 31 14 40 14C49 14 56 18 56 34C52 25 46 23 40 23C34 23 28 25 24 34Z"
            fill="#151722"
          />
        )}
        <ellipse cx="40" cy="36" rx="12" ry="14" fill={c.skin} />

        {isHappy ? (
          <>
            {/* Joyful curved smiling eyes */}
            <path
              d="M32.5 35.5C34 33 36.5 33 38 35.5"
              stroke="#0B1033"
              strokeWidth="1.9"
              strokeLinecap="round"
            />
            <path
              d="M42 35.5C43.5 33 46 33 47.5 35.5"
              stroke="#0B1033"
              strokeWidth="1.9"
              strokeLinecap="round"
            />
            {/* Rosy happy cheeks */}
            <circle cx="32" cy="40" r="2.2" fill="#E05A6D" fillOpacity="0.55" />
            <circle cx="48" cy="40" r="2.2" fill="#E05A6D" fillOpacity="0.55" />
            {/* Beaming open smile */}
            <path
              d="M34 41.5C36.5 46 43.5 46 46 41.5Z"
              fill="#B4182D"
              stroke="#5E2D1C"
              strokeWidth="1.2"
              strokeLinejoin="round"
            />
          </>
        ) : (
          <>
            <circle cx="35.5" cy="35" r="1.6" fill="#0B1033" />
            <circle cx="44.5" cy="35" r="1.6" fill="#0B1033" />
            <path
              d="M35.5 42C38 44.5 42 44.5 44.5 42"
              stroke="#5E2D1C"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </>
        )}
      </svg>

      {isHappy && (
        <span
          aria-hidden="true"
          className="absolute -top-2 -right-2 px-1.5 py-0.5 rounded-full bg-[#F5C400] text-[#0B1033] text-[11px] font-bold shadow"
        >
          😋✨
        </span>
      )}
    </div>
  );
};

export const JalanMakanGame: React.FC = () => {
  const [phase, setPhase] = useState<"idle" | "playing" | "ended">("idle");
  const [timeLeft, setTimeLeft] = useState<number>(ROUND_SECONDS);
  const [score, setScore] = useState<number>(0);
  const [solvedCount, setSolvedCount] = useState<number>(0);
  const [deckOrder, setDeckOrder] = useState<number[]>([0, 1, 2, 3, 4]);
  const [deckCursor, setDeckCursor] = useState<number>(0);
  const [isHappy, setIsHappy] = useState<boolean>(false);
  const [toast, setToast] = useState<string | null>(null);
  const [shakingDish, setShakingDish] = useState<DishId | null>(null);

  const toastTimerRef = useRef<number | null>(null);
  const shakeTimerRef = useRef<number | null>(null);
  const advanceTimerRef = useRef<number | null>(null);

  const currentRiddleIndex = deckOrder[deckCursor % deckOrder.length];
  const currentRiddle = RIDDLE_DECK[currentRiddleIndex];

  const clearFeedbackTimers = useCallback(() => {
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    if (shakeTimerRef.current) window.clearTimeout(shakeTimerRef.current);
    if (advanceTimerRef.current) window.clearTimeout(advanceTimerRef.current);
  }, []);

  useEffect(() => {
    return () => clearFeedbackTimers();
  }, [clearFeedbackTimers]);

  // 20-second countdown loop
  useEffect(() => {
    if (phase !== "playing") return;
    if (timeLeft <= 0) {
      setPhase("ended");
      return;
    }

    const id = window.setTimeout(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => window.clearTimeout(id);
  }, [phase, timeLeft]);

  const startRound = () => {
    clearFeedbackTimers();
    setScore(0);
    setSolvedCount(0);
    setTimeLeft(ROUND_SECONDS);
    setDeckOrder(shuffleIndices(RIDDLE_DECK.length));
    setDeckCursor(0);
    setIsHappy(false);
    setToast(null);
    setShakingDish(null);
    setPhase("playing");
  };

  const advanceToNextRiddle = (currentCursor: number, lastIdx: number) => {
    const nextCursor = currentCursor + 1;
    if (nextCursor >= deckOrder.length) {
      setDeckOrder(shuffleIndices(RIDDLE_DECK.length, lastIdx));
      setDeckCursor(0);
    } else {
      setDeckCursor(nextCursor);
    }
    setIsHappy(false);
  };

  const handleDishSelect = (dishId: DishId) => {
    if (phase !== "playing" || isHappy) return;

    if (dishId === currentRiddle.dishId) {
      setScore((prev) => prev + 100);
      setSolvedCount((prev) => prev + 1);
      setIsHappy(true);
      setToast("Betul! Sedap! (+100)");

      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
      toastTimerRef.current = window.setTimeout(() => setToast(null), 1100);

      if (advanceTimerRef.current) window.clearTimeout(advanceTimerRef.current);
      const capturedCursor = deckCursor;
      const capturedIdx = currentRiddleIndex;
      advanceTimerRef.current = window.setTimeout(() => {
        advanceToNextRiddle(capturedCursor, capturedIdx);
      }, 420);
    } else {
      setShakingDish(dishId);
      setToast("Almost! Read the emoji clue again.");
      if (shakeTimerRef.current) window.clearTimeout(shakeTimerRef.current);
      shakeTimerRef.current = window.setTimeout(
        () => setShakingDish(null),
        280
      );
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
      toastTimerRef.current = window.setTimeout(() => setToast(null), 900);
    }
  };

  const timerRatio = Math.max(0, timeLeft / ROUND_SECONDS);

  return (
    <div className="space-y-6">
      {/* Header & Scoreboard */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <p className="text-xs sm:text-sm font-semibold text-[#F5C400]">
            Jalan Makan · Teka-Teki Makan (20-Second Rush)
          </p>
          <h4 className="font-display text-2xl sm:text-3xl font-semibold text-[#F5F6FA]">
            “Teka-Teki Makan” Guess &amp; Match
          </h4>
        </div>

        {/* Live Timer & Score */}
        <div className="flex items-center gap-4 rounded-xl bg-[#0B1033] border border-white/12 px-4 py-2.5 text-xs sm:text-sm shrink-0">
          <div className="flex items-center gap-1.5">
            <Timer
              className="w-4 h-4 text-[#F5C400] shrink-0"
              aria-hidden="true"
            />
            <span className="font-display text-lg font-bold text-[#F5C400] tabular-nums">
              {timeLeft}s
            </span>
          </div>
          <span className="text-white/25" aria-hidden="true">
            |
          </span>
          <div>
            <span className="text-[#C8CFE3]">Guessed: </span>
            <span className="font-display text-lg font-bold text-[#F5F6FA] tabular-nums">
              {solvedCount}
            </span>
          </div>
          <span className="text-white/25" aria-hidden="true">
            |
          </span>
          <div>
            <span className="text-[#C8CFE3]">Score: </span>
            <span className="font-display text-lg font-bold text-[#F5C400] tabular-nums">
              {score}
            </span>
          </div>
        </div>
      </div>

      {/* GPU scaleX Timer Bar */}
      <div
        aria-hidden="true"
        className="w-full h-2 rounded-full bg-[#0B1033] overflow-hidden"
      >
        <div
          className="h-full bg-[#F5C400] origin-left transition-transform duration-300 ease-out"
          style={{ transform: `scaleX(${timerRatio})` }}
        />
      </div>

      {phase === "idle" && (
        <div className="rounded-2xl bg-[#0B1033] border border-[#F5C400]/30 p-6 sm:p-8 text-center space-y-5">
          <div className="flex items-center justify-center gap-3">
            <CustomerAvatar variant={0} name="Aina" />
            <CustomerAvatar variant={1} name="Farhan" isHappy />
            <CustomerAvatar variant={3} name="Mei Yan" />
          </div>
          <div className="space-y-2 max-w-lg mx-auto">
            <h5 className="font-display text-xl sm:text-2xl font-semibold text-[#F5F6FA]">
              Crack the emoji riddles for homesick anak rantau!
            </h5>
            <p className="text-sm text-[#DDE3F4] leading-relaxed">
              Each UK Malaysian customer drops an emoji clue and cultural hint
              without naming the dish. Tap the matching Jalan Makan favourite to
              score <strong className="text-[#F5C400]">+100 points</strong>{" "}
              before the 20-second timer runs out!
            </p>
          </div>
          <button
            type="button"
            onClick={startRound}
            aria-label="Start 20-second Teka-Teki Makan guessing game"
            className="inline-flex items-center justify-center gap-2 min-h-[46px] px-7 py-3 rounded-lg bg-[#F5C400] text-[#0B1033] text-sm sm:text-base font-semibold hover:bg-[#ffd226] active:scale-[0.98] transition-all cursor-pointer"
          >
            <Play className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Start Teka-Teki Makan</span>
          </button>
        </div>
      )}

      {phase === "playing" && (
        <div className="space-y-5">
          {/* Customer Card with Emoji Clue + Cultural Hint + Happy Reaction */}
          <div
            className={`rounded-2xl bg-[#0B1033] border p-5 sm:p-6 flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-5 relative transition-colors duration-200 ${
              isHappy
                ? "border-[#1A6B3D] shadow-[0_0_24px_-6px_rgba(26,107,61,0.7)]"
                : "border-[#F5C400]/40"
            }`}
          >
            <CustomerAvatar
              variant={currentRiddle.avatarVariant}
              name={currentRiddle.customerName}
              isHappy={isHappy}
            />

            <div className="flex-1 text-center sm:text-left space-y-2.5">
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                <p className="text-xs font-semibold text-[#F5C400]">
                  {currentRiddle.customerName} · Based in{" "}
                  {currentRiddle.location}
                </p>
              </div>

              {/* Prominent Emoji Clue Strip */}
              <div className="inline-flex items-center gap-2.5 rounded-xl bg-[#151C4D] border border-[#F5C400]/35 px-3.5 py-2">
                <span className="text-xs font-semibold uppercase tracking-wide text-[#C8CFE3]">
                  Emoji Clue:
                </span>
                <span
                  className="text-xl sm:text-2xl tracking-widest leading-none"
                  aria-label="Emoji clue for dish"
                >
                  {currentRiddle.emojiClue}
                </span>
              </div>

              <blockquote className="font-display text-lg sm:text-xl font-medium text-[#F5F6FA] leading-snug">
                “{currentRiddle.hintText}”
              </blockquote>
            </div>

            {/* Warm Toast Feedback */}
            <div className="min-h-[28px] sm:absolute sm:top-4 sm:right-5">
              {toast && (
                <span
                  role="status"
                  aria-live="polite"
                  className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                    toast.startsWith("Betul")
                      ? "bg-[#1A6B3D] text-white"
                      : "bg-[#D96B27] text-white"
                  }`}
                >
                  {toast}
                </span>
              )}
            </div>
          </div>

          {/* 5 Illustrated Dish Buttons */}
          <div
            className="grid grid-cols-2 sm:grid-cols-5 gap-3"
            aria-label="Choose the Malaysian dish matching the clue"
          >
            {DISHES.map((dish) => {
              const isShaking = shakingDish === dish.id;
              const isMatched = isHappy && dish.id === currentRiddle.dishId;
              return (
                <button
                  key={dish.id}
                  type="button"
                  onClick={() => handleDishSelect(dish.id)}
                  aria-label={`Guess ${dish.name} — ${dish.subtitle}`}
                  className={`min-h-[108px] p-3.5 rounded-xl bg-[#0B1033] border hover:border-[#F5C400] hover:bg-[#1C2566] active:scale-[0.98] transition-all duration-150 flex flex-col items-center justify-center gap-2 text-center cursor-pointer ${
                    isMatched
                      ? "border-[#1A6B3D] bg-[#1A6B3D]/25 scale-[1.02]"
                      : isShaking
                      ? "cozy-shake border-[#D96B27]"
                      : "border-white/15"
                  }`}
                >
                  <DishIllustration id={dish.id} />
                  <div className="space-y-0.5">
                    <span className="block font-display text-sm font-semibold text-[#F5F6FA]">
                      {dish.name}
                    </span>
                    <span className="block text-[11px] text-[#C8CFE3] leading-tight">
                      {dish.subtitle}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {phase === "ended" && (
        <div
          role="status"
          className="rounded-2xl bg-[#F5C400] text-[#0B1033] p-6 sm:p-8 text-center space-y-4"
        >
          <div className="w-12 h-12 rounded-full bg-[#0B1033] text-[#F5C400] flex items-center justify-center mx-auto">
            <Sparkles className="w-6 h-6" aria-hidden="true" />
          </div>
          <div className="space-y-1.5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#0B1033]/75">
              Teka-Teki Makan Complete
            </p>
            <h5 className="font-display text-2xl sm:text-3xl font-bold">
              Betul! You cracked {solvedCount}{" "}
              {solvedCount === 1 ? "riddle" : "riddles"} for our anak rantau!
            </h5>
            <p className="text-sm sm:text-base font-semibold tabular-nums">
              Final score: {score} points · Terima kasih, Foodie Champ!
            </p>
          </div>
          <div className="pt-1">
            <button
              type="button"
              onClick={startRound}
              aria-label="Play Teka-Teki Makan again"
              className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-2.5 rounded-lg bg-[#0B1033] text-[#F5F6FA] text-sm font-semibold hover:bg-[#151C4D] transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Play Again</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
