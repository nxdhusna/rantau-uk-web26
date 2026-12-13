import React, { useState } from "react";
import { Eraser, Paintbrush, Shuffle, Wind, X } from "lucide-react";

export type StudioMotif = "wau" | "batik";

export interface FlyingKiteConfig {
  motif: StudioMotif;
  colors: Record<string, string>;
}

/**
 * 7 Malaysian Canting Paint Wells
 */
export const MALAYSIAN_PALETTE = [
  { name: "Crimson Red", hex: "#B4182D" },
  { name: "Royal Gold", hex: "#F5C400" },
  { name: "Midnight Navy", hex: "#0B1033" },
  { name: "Pandan Green", hex: "#1A6B3D" },
  { name: "Mangosteen Purple", hex: "#5C1D42" },
  { name: "Sky Blue", hex: "#2B78C5" },
  { name: "Ivory", hex: "#F5F6FA" },
] as const;

const BLANK_FILL = "rgba(245, 246, 250, 0.08)";
const FLIGHT_BLANK_FILL = "rgba(11, 16, 51, 0.85)";

const WAU_REGION_KEYS = [
  "crown",
  "wingOuterL",
  "wingOuterR",
  "wingInnerL",
  "wingInnerR",
  "wingFloralL",
  "wingFloralR",
  "hibiscusPetals",
  "hibiscusCore",
  "waist",
  "crescentOuter",
  "crescentInner",
  "tailAccents",
] as const;

const BATIK_REGION_KEYS = [
  "borderOuter",
  "clothBg",
  "cornerTL",
  "cornerTR",
  "cornerBL",
  "cornerBR",
  "cantingFrame",
  "leaves",
  "petalTop",
  "petalRight",
  "petalBottomRight",
  "petalBottomLeft",
  "petalLeft",
  "stamenRing",
  "pollenDots",
] as const;

const createBlankMap = (keys: readonly string[]): Record<string, string> =>
  Object.fromEntries(keys.map((k) => [k, BLANK_FILL]));

const WAU_BLANK_COLORS: Record<string, string> = createBlankMap(WAU_REGION_KEYS);
const BATIK_BLANK_COLORS: Record<string, string> =
  createBlankMap(BATIK_REGION_KEYS);

const CANTING_HEX_LIST = MALAYSIAN_PALETTE.map((c) => c.hex);

interface MotifSvgProps {
  motif: StudioMotif;
  colors: Record<string, string>;
  onPaintRegion?: (regionId: string) => void;
  interactive?: boolean;
  inFlight?: boolean;
  className?: string;
}

/**
 * Shared inline SVG renderer for both the blank-canvas Batik & Wau Studio
 * and the miniature custom-colored kite soaring across the Hero/Festival sky.
 */
export const PaintedMotifSvg: React.FC<MotifSvgProps> = ({
  motif,
  colors,
  onPaintRegion,
  interactive = false,
  inFlight = false,
  className = "w-full h-auto",
}) => {
  const fillFor = (id: string) => {
    const val = colors[id];
    if (!val || val === BLANK_FILL) {
      return inFlight ? FLIGHT_BLANK_FILL : BLANK_FILL;
    }
    return val;
  };

  const regionProps = (id: string, label: string) => {
    if (!interactive || !onPaintRegion) return {};
    return {
      onClick: () => onPaintRegion(id),
      onKeyDown: (e: React.KeyboardEvent<SVGElement>) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onPaintRegion(id);
        }
      },
      role: "button" as const,
      tabIndex: 0,
      "aria-label": `Paint ${label}`,
      className:
        "cursor-pointer transition-[fill,opacity] duration-150 hover:opacity-85 focus:outline-none",
    };
  };

  if (motif === "wau") {
    return (
      <svg
        viewBox="0 0 360 320"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        role="img"
        aria-label="Paintable Wau Bulan traditional Malaysian crescent kite line-art canvas"
      >
        {/* Upper kite crown */}
        <path
          d="M180 16L205 52L180 68L155 52Z"
          fill={fillFor("crown")}
          stroke="#F5C400"
          strokeWidth="2.2"
          strokeLinejoin="round"
          {...regionProps("crown", "kite crown")}
        />

        {/* Sweeping Left Outer Wing */}
        <path
          d="M180 48C144 82 78 90 24 126C42 176 102 200 180 182V48Z"
          fill={fillFor("wingOuterL")}
          stroke="#F5C400"
          strokeWidth="2.4"
          strokeLinejoin="round"
          {...regionProps("wingOuterL", "left outer wing")}
        />

        {/* Sweeping Right Outer Wing */}
        <path
          d="M180 48C216 82 282 90 336 126C318 176 258 200 180 182V48Z"
          fill={fillFor("wingOuterR")}
          stroke="#F5C400"
          strokeWidth="2.4"
          strokeLinejoin="round"
          {...regionProps("wingOuterR", "right outer wing")}
        />

        {/* Symmetric Left & Right Inner Wing Panels */}
        <path
          d="M168 82C134 102 88 108 54 132C68 164 112 178 168 164Z"
          fill={fillFor("wingInnerL")}
          stroke="#F5C400"
          strokeWidth="2"
          strokeLinejoin="round"
          {...regionProps("wingInnerL", "left inner wing panel")}
        />
        <path
          d="M192 82C226 102 272 108 306 132C292 164 248 178 192 164Z"
          fill={fillFor("wingInnerR")}
          stroke="#F5C400"
          strokeWidth="2"
          strokeLinejoin="round"
          {...regionProps("wingInnerR", "right inner wing panel")}
        />

        {/* Symmetric Songket Floral Diamonds inside each wing */}
        <path
          d="M84 134L114 114L138 138L108 156Z"
          fill={fillFor("wingFloralL")}
          stroke="#F5C400"
          strokeWidth="1.9"
          strokeLinejoin="round"
          {...regionProps("wingFloralL", "left wing floral diamond")}
        />
        <path
          d="M276 134L246 114L222 138L252 156Z"
          fill={fillFor("wingFloralR")}
          stroke="#F5C400"
          strokeWidth="1.9"
          strokeLinejoin="round"
          {...regionProps("wingFloralR", "right wing floral diamond")}
        />

        {/* Waist bridge */}
        <path
          d="M162 182L152 224L180 212L208 224L198 182Z"
          fill={fillFor("waist")}
          stroke="#F5C400"
          strokeWidth="2.1"
          strokeLinejoin="round"
          {...regionProps("waist", "kite waist")}
        />

        {/* Lower crescent moon tail */}
        <path
          d="M70 220C102 270 138 292 180 292C222 292 258 270 290 220C250 246 218 254 180 254C142 254 110 246 70 220Z"
          fill={fillFor("crescentOuter")}
          stroke="#F5C400"
          strokeWidth="2.4"
          strokeLinejoin="round"
          {...regionProps("crescentOuter", "crescent moon tail")}
        />

        {/* Inner crescent filigree band */}
        <path
          d="M106 244C128 270 152 280 180 280C208 280 232 270 254 244C228 258 206 264 180 264C154 264 132 258 106 244Z"
          fill={fillFor("crescentInner")}
          stroke="#F5C400"
          strokeWidth="1.9"
          strokeLinejoin="round"
          {...regionProps("crescentInner", "inner crescent filigree band")}
        />

        {/* Decorative tail diamonds & tip beads */}
        <g {...regionProps("tailAccents", "tail tassel ornaments")}>
          <path
            d="M180 292L189 304L180 315L171 304Z"
            fill={fillFor("tailAccents")}
            stroke="#F5C400"
            strokeWidth="1.8"
          />
          <circle
            cx="70"
            cy="226"
            r="6.5"
            fill={fillFor("tailAccents")}
            stroke="#F5C400"
            strokeWidth="1.8"
          />
          <circle
            cx="290"
            cy="226"
            r="6.5"
            fill={fillFor("tailAccents")}
            stroke="#F5C400"
            strokeWidth="1.8"
          />
        </g>

        {/* Central Bunga Raya 5-petal crest */}
        <g
          transform="translate(180 128)"
          {...regionProps("hibiscusPetals", "central bunga raya petals")}
        >
          <circle
            cx="0"
            cy="-19"
            r="15"
            fill={fillFor("hibiscusPetals")}
            stroke="#F5C400"
            strokeWidth="2"
          />
          <circle
            cx="18"
            cy="-6"
            r="15"
            fill={fillFor("hibiscusPetals")}
            stroke="#F5C400"
            strokeWidth="2"
          />
          <circle
            cx="11"
            cy="15"
            r="15"
            fill={fillFor("hibiscusPetals")}
            stroke="#F5C400"
            strokeWidth="2"
          />
          <circle
            cx="-11"
            cy="15"
            r="15"
            fill={fillFor("hibiscusPetals")}
            stroke="#F5C400"
            strokeWidth="2"
          />
          <circle
            cx="-18"
            cy="-6"
            r="15"
            fill={fillFor("hibiscusPetals")}
            stroke="#F5C400"
            strokeWidth="2"
          />
        </g>

        {/* Hibiscus golden core */}
        <circle
          cx="180"
          cy="128"
          r="11.5"
          fill={fillFor("hibiscusCore")}
          stroke="#F5C400"
          strokeWidth="2.1"
          {...regionProps("hibiscusCore", "bunga raya centre")}
        />
      </svg>
    );
  }

  // Bunga Raya Batik line-art motif with crisp gold canting outlines
  return (
    <svg
      viewBox="0 0 360 320"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Paintable Bunga Raya Batik cloth line-art canvas with canting borders"
    >
      {/* Outer Batik canting border */}
      <rect
        x="18"
        y="16"
        width="324"
        height="288"
        rx="14"
        fill={fillFor("borderOuter")}
        stroke="#F5C400"
        strokeWidth="2.4"
        {...regionProps("borderOuter", "outer batik border")}
      />

      {/* Inner wax-resist cloth background */}
      <rect
        x="34"
        y="32"
        width="292"
        height="256"
        rx="8"
        fill={fillFor("clothBg")}
        stroke="#F5C400"
        strokeWidth="2.2"
        {...regionProps("clothBg", "batik cloth background")}
      />

      {/* Four individually paintable corner pucuk rebung triangles */}
      <polygon
        points="34,32 98,32 34,94"
        fill={fillFor("cornerTL")}
        stroke="#F5C400"
        strokeWidth="2"
        strokeLinejoin="round"
        {...regionProps("cornerTL", "top-left pucuk rebung corner")}
      />
      <polygon
        points="326,32 262,32 326,94"
        fill={fillFor("cornerTR")}
        stroke="#F5C400"
        strokeWidth="2"
        strokeLinejoin="round"
        {...regionProps("cornerTR", "top-right pucuk rebung corner")}
      />
      <polygon
        points="34,288 98,288 34,226"
        fill={fillFor("cornerBL")}
        stroke="#F5C400"
        strokeWidth="2"
        strokeLinejoin="round"
        {...regionProps("cornerBL", "bottom-left pucuk rebung corner")}
      />
      <polygon
        points="326,288 262,288 326,226"
        fill={fillFor("cornerBR")}
        stroke="#F5C400"
        strokeWidth="2"
        strokeLinejoin="round"
        {...regionProps("cornerBR", "bottom-right pucuk rebung corner")}
      />

      {/* Diamond canting medallion */}
      <path
        d="M180 46L294 160L180 274L66 160Z"
        fill={fillFor("cantingFrame")}
        stroke="#F5C400"
        strokeWidth="2.2"
        strokeDasharray="6 3"
        {...regionProps("cantingFrame", "canting diamond medallion")}
      />

      {/* Four hibiscus leaves around the bloom */}
      <g {...regionProps("leaves", "batik leaves")}>
        <ellipse
          cx="118"
          cy="112"
          rx="28"
          ry="13"
          transform="rotate(-38 118 112)"
          fill={fillFor("leaves")}
          stroke="#F5C400"
          strokeWidth="2"
        />
        <ellipse
          cx="242"
          cy="112"
          rx="28"
          ry="13"
          transform="rotate(38 242 112)"
          fill={fillFor("leaves")}
          stroke="#F5C400"
          strokeWidth="2"
        />
        <ellipse
          cx="118"
          cy="208"
          rx="28"
          ry="13"
          transform="rotate(38 118 208)"
          fill={fillFor("leaves")}
          stroke="#F5C400"
          strokeWidth="2"
        />
        <ellipse
          cx="242"
          cy="208"
          rx="28"
          ry="13"
          transform="rotate(-38 242 208)"
          fill={fillFor("leaves")}
          stroke="#F5C400"
          strokeWidth="2"
        />
      </g>

      {/* Individually paintable 5 Bunga Raya petals */}
      <circle
        cx="180"
        cy="112"
        r="34"
        fill={fillFor("petalTop")}
        stroke="#F5C400"
        strokeWidth="2.2"
        {...regionProps("petalTop", "top hibiscus petal")}
      />
      <circle
        cx="226"
        cy="145"
        r="34"
        fill={fillFor("petalRight")}
        stroke="#F5C400"
        strokeWidth="2.2"
        {...regionProps("petalRight", "right hibiscus petal")}
      />
      <circle
        cx="208"
        cy="198"
        r="34"
        fill={fillFor("petalBottomRight")}
        stroke="#F5C400"
        strokeWidth="2.2"
        {...regionProps("petalBottomRight", "bottom right hibiscus petal")}
      />
      <circle
        cx="152"
        cy="198"
        r="34"
        fill={fillFor("petalBottomLeft")}
        stroke="#F5C400"
        strokeWidth="2.2"
        {...regionProps("petalBottomLeft", "bottom left hibiscus petal")}
      />
      <circle
        cx="134"
        cy="145"
        r="34"
        fill={fillFor("petalLeft")}
        stroke="#F5C400"
        strokeWidth="2.2"
        {...regionProps("petalLeft", "left hibiscus petal")}
      />

      {/* Central stamen ring */}
      <circle
        cx="180"
        cy="160"
        r="22"
        fill={fillFor("stamenRing")}
        stroke="#F5C400"
        strokeWidth="2.2"
        {...regionProps("stamenRing", "hibiscus stamen centre")}
      />

      {/* Wax-resist batik dot accents */}
      <g {...regionProps("pollenDots", "batik wax dots")}>
        {[
          [180, 160, 7],
          [180, 62, 5.5],
          [180, 258, 5.5],
          [82, 160, 5.5],
          [278, 160, 5.5],
        ].map(([cx, cy, r], i) => (
          <circle
            key={i}
            cx={cx}
            cy={cy}
            r={r}
            fill={fillFor("pollenDots")}
            stroke="#F5C400"
            strokeWidth="1.8"
          />
        ))}
      </g>
    </svg>
  );
};

interface BatikWauStudioProps {
  flyingKite: FlyingKiteConfig | null;
  onLaunchKite: (config: FlyingKiteConfig) => void;
  onLandKite: () => void;
}

export const BatikWauStudio: React.FC<BatikWauStudioProps> = ({
  flyingKite,
  onLaunchKite,
  onLandKite,
}) => {
  const [motif, setMotif] = useState<StudioMotif>("wau");
  const [selectedColor, setSelectedColor] = useState<string>(
    MALAYSIAN_PALETTE[0].hex
  );
  // Start completely blank/uncolored for both motifs
  const [wauColors, setWauColors] =
    useState<Record<string, string>>(WAU_BLANK_COLORS);
  const [batikColors, setBatikColors] =
    useState<Record<string, string>>(BATIK_BLANK_COLORS);

  const activeColors = motif === "wau" ? wauColors : batikColors;
  const setActiveColors = motif === "wau" ? setWauColors : setBatikColors;

  const paintedCount = Object.values(activeColors).filter(
    (v) => v !== BLANK_FILL
  ).length;
  const totalRegions = Object.keys(activeColors).length;

  const handlePaintRegion = (regionId: string) => {
    setActiveColors((prev) => ({
      ...prev,
      [regionId]: selectedColor,
    }));
  };

  const handleAutoColor = () => {
    const keys = Object.keys(activeColors);
    const next: Record<string, string> = {};
    keys.forEach((k) => {
      const randHex =
        CANTING_HEX_LIST[Math.floor(Math.random() * CANTING_HEX_LIST.length)];
      next[k] = randHex;
    });
    // Keep symmetric wings & batik corners balanced
    if (motif === "wau") {
      next.wingOuterR = next.wingOuterL;
      next.wingInnerR = next.wingInnerL;
      next.wingFloralR = next.wingFloralL;
    } else {
      next.cornerTR = next.cornerTL;
      next.cornerBL = next.cornerTL;
      next.cornerBR = next.cornerTL;
    }
    setActiveColors(next);
  };

  const handleClear = () => {
    setActiveColors(
      motif === "wau" ? { ...WAU_BLANK_COLORS } : { ...BATIK_BLANK_COLORS }
    );
  };

  const handleFly = () => {
    onLaunchKite({
      motif,
      colors: { ...activeColors },
    });
  };

  const selectedSwatch =
    MALAYSIAN_PALETTE.find((c) => c.hex === selectedColor) ||
    MALAYSIAN_PALETTE[0];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
      {/* Left: Blank-Canvas Interactive Paintable SVG */}
      <div className="lg:col-span-6 space-y-3">
        <div className="relative rounded-2xl bg-[#0B1033] border border-[#F5C400]/35 p-4 sm:p-6 flex items-center justify-center shadow-inner">
          <PaintedMotifSvg
            motif={motif}
            colors={activeColors}
            onPaintRegion={handlePaintRegion}
            interactive
            className="w-full max-w-[340px] h-auto select-none"
          />

          {/* Subtle progress counter */}
          <span className="absolute top-3 right-3 px-2.5 py-1 rounded-md bg-[#151C4D]/90 border border-[#F5C400]/30 text-[11px] font-semibold text-[#F5C400] tabular-nums">
            {paintedCount} / {totalRegions} painted
          </span>
        </div>

        <p className="text-xs text-[#C8CFE3] text-center">
          Click or tap any blank outline segment to flood-fill it with{" "}
          <span className="font-semibold text-[#F5C400]">
            {selectedSwatch.name}
          </span>
          .
        </p>
      </div>

      {/* Right: Painter's Controls — Motif Switcher, 7 Canting Paint Wells, Actions */}
      <div className="lg:col-span-6 space-y-5">
        <div className="space-y-1.5">
          <p className="text-xs sm:text-sm font-semibold text-[#F5C400]">
            Kampung Kids · Blank Canvas Canting Studio
          </p>
          <h4 className="font-display text-2xl sm:text-3xl font-semibold text-[#F5F6FA]">
            Paint your own Wau Bulan or Batik
          </h4>
          <p className="text-sm text-[#DDE3F4] leading-relaxed">
            Start from crisp gold canting outlines on dark indigo, dip your
            brush into traditional Malaysian colours, and launch your painted
            design over Riverside Fields.
          </p>
        </div>

        {/* Motif Switcher */}
        <div className="space-y-2">
          <span className="text-xs font-semibold text-[#C8CFE3] block">
            Choose line-art canvas
          </span>
          <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-[#0B1033] border border-white/12">
            <button
              type="button"
              onClick={() => setMotif("wau")}
              aria-pressed={motif === "wau"}
              aria-label="Switch canvas to Wau Bulan kite line-art"
              className={`min-h-[44px] px-3 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors duration-200 cursor-pointer ${
                motif === "wau"
                  ? "bg-[#F5C400] text-[#0B1033]"
                  : "text-[#DDE3F4] hover:text-[#F5C400]"
              }`}
            >
              Wau Bulan
            </button>
            <button
              type="button"
              onClick={() => setMotif("batik")}
              aria-pressed={motif === "batik"}
              aria-label="Switch canvas to Bunga Raya Batik line-art"
              className={`min-h-[44px] px-3 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors duration-200 cursor-pointer ${
                motif === "batik"
                  ? "bg-[#F5C400] text-[#0B1033]"
                  : "text-[#DDE3F4] hover:text-[#F5C400]"
              }`}
            >
              Bunga Raya Batik
            </button>
          </div>
        </div>

        {/* Painter's Color Palette with Active Selected Brush Indicator */}
        <div className="space-y-3 rounded-xl bg-[#0B1033]/80 border border-white/12 p-4">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
            <span className="font-semibold text-[#DDE3F4] inline-flex items-center gap-2">
              <Paintbrush
                className="w-4 h-4 text-[#F5C400] shrink-0"
                aria-hidden="true"
              />
              <span>Selected Color:</span>
              <span
                className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#151C4D] border border-[#F5C400]/50 text-[#F5F6FA] font-semibold"
                aria-live="polite"
              >
                <span
                  className="w-3.5 h-3.5 rounded-full border border-white/80 shrink-0"
                  style={{ backgroundColor: selectedSwatch.hex }}
                  aria-hidden="true"
                />
                <span>{selectedSwatch.name}</span>
              </span>
            </span>
          </div>

          <div
            role="radiogroup"
            aria-label="Malaysian canting paint palette"
            className="grid grid-cols-4 sm:grid-cols-7 gap-2"
          >
            {MALAYSIAN_PALETTE.map((swatch) => {
              const isSelected = selectedColor === swatch.hex;
              return (
                <button
                  key={swatch.hex}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  aria-label={`${swatch.name} (${swatch.hex})`}
                  onClick={() => setSelectedColor(swatch.hex)}
                  className={`relative flex flex-col items-center justify-center gap-1.5 p-2 rounded-xl border transition-all duration-150 cursor-pointer min-h-[64px] ${
                    isSelected
                      ? "bg-[#1C2566] border-[#F5C400] ring-2 ring-[#F5C400]/45 scale-[1.04]"
                      : "bg-[#0B1033] border-white/12 hover:border-[#F5C400]/50"
                  }`}
                >
                  {isSelected && (
                    <span
                      aria-hidden="true"
                      className="absolute -top-2 -right-1.5 w-5 h-5 rounded-full bg-[#F5C400] text-[#0B1033] flex items-center justify-center shadow"
                    >
                      <Paintbrush className="w-3 h-3" />
                    </span>
                  )}
                  <span
                    className={`w-7 h-7 rounded-full border-2 shrink-0 shadow-inner ${
                      isSelected ? "border-[#F5C400]" : "border-white/75"
                    }`}
                    style={{ backgroundColor: swatch.hex }}
                  />
                  <span className="text-[10px] font-medium text-[#DDE3F4] leading-tight text-center">
                    {swatch.name.split(" ")[0]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Studio Utility & Fly Over Riverside Fields CTAs */}
        <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-2.5 pt-1">
          <button
            type="button"
            onClick={handleFly}
            aria-label="Launch your custom-painted design to fly over Riverside Fields"
            className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-2.5 rounded-lg bg-[#F5C400] text-[#0B1033] text-sm font-semibold hover:bg-[#ffd226] active:scale-[0.98] transition-all cursor-pointer"
          >
            <Wind className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Fly Over Riverside Fields</span>
          </button>

          <button
            type="button"
            onClick={handleAutoColor}
            aria-label="Auto-color the canvas with random Malaysian canting colours"
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-lg bg-[#0B1033] text-[#F5F6FA] border border-white/20 hover:border-[#F5C400]/60 hover:text-[#F5C400] text-sm font-semibold transition-colors cursor-pointer"
          >
            <Shuffle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Auto-Color (Random)</span>
          </button>

          <button
            type="button"
            onClick={handleClear}
            aria-label="Clear and reset the painting canvas to blank outlines"
            className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2.5 rounded-lg bg-white/8 text-[#DDE3F4] border border-white/15 hover:bg-white/15 text-sm font-semibold transition-colors cursor-pointer"
          >
            <Eraser className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Clear / Reset Canvas</span>
          </button>
        </div>

        {flyingKite && (
          <div
            role="status"
            className="rounded-xl bg-[#0B1033] border border-[#F5C400]/50 px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm"
          >
            <span className="text-[#F5C400] font-medium">
              Your custom{" "}
              {flyingKite.motif === "wau" ? "Wau Bulan" : "Bunga Raya Batik"}{" "}
              is gliding across the sky above!
            </span>
            <button
              type="button"
              onClick={onLandKite}
              aria-label="Bring flying kite back to the studio"
              className="text-xs font-semibold text-[#F5F6FA] underline underline-offset-4 hover:text-[#F5C400] cursor-pointer"
            >
              Bring it back
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

interface FlyingKiteOverlayProps {
  flyingKite: FlyingKiteConfig | null;
  onLandKite: () => void;
}

/**
 * Lightweight fixed sky flight overlay displaying a miniature version of the user's
 * custom-painted kite soaring smoothly across the top of the Hero/Festival sky.
 */
export const FlyingKiteOverlay: React.FC<FlyingKiteOverlayProps> = ({
  flyingKite,
  onLandKite,
}) => {
  if (!flyingKite) return null;

  return (
    <div
      aria-live="polite"
      className="fixed inset-x-0 top-[92px] sm:top-[100px] z-30 pointer-events-none overflow-hidden h-36"
    >
      {/* Soaring miniature custom-colored kite */}
      <div className="kite-soar-flight inline-flex items-center gap-1">
        {/* Fluttering ribbon string trailing behind */}
        <svg
          viewBox="0 0 70 28"
          className="w-14 h-6 -mr-3 opacity-80"
          aria-hidden="true"
        >
          <path
            d="M0 18Q18 4 36 16T70 14"
            stroke="#F5C400"
            strokeWidth="2"
            strokeDasharray="4 3"
            fill="none"
          />
        </svg>
        <div className="w-24 sm:w-28 drop-shadow-[0_8px_16px_rgba(11,16,51,0.55)]">
          <PaintedMotifSvg
            motif={flyingKite.motif}
            colors={flyingKite.colors}
            inFlight
            className="w-full h-auto"
          />
        </div>
      </div>

      {/* Compact interactive control pill to bring kite back or customize again */}
      <div className="pointer-events-auto fixed right-4 bottom-4 sm:bottom-6 z-40">
        <div className="flex items-center gap-2 rounded-full bg-[#0B1033]/95 text-[#F5F6FA] border border-[#F5C400]/65 px-3.5 py-2 shadow-xl backdrop-blur-md">
          <Wind
            className="w-4 h-4 text-[#F5C400] shrink-0"
            aria-hidden="true"
          />
          <a
            href="#kampung-corner"
            className="text-xs font-semibold text-[#F5C400] hover:underline whitespace-nowrap"
          >
            Customize again
          </a>
          <span className="text-white/25" aria-hidden="true">
            |
          </span>
          <button
            type="button"
            onClick={onLandKite}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#F5F6FA] hover:text-[#F5C400] cursor-pointer whitespace-nowrap"
            aria-label="Bring flying kite back down"
          >
            <span>Land kite</span>
            <X className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
};
