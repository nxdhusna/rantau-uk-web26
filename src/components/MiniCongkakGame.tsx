import React, { useCallback, useEffect, useRef, useState } from "react";
import { HelpCircle, RotateCcw, Sparkles, X } from "lucide-react";

type TurnOwner = "player" | "bot";

interface GameState {
  pits: number[];
  turn: TurnOwner;
  isAnimating: boolean;
  activePit: number | null;
  handCount: number;
  statusMessage: string;
  gameOver: boolean;
  winner: "player" | "bot" | "draw" | null;
}

const INITIAL_MARBLES_PER_PIT = 5;

const createInitialPits = (): number[] => [
  // Player's 5 kampung pits (indices 0..4, left to right)
  INITIAL_MARBLES_PER_PIT,
  INITIAL_MARBLES_PER_PIT,
  INITIAL_MARBLES_PER_PIT,
  INITIAL_MARBLES_PER_PIT,
  INITIAL_MARBLES_PER_PIT,
  // Player's rumah (storehouse, index 5, right side)
  0,
  // Bot's 5 kampung pits (indices 6..10, right to left)
  INITIAL_MARBLES_PER_PIT,
  INITIAL_MARBLES_PER_PIT,
  INITIAL_MARBLES_PER_PIT,
  INITIAL_MARBLES_PER_PIT,
  INITIAL_MARBLES_PER_PIT,
  // Bot's rumah (storehouse, index 11, left side)
  0,
];

const createInitialState = (): GameState => ({
  pits: createInitialPits(),
  turn: "player",
  isAnimating: false,
  activePit: null,
  handCount: 0,
  statusMessage: "Your turn — pick any non-empty kampung pit on the bottom row.",
  gameOver: false,
  winner: null,
});

// Traditional colorful glass guli marble palette
const GULI_COLORS = [
  "#F5C400", // warm gold
  "#2DD4BF", // jade turquoise
  "#EF4444", // crimson ruby
  "#60A5FA", // cobalt glass
  "#FB923C", // amber orange
  "#34D399", // emerald green
  "#F472B6", // hibiscus pink
  "#A78BFA", // royal violet
];

// Deterministic spiral offsets so marbles sit naturally inside a circular pit
const PIT_MARBLE_OFFSETS: Array<[number, number]> = [
  [0, 0],
  [-9, -6],
  [9, -6],
  [-9, 7],
  [9, 7],
  [0, -12],
  [0, 12],
  [-14, 0],
  [14, 0],
  [-6, -13],
  [6, 13],
  [-12, -10],
];

// Deterministic offsets inside the tall oval rumah storehouses
const RUMAH_MARBLE_OFFSETS: Array<[number, number]> = [
  [0, 0],
  [-10, -12],
  [10, -12],
  [-10, 12],
  [10, 12],
  [0, -24],
  [0, 24],
  [-14, 0],
  [14, 0],
  [-11, -34],
  [11, -34],
  [-11, 34],
  [11, 34],
  [0, -44],
  [0, 44],
  [-6, -20],
  [6, 20],
  [-6, 20],
  [6, -20],
];

// Pit X coordinates for visual columns 0..4
const COL_X = [184, 272, 360, 448, 536];

/**
 * Compute Rantau Buddy Bot's next pit choice (indices 6..10).
 * Prefers landing in its rumah (11), then tembak captures, then fuller pits.
 */
const chooseBotMove = (pits: number[]): number | null => {
  const validIndices = [6, 7, 8, 9, 10].filter((idx) => pits[idx] > 0);
  if (validIndices.length === 0) return null;

  // 1. Check if any pit lands directly in Bot's rumah (index 11)
  for (const idx of validIndices) {
    let curr = idx;
    let rem = pits[idx];
    while (rem > 0) {
      curr = (curr + 1) % 12;
      if (curr === 5) curr = 6; // skip player's rumah
      rem--;
    }
    if (curr === 11) return idx;
  }

  // 2. Check if any pit triggers a tembak capture on Bot's side (6..10)
  let bestCaptureIdx: number | null = null;
  let bestCaptureGain = 0;
  for (const idx of validIndices) {
    const sim = [...pits];
    let rem = sim[idx];
    sim[idx] = 0;
    let curr = idx;
    while (rem > 0) {
      curr = (curr + 1) % 12;
      if (curr === 5) curr = 6;
      sim[curr]++;
      rem--;
    }
    if (curr >= 6 && curr <= 10 && sim[curr] === 1) {
      const opp = 10 - curr;
      if (sim[opp] > bestCaptureGain) {
        bestCaptureGain = sim[opp];
        bestCaptureIdx = idx;
      }
    }
  }
  if (bestCaptureIdx !== null) return bestCaptureIdx;

  // 3. Pick a lively non-empty pit with preference for higher counts
  const sorted = [...validIndices].sort((a, b) => pits[b] - pits[a]);
  return sorted[0];
};

interface MiniCongkakProps {
  embedded?: boolean;
}

export const MiniCongkakGame: React.FC<MiniCongkakProps> = ({
  embedded = false,
}) => {
  const [game, setGame] = useState<GameState>(createInitialState);
  const [showHelp, setShowHelp] = useState(false);

  const timersRef = useRef<number[]>([]);

  const clearAllTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  useEffect(() => {
    return () => clearAllTimers();
  }, [clearAllTimers]);

  // Close How to Play popover on Escape
  useEffect(() => {
    if (!showHelp) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setShowHelp(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [showHelp]);

  const executeMove = useCallback(
    (startIdx: number, mover: TurnOwner, currentPits: number[]) => {
      const initialCount = currentPits[startIdx];
      if (initialCount <= 0) return;

      const workingPits = [...currentPits];
      workingPits[startIdx] = 0;

      const ownRumah = mover === "player" ? 5 : 11;
      const oppRumah = mover === "player" ? 11 : 5;

      // Pre-compute counter-clockwise drop sequence (skipping opponent's rumah)
      const dropSteps: number[] = [];
      let cursor = startIdx;
      for (let i = 0; i < initialCount; i++) {
        cursor = (cursor + 1) % 12;
        if (cursor === oppRumah) {
          cursor = (cursor + 1) % 12;
        }
        dropSteps.push(cursor);
      }

      // Immediately reflect picking up marbles from start pit
      setGame((prev) => ({
        ...prev,
        pits: [...workingPits],
        isAnimating: true,
        activePit: startIdx,
        handCount: initialCount,
        statusMessage:
          mover === "player"
            ? `Sowing ${initialCount} guli counter-clockwise...`
            : `Rantau Buddy Bot picked up ${initialCount} guli...`,
      }));

      // Step through each drop every 200ms
      dropSteps.forEach((targetIdx, stepIndex) => {
        const timerId = window.setTimeout(() => {
          workingPits[targetIdx] += 1;
          const remaining = dropSteps.length - stepIndex - 1;

          // Intermediate drop step
          if (remaining > 0) {
            setGame((prev) => ({
              ...prev,
              pits: [...workingPits],
              activePit: targetIdx,
              handCount: remaining,
            }));
            return;
          }

          // Final marble landed — evaluate tembak capture, extra turn, and end-of-game
          let statusNote = "";
          let extraTurn = false;

          if (targetIdx === ownRumah) {
            extraTurn = true;
            statusNote =
              mover === "player"
                ? "Landed in your rumah — extra turn! Pick another pit."
                : "Rantau Buddy Bot landed in its rumah and gets another turn.";
          } else {
            const landedOnOwnSide =
              mover === "player"
                ? targetIdx >= 0 && targetIdx <= 4
                : targetIdx >= 6 && targetIdx <= 10;

            if (landedOnOwnSide && workingPits[targetIdx] === 1) {
              const oppIdx = 10 - targetIdx;
              if (workingPits[oppIdx] > 0) {
                const captured = workingPits[oppIdx] + 1;
                workingPits[ownRumah] += captured;
                workingPits[targetIdx] = 0;
                workingPits[oppIdx] = 0;
                statusNote =
                  mover === "player"
                    ? `Tembak! You captured ${captured} guli into your rumah!`
                    : `Tembak! Rantau Buddy Bot captured ${captured} guli!`;
              }
            }
          }

          // Check if either player's 5 kampung pits are all empty
          const playerSideSum = workingPits
            .slice(0, 5)
            .reduce((sum, n) => sum + n, 0);
          const botSideSum = workingPits
            .slice(6, 11)
            .reduce((sum, n) => sum + n, 0);

          if (playerSideSum === 0 || botSideSum === 0) {
            // Sweep remaining marbles into each owner's rumah
            for (let i = 0; i < 5; i++) {
              workingPits[5] += workingPits[i];
              workingPits[i] = 0;
            }
            for (let i = 6; i < 11; i++) {
              workingPits[11] += workingPits[i];
              workingPits[i] = 0;
            }

            const playerScore = workingPits[5];
            const botScore = workingPits[11];
            const winner: "player" | "bot" | "draw" =
              playerScore > botScore
                ? "player"
                : botScore > playerScore
                ? "bot"
                : "draw";

            setGame({
              pits: [...workingPits],
              turn: mover,
              isAnimating: false,
              activePit: targetIdx,
              handCount: 0,
              gameOver: true,
              winner,
              statusMessage:
                winner === "player"
                  ? `Tahniah! You won ${playerScore}–${botScore}!`
                  : winner === "bot"
                  ? `Well played! Rantau Buddy Bot edged it ${botScore}–${playerScore}.`
                  : `Tahniah — a friendly ${playerScore}–${botScore} Muhibbah draw!`,
            });
            return;
          }

          const nextTurn: TurnOwner = extraTurn
            ? mover
            : mover === "player"
            ? "bot"
            : "player";

          const defaultNextMsg =
            nextTurn === "player"
              ? "Your turn — pick any non-empty kampung pit."
              : "Rantau Buddy Bot is planning its move...";

          setGame({
            pits: [...workingPits],
            turn: nextTurn,
            isAnimating: false,
            activePit: targetIdx,
            handCount: 0,
            gameOver: false,
            winner: null,
            statusMessage: statusNote
              ? `${statusNote} ${
                  nextTurn === "player" && !extraTurn ? "Your turn." : ""
                }`.trim()
              : defaultNextMsg,
          });
        }, (stepIndex + 1) * 200);

        timersRef.current.push(timerId);
      });
    },
    []
  );

  // Trigger Rantau Buddy Bot automatically when it is the bot's turn
  useEffect(() => {
    if (game.gameOver || game.isAnimating || game.turn !== "bot") return;

    const botThinkTimer = window.setTimeout(() => {
      const botPit = chooseBotMove(game.pits);
      if (botPit !== null) {
        executeMove(botPit, "bot", game.pits);
      }
    }, 520);

    timersRef.current.push(botThinkTimer);
    return () => window.clearTimeout(botThinkTimer);
  }, [game.turn, game.isAnimating, game.gameOver, game.pits, executeMove]);

  const handlePlayerPitClick = (pitIndex: number) => {
    if (game.gameOver || game.isAnimating || game.turn !== "player") return;
    if (pitIndex < 0 || pitIndex > 4 || game.pits[pitIndex] <= 0) return;
    executeMove(pitIndex, "player", game.pits);
  };

  const handleReset = () => {
    clearAllTimers();
    setGame(createInitialState());
  };

  const renderMarbles = (
    count: number,
    cx: number,
    cy: number,
    isRumah: boolean,
    pitSeed: number
  ) => {
    const offsets = isRumah ? RUMAH_MARBLE_OFFSETS : PIT_MARBLE_OFFSETS;
    const visible = Math.min(count, offsets.length);
    const radius = isRumah ? 6.2 : 5.6;

    return Array.from({ length: visible }).map((_, i) => {
      const [dx, dy] = offsets[i];
      const fill = GULI_COLORS[(pitSeed * 3 + i) % GULI_COLORS.length];
      return (
        <g key={i} transform={`translate(${cx + dx} ${cy + dy})`}>
          <circle r={radius} fill={fill} stroke="#2A1508" strokeWidth="0.8" />
          {/* Glass guli specular shine */}
          <circle
            cx={-radius * 0.32}
            cy={-radius * 0.32}
            r={radius * 0.3}
            fill="#FFFFFF"
            fillOpacity="0.72"
          />
        </g>
      );
    });
  };

  const canPlayerAct =
    !game.gameOver && !game.isAnimating && game.turn === "player";

  return (
    <div
      id="congkak-corner"
      className={
        embedded
          ? "space-y-6"
          : "rounded-2xl bg-[#151C4D] border border-[#F5C400]/35 p-5 sm:p-8 space-y-6 shadow-[0_0_32px_-12px_rgba(245,196,0,0.24)]"
      }
    >
      {/* Header row with required Muhibbah Corner badge + How to Play + Reset Board */}
      <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
        <div className="space-y-1.5">
          <p className="text-xs sm:text-sm font-semibold text-[#F5C400]">
            Muhibbah Corner — Play a round like back home
          </p>
          {embedded ? (
            <h4 className="font-display text-2xl sm:text-3xl font-semibold text-[#F5F6FA]">
              Mini Congkak · Kampung Kids Preview
            </h4>
          ) : (
            <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#F5F6FA]">
              Mini Congkak · Kampung Kids Preview
            </h3>
          )}
          <p className="text-xs sm:text-sm text-[#C8CFE3] max-w-xl">
            Take on Rantau Buddy Bot in a quick 5-hole congkak match before you
            visit the Kampung Kids lawn at Festival Rantau 2027.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <div className="relative">
            <button
              type="button"
              onClick={() => setShowHelp((prev) => !prev)}
              aria-expanded={showHelp}
              aria-controls="congkak-how-to-play"
              aria-label={
                showHelp
                  ? "Hide Mini Congkak instructions"
                  : "Show Mini Congkak instructions"
              }
              className="inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-[40px] px-3.5 py-2 rounded-lg bg-[#0B1033] text-[#F5F6FA] border border-white/20 hover:border-[#F5C400]/60 hover:text-[#F5C400] text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
            >
              <HelpCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>How to Play</span>
            </button>

            {showHelp && (
              <div
                id="congkak-how-to-play"
                role="region"
                aria-label="How to play Mini Congkak"
                className="absolute right-0 sm:right-0 left-0 sm:left-auto mt-2 w-[min(20rem,calc(100vw-3rem))] z-30 rounded-xl bg-[#0B1033] text-[#F5F6FA] border border-[#F5C400]/55 p-4 shadow-2xl space-y-2 text-xs leading-relaxed"
              >
                <div className="flex items-center justify-between gap-2 pb-1.5 border-b border-white/12">
                  <span className="font-display text-sm font-semibold text-[#F5C400]">
                    How to Play Congkak
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowHelp(false)}
                    aria-label="Close instructions"
                    className="p-1 rounded text-[#C8CFE3] hover:text-[#F5C400] cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
                <ul className="space-y-1.5 text-[#DDE3F4] list-disc pl-4">
                  <li>
                    Pick any pit on your bottom row (<strong>kampung</strong>)
                    to sow its glass marbles (<strong>guli</strong>){" "}
                    counter-clockwise, one by one.
                  </li>
                  <li>
                    Drop into your right storehouse (<strong>rumah</strong>) and
                    skip the Bot&apos;s left storehouse.
                  </li>
                  <li>
                    Land your last marble in your <strong>rumah</strong> for an{" "}
                    <strong>extra turn</strong>.
                  </li>
                  <li>
                    <strong>Tembak:</strong> Land your last marble in an empty
                    pit on your own side to capture all guli directly across!
                  </li>
                  <li>
                    The round ends when one side&apos;s 5 pits are empty — most
                    guli in your <strong>rumah</strong> wins.
                  </li>
                </ul>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={handleReset}
            aria-label="Reset Mini Congkak board to start a new game"
            className="inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-[40px] px-3.5 py-2 rounded-lg bg-[#F5C400] text-[#0B1033] hover:bg-[#ffd226] text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
          >
            <RotateCcw className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Reset Board</span>
          </button>
        </div>
      </div>

      {/* Turn Indicator & Live Score Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center rounded-xl bg-[#0B1033] border border-white/12 px-4 py-3">
        <div className="sm:col-span-7 flex items-center gap-2.5">
          <span
            className={`text-xs font-semibold px-2.5 py-1 rounded-md shrink-0 ${
              game.gameOver
                ? "bg-[#F5C400] text-[#0B1033]"
                : game.turn === "player"
                ? "bg-[#F5C400]/20 text-[#F5C400]"
                : "bg-[#B4182D]/30 text-[#FFD6DC]"
            }`}
          >
            {game.gameOver
              ? "Round Complete"
              : game.turn === "player"
              ? "Your Turn"
              : "Buddy Bot"}
          </span>
          <p
            aria-live="polite"
            className="text-xs sm:text-sm text-[#DDE3F4] leading-snug"
          >
            {game.statusMessage}
          </p>
        </div>

        <div className="sm:col-span-5 flex items-center justify-between sm:justify-end gap-5 text-xs sm:text-sm border-t sm:border-t-0 border-white/10 pt-2.5 sm:pt-0">
          <div className="flex items-baseline gap-1.5">
            <span className="text-[#C8CFE3]">Rantau Buddy Bot:</span>
            <span className="font-display text-lg font-bold text-[#F5F6FA] tabular-nums">
              {game.pits[11]}
            </span>
          </div>
          <span className="text-white/25" aria-hidden="true">
            |
          </span>
          <div className="flex items-baseline gap-1.5">
            <span className="text-[#C8CFE3]">You:</span>
            <span className="font-display text-lg font-bold text-[#F5C400] tabular-nums">
              {game.pits[5]}
            </span>
          </div>
        </div>
      </div>

      {/* Celebratory End-of-Round Banner ("Tahniah!" / "Well played!") */}
      {game.gameOver && (
        <div
          role="status"
          className="rounded-xl bg-[#F5C400] text-[#0B1033] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >
          <div className="flex items-start gap-3">
            <Sparkles className="w-6 h-6 shrink-0 mt-0.5" aria-hidden="true" />
            <div className="space-y-0.5">
              <p className="font-display text-xl sm:text-2xl font-bold">
                {game.winner === "player"
                  ? "Tahniah! You won the round!"
                  : game.winner === "bot"
                  ? "Well played! Rantau Buddy Bot won this one!"
                  : "Tahniah! Well played — it’s a draw!"}
              </p>
              <p className="text-xs sm:text-sm font-medium text-[#0B1033]/85 tabular-nums">
                Final Rumah count — You: {game.pits[5]} guli · Rantau Buddy Bot:{" "}
                {game.pits[11]} guli
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleReset}
            aria-label="Play another round of Mini Congkak"
            className="min-h-[44px] px-5 py-2.5 rounded-lg bg-[#0B1033] text-[#F5F6FA] text-sm font-semibold hover:bg-[#151C4D] transition-colors cursor-pointer shrink-0"
          >
            Play another round
          </button>
        </div>
      )}

      {/* Illustrated Wooden Congkak Board SVG */}
      <div className="w-full overflow-hidden">
        <svg
          viewBox="0 0 720 272"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-auto block select-none"
          role="img"
          aria-label="Illustrated wooden Malaysian congkak board with 5 kampung holes per row and 2 large rumah storehouses filled with colourful guli marbles"
        >
          <defs>
            <linearGradient id="woodBody" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#8C5328" />
              <stop offset="50%" stopColor="#6D3D1B" />
              <stop offset="100%" stopColor="#4A270F" />
            </linearGradient>
            <linearGradient id="woodRim" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#B8763C" />
              <stop offset="50%" stopColor="#9A5D2B" />
              <stop offset="100%" stopColor="#B8763C" />
            </linearGradient>
            <radialGradient id="pitShadow" cx="50%" cy="40%" r="60%">
              <stop offset="0%" stopColor="#3B1E0B" />
              <stop offset="85%" stopColor="#261206" />
              <stop offset="100%" stopColor="#1B0C04" />
            </radialGradient>
          </defs>

          {/* Row ownership labels */}
          <text
            x="360"
            y="22"
            textAnchor="middle"
            fill="#C8CFE3"
            fontSize="12"
            fontWeight="600"
            fontFamily="sans-serif"
          >
            Rantau Buddy Bot (Top Row · ← Counter-Clockwise)
          </text>
          <text
            x="360"
            y="264"
            textAnchor="middle"
            fill="#F5C400"
            fontSize="12"
            fontWeight="600"
            fontFamily="sans-serif"
          >
            Your Kampung Row (Tap a pit · → Counter-Clockwise)
          </text>

          {/* Carved boat-shaped traditional kayu congkak board */}
          <path
            d="M26 140C42 74 96 42 184 40H536C624 42 678 74 694 140C678 206 624 238 536 240H184C96 238 42 206 26 140Z"
            fill="url(#woodBody)"
            stroke="url(#woodRim)"
            strokeWidth="4"
          />

          {/* Subtle carved golden songket wood-inlay motif on prow ends */}
          <path
            d="M42 140L52 132L60 140L52 148Z"
            fill="#F5C400"
            fillOpacity="0.65"
          />
          <path
            d="M678 140L668 132L660 140L668 148Z"
            fill="#F5C400"
            fillOpacity="0.65"
          />

          {/* Subtle wood grain lines */}
          <path
            d="M152 60H568M152 220H568"
            stroke="#F5C400"
            strokeOpacity="0.16"
            strokeWidth="1.2"
          />
          <line
            x1="158"
            y1="140"
            x2="562"
            y2="140"
            stroke="#2B1406"
            strokeOpacity="0.45"
            strokeWidth="1.5"
            strokeDasharray="6 6"
          />

          {/* Left Large Rumah (Index 11 — Rantau Buddy Bot Storehouse) */}
          <g>
            <ellipse
              cx="102"
              cy="140"
              rx="36"
              ry="64"
              fill="url(#pitShadow)"
              stroke={game.activePit === 11 ? "#F5C400" : "#B8763C"}
              strokeWidth={game.activePit === 11 ? "3.5" : "2"}
            />
            {renderMarbles(game.pits[11], 102, 140, true, 11)}
            <rect
              x="76"
              y="196"
              width="52"
              height="20"
              rx="6"
              fill="#0B1033"
              stroke="#F5C400"
              strokeOpacity="0.4"
            />
            <text
              x="102"
              y="210"
              textAnchor="middle"
              fill="#F5F6FA"
              fontSize="11"
              fontWeight="700"
              fontFamily="sans-serif"
            >
              Bot: {game.pits[11]}
            </text>
          </g>

          {/* Right Large Rumah (Index 5 — Your Storehouse) */}
          <g>
            <ellipse
              cx="618"
              cy="140"
              rx="36"
              ry="64"
              fill="url(#pitShadow)"
              stroke={game.activePit === 5 ? "#F5C400" : "#F5C400"}
              strokeOpacity={game.activePit === 5 ? "1" : "0.65"}
              strokeWidth={game.activePit === 5 ? "3.5" : "2.2"}
            />
            {renderMarbles(game.pits[5], 618, 140, true, 5)}
            <rect
              x="590"
              y="196"
              width="56"
              height="20"
              rx="6"
              fill="#F5C400"
            />
            <text
              x="618"
              y="210"
              textAnchor="middle"
              fill="#0B1033"
              fontSize="11"
              fontWeight="700"
              fontFamily="sans-serif"
            >
              You: {game.pits[5]}
            </text>
          </g>

          {/* Top Row: Bot's 5 Kampung Pits (visual left-to-right = indices 10, 9, 8, 7, 6) */}
          {[10, 9, 8, 7, 6].map((pitIdx, colIdx) => {
            const cx = COL_X[colIdx];
            const cy = 96;
            const count = game.pits[pitIdx];
            const isHighlighted = game.activePit === pitIdx;
            return (
              <g key={pitIdx}>
                <circle
                  cx={cx}
                  cy={cy}
                  r="31"
                  fill="url(#pitShadow)"
                  stroke={isHighlighted ? "#F5C400" : "#A66A38"}
                  strokeWidth={isHighlighted ? "3.5" : "1.8"}
                />
                {renderMarbles(count, cx, cy, false, pitIdx)}
                <circle
                  cx={cx}
                  cy={cy - 34}
                  r="11"
                  fill="#0B1033"
                  stroke={isHighlighted ? "#F5C400" : "#F5F6FA"}
                  strokeOpacity={isHighlighted ? "1" : "0.35"}
                />
                <text
                  x={cx}
                  y={cy - 30}
                  textAnchor="middle"
                  fill="#F5F6FA"
                  fontSize="11"
                  fontWeight="700"
                  fontFamily="sans-serif"
                >
                  {count}
                </text>
              </g>
            );
          })}

          {/* Bottom Row: Player's 5 Interactive Kampung Pits (visual left-to-right = indices 0, 1, 2, 3, 4) */}
          {[0, 1, 2, 3, 4].map((pitIdx, colIdx) => {
            const cx = COL_X[colIdx];
            const cy = 184;
            const count = game.pits[pitIdx];
            const isHighlighted = game.activePit === pitIdx;
            const isPlayable = canPlayerAct && count > 0;

            return (
              <g
                key={pitIdx}
                onClick={() => handlePlayerPitClick(pitIdx)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    handlePlayerPitClick(pitIdx);
                  }
                }}
                role="button"
                tabIndex={isPlayable ? 0 : -1}
                aria-disabled={!isPlayable}
                aria-label={`Your kampung pit ${pitIdx + 1}, ${count} guli marbles${
                  isPlayable ? ", press to sow" : ""
                }`}
                className={
                  isPlayable
                    ? "cursor-pointer focus:outline-none"
                    : "cursor-not-allowed"
                }
              >
                {isPlayable && (
                  <circle
                    cx={cx}
                    cy={cy}
                    r="35"
                    fill="none"
                    stroke="#F5C400"
                    strokeOpacity="0.35"
                    strokeWidth="2"
                    strokeDasharray="4 4"
                  />
                )}
                <circle
                  cx={cx}
                  cy={cy}
                  r="31"
                  fill="url(#pitShadow)"
                  stroke={
                    isHighlighted
                      ? "#F5C400"
                      : isPlayable
                      ? "#F5C400"
                      : "#A66A38"
                  }
                  strokeOpacity={isHighlighted || isPlayable ? "1" : "0.75"}
                  strokeWidth={isHighlighted ? "3.8" : isPlayable ? "2.4" : "1.8"}
                />
                {renderMarbles(count, cx, cy, false, pitIdx)}
                <circle
                  cx={cx}
                  cy={cy + 34}
                  r="11.5"
                  fill={isPlayable ? "#F5C400" : "#0B1033"}
                  stroke="#0B1033"
                  strokeWidth="1.2"
                />
                <text
                  x={cx}
                  y={cy + 38}
                  textAnchor="middle"
                  fill={isPlayable ? "#0B1033" : "#C8CFE3"}
                  fontSize="11"
                  fontWeight="700"
                  fontFamily="sans-serif"
                >
                  {count}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Touch-friendly mobile & keyboard pit buttons directly below the board */}
      <div className="grid grid-cols-5 gap-2" aria-label="Quick pit controls">
        {[0, 1, 2, 3, 4].map((pitIdx) => {
          const count = game.pits[pitIdx];
          const isPlayable = canPlayerAct && count > 0;
          return (
            <button
              key={pitIdx}
              type="button"
              disabled={!isPlayable}
              onClick={() => handlePlayerPitClick(pitIdx)}
              aria-label={`Sow ${count} guli marbles from your pit ${pitIdx + 1}`}
              className={`min-h-[44px] py-2 px-1.5 rounded-lg text-xs font-semibold tabular-nums transition-all duration-150 flex flex-col items-center justify-center ${
                isPlayable
                  ? "bg-[#0B1033] text-[#F5C400] border border-[#F5C400]/50 hover:bg-[#F5C400] hover:text-[#0B1033] cursor-pointer"
                  : "bg-[#0B1033]/50 text-[#8E98B8] border border-white/10 cursor-not-allowed"
              }`}
            >
              <span>Pit {pitIdx + 1}</span>
              <span className="text-[11px] opacity-85">{count} guli</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
