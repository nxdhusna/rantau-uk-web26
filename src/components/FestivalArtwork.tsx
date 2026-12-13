import React from "react";

export interface FestivalMapZone {
  id: string;
  label: string;
  shortLabel: string;
  x: number;
  y: number;
}

export const FESTIVAL_MAP_ZONES: FestivalMapZone[] = [
  {
    id: "Pentas Utama — Main Stage",
    label: "Pentas Utama — Main Stage",
    shortLabel: "1 · Pentas Utama",
    x: 108,
    y: 160,
  },
  {
    id: "Jalan Makan",
    label: "Jalan Makan",
    shortLabel: "2 · Jalan Makan",
    x: 248,
    y: 178,
  },
  {
    id: "Pasar Malam",
    label: "Pasar Malam",
    shortLabel: "3 · Pasar Malam",
    x: 326,
    y: 112,
  },
  {
    id: "Rantau Talks",
    label: "Rantau Talks",
    shortLabel: "4 · Rantau Talks",
    x: 396,
    y: 186,
  },
  {
    id: "Kampung Kids",
    label: "Kampung Kids",
    shortLabel: "5 · Kampung Kids",
    x: 492,
    y: 136,
  },
];

interface VenueMapProps {
  activeZone: string;
  onSelectZone: (zoneTitle: string) => void;
}

/**
 * Custom interactive SVG illustrated map of "Riverside Fields (Fictional Venue)"
 * with 5 clickable, keyboard-accessible zone markers corresponding to all 5 highlights.
 * Zero real maps or Google Maps embeds.
 */
export const RiversideFieldsVenueIllustration: React.FC<VenueMapProps> = ({
  activeZone,
  onSelectZone,
}) => (
  <svg
    viewBox="0 0 560 330"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-full h-auto block select-none"
    role="img"
    aria-label="Interactive stylised festival map of Riverside Fields, London (fictional venue) with 5 clickable zones: Pentas Utama, Jalan Makan, Pasar Malam, Rantau Talks, and Kampung Kids"
  >
    {/* Evening twilight sky backdrop */}
    <rect width="560" height="330" fill="#101744" />
    {/* Warm summer sunset / lantern halo */}
    <ellipse cx="445" cy="72" rx="115" ry="52" fill="#F5C400" fillOpacity="0.16" />
    <circle cx="468" cy="58" r="20" fill="#F5C400" fillOpacity="0.88" />

    {/* Distant London skyline silhouette */}
    <path
      d="M0 124H56V102H74V124H126V92H142V124H198V108H218V124H310V96H332V124H390V104H410V124H560V148H0V124Z"
      fill="#0B1033"
      fillOpacity="0.72"
    />

    {/* Open green London riverside meadow */}
    <path d="M0 142Q280 118 560 144V330H0V142Z" fill="#1B3C3A" />
    <path d="M0 184Q240 162 560 190V330H0V184Z" fill="#163232" />

    {/* Connecting festival footpaths */}
    <path
      d="M108 214Q210 236 270 218T410 226T494 210"
      stroke="#F5C400"
      strokeOpacity="0.32"
      strokeWidth="3"
      strokeDasharray="6 5"
      fill="none"
    />

    {/* Winding fictional riverside water */}
    <path
      d="M0 272C120 250 220 304 360 282C440 270 505 256 560 266V330H0V272Z"
      fill="#0E1D4B"
    />
    <path
      d="M28 294C110 282 176 306 260 298M348 292C420 282 480 276 532 284"
      stroke="#F5C400"
      strokeOpacity="0.38"
      strokeWidth="2"
      strokeLinecap="round"
    />

    {/* Zone 3 Visual: Pasar Malam glowing string-light avenue */}
    <g opacity={activeZone === "Pasar Malam" ? 1 : 0.85}>
      <path
        d="M175 112Q255 142 335 112Q405 138 470 110"
        stroke="#F5F6FA"
        strokeOpacity="0.55"
        strokeWidth="1.4"
      />
      {[200, 232, 266, 300, 334, 368, 402, 436].map((x, idx) => (
        <g key={idx}>
          <circle
            cx={x}
            cy={124 + (idx % 2) * 4}
            r={activeZone === "Pasar Malam" ? "8" : "5"}
            fill="#F5C400"
            fillOpacity={activeZone === "Pasar Malam" ? "0.35" : "0.18"}
          />
          <circle cx={x} cy={124 + (idx % 2) * 4} r="3.4" fill="#F5C400" />
        </g>
      ))}
    </g>

    {/* Zone 1 Visual: Pentas Utama — Main Stage (kampung-pitched pavilion) */}
    <g
      transform="translate(48 152)"
      opacity={activeZone === "Pentas Utama — Main Stage" ? 1 : 0.82}
    >
      <polygon
        points="0,30 56,0 112,30"
        fill="#B4182D"
        stroke="#F5C400"
        strokeWidth={activeZone === "Pentas Utama — Main Stage" ? "2.8" : "1.6"}
      />
      <rect
        x="10"
        y="30"
        width="92"
        height="44"
        fill="#0B1033"
        stroke="#F5C400"
        strokeOpacity="0.65"
        strokeWidth="1.5"
      />
      <rect x="22" y="38" width="68" height="26" fill="#1A245C" />
      <circle cx="56" cy="51" r="8" fill="#F5C400" fillOpacity="0.9" />
      <rect x="6" y="74" width="100" height="7" rx="2" fill="#F5C400" />
    </g>

    {/* Zone 2 Visual: Jalan Makan — Row of Malaysian food canopies */}
    <g
      transform="translate(186 176)"
      opacity={activeZone === "Jalan Makan" ? 1 : 0.84}
    >
      {[0, 42, 84].map((dx, i) => (
        <g key={i} transform={`translate(${dx} 0)`}>
          <polygon
            points="0,18 20,0 40,18"
            fill={i % 2 === 0 ? "#F5C400" : "#B4182D"}
          />
          <rect x="3" y="18" width="34" height="24" fill="#F5F6FA" />
          <rect x="9" y="25" width="22" height="9" fill="#0B1033" fillOpacity="0.2" />
        </g>
      ))}
    </g>

    {/* Zone 4 Visual: Rantau Talks Tent */}
    <g
      transform="translate(360 182)"
      opacity={activeZone === "Rantau Talks" ? 1 : 0.84}
    >
      <path
        d="M0 24Q36 -6 72 24Z"
        fill="#F5F6FA"
        stroke={activeZone === "Rantau Talks" ? "#F5C400" : "#0B1033"}
        strokeWidth="2"
      />
      <rect x="6" y="24" width="60" height="22" fill="#E6E9F2" />
      <path d="M26 46V31H46V46" fill="#0B1033" />
    </g>

    {/* Zone 5 Visual: Kampung Kids & soaring wau kites */}
    <g
      transform="translate(464 134)"
      opacity={activeZone === "Kampung Kids" ? 1 : 0.86}
    >
      <path
        d="M28 0C22 10 10 12 2 18C6 28 16 32 28 28C40 32 50 28 54 18C46 12 34 10 28 0Z"
        fill="#F5C400"
      />
      <circle cx="28" cy="18" r="5" fill="#B4182D" />
      <path
        d="M28 30C24 54 18 72 12 90"
        stroke="#F5F6FA"
        strokeOpacity="0.65"
        strokeWidth="1.3"
        strokeDasharray="3 3"
      />
    </g>

    {/* Site title stamp */}
    <g transform="translate(18 18)">
      <rect
        width="258"
        height="30"
        rx="6"
        fill="#0B1033"
        fillOpacity="0.86"
        stroke="#F5C400"
        strokeOpacity="0.45"
      />
      <text
        x="12"
        y="19"
        fill="#F5C400"
        fontSize="11"
        fontWeight="600"
        fontFamily="sans-serif"
      >
        Riverside Fields · Click any of the 5 zones
      </text>
    </g>

    {/* 5 Clickable, Keyboard-Accessible Interactive Zone Markers */}
    {FESTIVAL_MAP_ZONES.map((zone, idx) => {
      const isSelected = activeZone === zone.id;
      const labelWidth = zone.shortLabel.length * 6.5 + 16;
      const labelX = Math.max(
        10,
        Math.min(550 - labelWidth, zone.x - labelWidth / 2)
      );
      const labelY = zone.y > 165 ? zone.y + 44 : zone.y - 34;

      return (
        <g
          key={zone.id}
          onClick={() => onSelectZone(zone.id)}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              onSelectZone(zone.id);
            }
          }}
          role="button"
          tabIndex={0}
          aria-pressed={isSelected}
          aria-label={`Inspect ${zone.label} zone on Riverside Fields map`}
          className="cursor-pointer focus:outline-none"
        >
          {/* Glow ring for active marker */}
          {isSelected && (
            <circle
              cx={zone.x}
              cy={zone.y}
              r="20"
              fill="#F5C400"
              fillOpacity="0.28"
            />
          )}
          {/* Pin circle */}
          <circle
            cx={zone.x}
            cy={zone.y}
            r={isSelected ? "13" : "11"}
            fill={isSelected ? "#F5C400" : "#B4182D"}
            stroke={isSelected ? "#0B1033" : "#F5C400"}
            strokeWidth="2.2"
          />
          <text
            x={zone.x}
            y={zone.y + 4}
            textAnchor="middle"
            fill={isSelected ? "#0B1033" : "#FFFFFF"}
            fontSize="11"
            fontWeight="700"
            fontFamily="sans-serif"
          >
            {idx + 1}
          </text>

          {/* Compact zone label tag */}
          <rect
            x={labelX}
            y={labelY}
            width={labelWidth}
            height="22"
            rx="5"
            fill={isSelected ? "#F5C400" : "#0B1033"}
            fillOpacity={isSelected ? "0.98" : "0.88"}
            stroke="#F5C400"
            strokeOpacity={isSelected ? "1" : "0.45"}
            strokeWidth="1"
          />
          <text
            x={labelX + labelWidth / 2}
            y={labelY + 14.5}
            textAnchor="middle"
            fill={isSelected ? "#0B1033" : "#F5F6FA"}
            fontSize="10"
            fontWeight="600"
            fontFamily="sans-serif"
          >
            {zone.shortLabel}
          </text>
        </g>
      );
    })}
  </svg>
);

interface FestivalSceneProps {
  index: number;
  caption: string;
}

/**
 * Four bespoke cohesive editorial SVG scenes matching the 4 image_prompts
 * in flagship_event.image_prompts.
 */
export const FestivalSceneIllustration: React.FC<FestivalSceneProps> = ({
  index,
  caption,
}) => {
  switch (index) {
    case 0:
      return (
        <svg viewBox="0 0 360 220" fill="none" className="w-full h-full block" role="img" aria-label={caption}>
          <rect width="360" height="220" fill="#172459" />
          <circle cx="290" cy="48" r="24" fill="#F5C400" fillOpacity="0.88" />
          <circle cx="42" cy="116" r="26" fill="#1F4D47" />
          <circle cx="72" cy="124" r="20" fill="#183F3B" />
          <circle cx="318" cy="118" r="28" fill="#1F4D47" />
          <rect y="138" width="360" height="82" fill="#183A37" />
          <g transform="translate(36 96)">
            <polygon points="0,28 42,0 84,28" fill="#B4182D" />
            <rect x="6" y="28" width="72" height="36" fill="#F5F6FA" />
            <rect x="20" y="38" width="44" height="14" fill="#F5C400" />
          </g>
          <g transform="translate(136 86)">
            <polygon points="0,32 48,0 96,32" fill="#F5C400" />
            <rect x="8" y="32" width="80" height="42" fill="#F5F6FA" />
            <rect x="24" y="42" width="48" height="16" fill="#B4182D" />
          </g>
          <g transform="translate(248 98)">
            <polygon points="0,26 38,0 76,26" fill="#B4182D" />
            <rect x="6" y="26" width="64" height="34" fill="#F5F6FA" />
          </g>
          {[76, 114, 152, 184, 214, 248, 282].map((cx, i) => (
            <g key={i}>
              <circle cx={cx} cy={172 + (i % 2) * 4} r="6" fill={i % 2 === 0 ? "#F5C400" : "#F5F6FA"} />
              <path d={`M${cx - 9} 198C${cx - 9} 182 ${cx + 9} 182 ${cx + 9} 198Z`} fill={i % 3 === 0 ? "#B4182D" : "#0B1033"} />
            </g>
          ))}
        </svg>
      );

    case 1:
      return (
        <svg viewBox="0 0 360 220" fill="none" className="w-full h-full block" role="img" aria-label={caption}>
          <rect width="360" height="220" fill="#1C1226" />
          <ellipse cx="180" cy="182" rx="145" ry="38" fill="#B4182D" fillOpacity="0.65" />
          <ellipse cx="180" cy="186" rx="108" ry="22" fill="#F5C400" fillOpacity="0.45" />
          <rect x="28" y="150" width="304" height="34" rx="4" fill="#0B1033" stroke="#F5C400" strokeOpacity="0.4" />
          <path d="M96 116C84 94 114 78 102 48" stroke="#F5F6FA" strokeOpacity="0.32" strokeWidth="5" strokeLinecap="round" />
          <path d="M178 112C162 84 202 68 184 34" stroke="#F5C400" strokeOpacity="0.32" strokeWidth="6" strokeLinecap="round" />
          <path d="M254 118C242 94 270 76 258 46" stroke="#F5F6FA" strokeOpacity="0.28" strokeWidth="5" strokeLinecap="round" />
          {[74, 116, 158, 200, 242, 284].map((x, idx) => (
            <g key={idx} transform={`translate(${x} 110) rotate(-14)`}>
              <line x1="0" y1="62" x2="0" y2="-16" stroke="#F5E1B8" strokeWidth="2.8" strokeLinecap="round" />
              <rect x="-8" y="4" width="16" height="12" rx="5" fill="#B95D22" stroke="#F5C400" strokeOpacity="0.5" />
              <rect x="-8" y="18" width="16" height="12" rx="5" fill="#9E421B" stroke="#F5C400" strokeOpacity="0.4" />
              <rect x="-8" y="32" width="16" height="12" rx="5" fill="#B95D22" stroke="#F5C400" strokeOpacity="0.5" />
            </g>
          ))}
        </svg>
      );

    case 2:
      return (
        <svg viewBox="0 0 360 220" fill="none" className="w-full h-full block" role="img" aria-label={caption}>
          <rect width="360" height="220" fill="#132257" />
          <ellipse cx="82" cy="52" rx="34" ry="12" fill="#F5F6FA" fillOpacity="0.12" />
          <ellipse cx="272" cy="40" rx="40" ry="13" fill="#F5F6FA" fillOpacity="0.12" />
          <path d="M0 166Q120 144 240 164T360 156V220H0V166Z" fill="#1C4642" />
          <g transform="translate(120 62) rotate(-12) scale(0.75)">
            <path d="M0 -34C-16 -18 -40 -14 -54 -2C-46 14 -24 22 0 14C24 22 46 14 54 -2C40 -14 16 -18 0 -34Z" fill="#F5C400" />
            <path d="M-34 22C-22 38 -10 44 0 44C10 44 22 38 34 22C22 30 12 32 0 32C-12 32 -22 30 -34 22Z" fill="#B4182D" />
            <circle cx="0" cy="-2" r="7" fill="#B4182D" />
          </g>
          <g transform="translate(248 52) rotate(14) scale(0.58)">
            <path d="M0 -34C-16 -18 -40 -14 -54 -2C-46 14 -24 22 0 14C24 22 46 14 54 -2C40 -14 16 -18 0 -34Z" fill="#B4182D" stroke="#F5C400" strokeWidth="2.5" />
            <path d="M-34 22C-22 38 -10 44 0 44C10 44 22 38 34 22C22 30 12 32 0 32C-12 32 -22 30 -34 22Z" fill="#F5C400" />
          </g>
          <path d="M122 96C116 128 102 152 94 172" stroke="#F5F6FA" strokeOpacity="0.65" strokeWidth="1.4" />
          <path d="M244 80C234 118 220 150 212 174" stroke="#F5F6FA" strokeOpacity="0.65" strokeWidth="1.4" />
          <circle cx="92" cy="170" r="8" fill="#F5C400" />
          <path d="M80 206C80 184 104 184 104 206Z" fill="#B4182D" />
          <circle cx="212" cy="172" r="8" fill="#F5F6FA" />
          <path d="M200 208C200 186 224 186 224 208Z" fill="#F5C400" />
        </svg>
      );

    case 3:
    default:
      return (
        <svg viewBox="0 0 360 220" fill="none" className="w-full h-full block" role="img" aria-label={caption}>
          <rect width="360" height="220" fill="#0B1033" />
          <path d="M306 28C296 32 292 44 298 54C304 62 316 64 324 58C314 60 306 54 305 44C304 37 306 32 306 28Z" fill="#F5C400" />
          <path d="M0 44Q90 82 180 50Q270 82 360 44" stroke="#F5F6FA" strokeOpacity="0.45" strokeWidth="1.5" />
          {[36, 78, 122, 180, 238, 282, 324].map((x, idx) => (
            <g key={idx}>
              <circle cx={x} cy={idx % 2 === 0 ? 58 : 66} r="10" fill="#F5C400" fillOpacity="0.2" />
              <circle cx={x} cy={idx % 2 === 0 ? 58 : 66} r="4.5" fill="#F5C400" />
            </g>
          ))}
          <g transform="translate(24 106)">
            <rect width="144" height="84" rx="4" fill="#151C4D" stroke="#F5C400" strokeOpacity="0.5" />
            <rect x="0" y="0" width="144" height="22" fill="#B4182D" />
            <rect x="16" y="34" width="112" height="32" rx="2" fill="#F5C400" fillOpacity="0.2" />
            <rect x="26" y="54" width="92" height="10" fill="#F5F6FA" fillOpacity="0.85" />
          </g>
          <g transform="translate(192 106)">
            <rect width="144" height="84" rx="4" fill="#151C4D" stroke="#F5C400" strokeOpacity="0.5" />
            <rect x="0" y="0" width="144" height="22" fill="#F5C400" />
            <rect x="16" y="34" width="112" height="32" rx="2" fill="#B4182D" fillOpacity="0.25" />
            <rect x="26" y="54" width="92" height="10" fill="#F5F6FA" fillOpacity="0.85" />
          </g>
        </svg>
      );
  }
};

interface ChapterMapProps {
  chapters: readonly string[];
  activeChapter: string;
  onSelectChapter: (chapter: string) => void;
  isPasarMalam?: boolean;
}

const CHAPTER_COORDS: Record<
  string,
  { x: number; y: number; hub: string; labelDx: number; labelDy: number; anchor: "start" | "end" }
> = {
  Scotland: { x: 152, y: 66, hub: "Glasgow & Aberdeen", labelDx: 16, labelDy: 4, anchor: "start" },
  "Yorkshire & North East": { x: 192, y: 142, hub: "Leeds & North East", labelDx: 14, labelDy: 4, anchor: "start" },
  "North West": { x: 146, y: 158, hub: "Manchester & North West", labelDx: -14, labelDy: 4, anchor: "end" },
  Midlands: { x: 170, y: 202, hub: "Birmingham & Midlands", labelDx: 16, labelDy: 4, anchor: "start" },
  Wales: { x: 118, y: 224, hub: "Cardiff & Wales", labelDx: -14, labelDy: 4, anchor: "end" },
  "London & South East": { x: 212, y: 250, hub: "London & South East", labelDx: 14, labelDy: 4, anchor: "start" },
  "South West": { x: 118, y: 270, hub: "Bristol & Plymouth", labelDx: -14, labelDy: 4, anchor: "end" },
};

/**
 * Stylised geometric regional UK diagram highlighting all 7 Rantau UK chapters
 * with clickable city/region nodes and Daylight / Pasar Malam theme support.
 */
export const UKChaptersVisual: React.FC<ChapterMapProps> = ({
  chapters,
  activeChapter,
  onSelectChapter,
  isPasarMalam = false,
}) => {
  const landFill = isPasarMalam ? "#1B2563" : "#0B1033";
  const landFillOpacity = isPasarMalam ? "0.7" : "0.06";
  const landStroke = isPasarMalam ? "#F5C400" : "#0B1033";
  const landStrokeOpacity = isPasarMalam ? "0.35" : "0.22";
  const lineBase = isPasarMalam ? "#F5C400" : "#0B1033";
  const textBase = isPasarMalam ? "#DDE3F4" : "#2C3553";
  const textActive = isPasarMalam ? "#F5C400" : "#B4182D";

  return (
    <svg
      viewBox="0 0 340 330"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-auto max-w-[330px] mx-auto select-none"
      role="img"
      aria-label="Interactive stylised map of the 7 regional chapters of Rantau UK across Great Britain"
    >
      {/* Subtle compass rings */}
      <circle
        cx="166"
        cy="172"
        r="138"
        stroke={landStroke}
        strokeOpacity={isPasarMalam ? "0.14" : "0.08"}
        strokeDasharray="4 4"
      />
      {/* Geometric Great Britain silhouette */}
      <path
        d="M146 20L178 30L194 62L180 94L210 134L224 182L242 230L238 264L174 282L110 294L90 278L118 254L100 228L126 200L120 162L136 120L124 78L134 44Z"
        fill={landFill}
        fillOpacity={landFillOpacity}
        stroke={landStroke}
        strokeOpacity={landStrokeOpacity}
        strokeWidth="1.6"
      />

      {/* Network lines connecting London to the other 6 chapters */}
      {chapters.map((ch) => {
        const pt = CHAPTER_COORDS[ch];
        const london = CHAPTER_COORDS["London & South East"];
        if (!pt || ch === "London & South East") return null;
        const isSelected = activeChapter === ch;
        return (
          <line
            key={ch}
            x1={london.x}
            y1={london.y}
            x2={pt.x}
            y2={pt.y}
            stroke={isSelected ? (isPasarMalam ? "#F5C400" : "#B4182D") : lineBase}
            strokeOpacity={isSelected ? "0.9" : isPasarMalam ? "0.28" : "0.2"}
            strokeWidth={isSelected ? "2.4" : "1.2"}
            strokeDasharray={isSelected ? undefined : "3 3"}
          />
        );
      })}

      {/* Interactive chapter nodes */}
      {chapters.map((ch) => {
        const pt = CHAPTER_COORDS[ch];
        if (!pt) return null;
        const isSelected = activeChapter === ch;
        const shortName =
          ch === "Yorkshire & North East"
            ? "Yorkshire"
            : ch === "London & South East"
            ? "London & SE"
            : ch;

        return (
          <g
            key={ch}
            onClick={() => onSelectChapter(ch)}
            className="cursor-pointer focus:outline-none"
            role="button"
            tabIndex={0}
            aria-pressed={isSelected}
            aria-label={`Select ${ch} chapter`}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onSelectChapter(ch);
              }
            }}
          >
            {isSelected && (
              <circle
                cx={pt.x}
                cy={pt.y}
                r="16"
                fill="#F5C400"
                fillOpacity={isPasarMalam ? "0.35" : "0.4"}
              />
            )}
            <circle
              cx={pt.x}
              cy={pt.y}
              r={isSelected ? "8.5" : "6.2"}
              fill={
                isSelected
                  ? isPasarMalam
                    ? "#F5C400"
                    : "#B4182D"
                  : isPasarMalam
                  ? "#151C4D"
                  : "#0B1033"
              }
              stroke={isSelected && isPasarMalam ? "#0B1033" : "#F5C400"}
              strokeWidth={isSelected ? "2.4" : "1.6"}
            />
            <text
              x={pt.x + pt.labelDx}
              y={pt.y + pt.labelDy}
              textAnchor={pt.anchor}
              fill={isSelected ? textActive : textBase}
              fontSize={isSelected ? "11" : "10"}
              fontWeight={isSelected ? "700" : "500"}
              fontFamily="sans-serif"
            >
              {shortName}
            </text>
          </g>
        );
      })}
    </svg>
  );
};

export const CHAPTER_HUB_INFO = CHAPTER_COORDS;
