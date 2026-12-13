import React from "react";

interface LogoProps {
  className?: string;
  variant?: "dark" | "light";
}

/**
 * Original geometric Rantau UK emblem combining a stylized wau bulan
 * (Malaysian moon kite) with a 5-petal bunga raya (hibiscus) blossom.
 */
export const RantauLogo: React.FC<LogoProps> = ({
  className = "w-9 h-9",
  variant = "light",
}) => {
  const frameStroke = variant === "dark" ? "#F5C400" : "#0B1033";
  const kiteFill = variant === "dark" ? "#151C4D" : "#0B1033";

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Songket diamond frame */}
      <rect
        x="4"
        y="4"
        width="56"
        height="56"
        rx="12"
        fill={kiteFill}
        stroke={frameStroke}
        strokeOpacity={variant === "dark" ? "0.35" : "0.18"}
        strokeWidth="1.5"
      />
      {/* Stylized Wau Bulan upper sweeping wings */}
      <path
        d="M32 10C26.5 16.5 18 18 12 22.5C14.5 29.5 22 33 32 31C42 33 49.5 29.5 52 22.5C46 18 37.5 16.5 32 10Z"
        fill="#F5C400"
      />
      {/* Wau crescent lower tail */}
      <path
        d="M17 41.5C21.5 47.5 26.5 51 32 51C37.5 51 42.5 47.5 47 41.5C42 44.5 37.5 45.5 32 45.5C26.5 45.5 22 44.5 17 41.5Z"
        fill="#F5C400"
      />
      {/* Spine connector */}
      <path
        d="M32 12V48"
        stroke="#0B1033"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeOpacity="0.45"
      />
      {/* 5-petal Bunga Raya (Hibiscus) geometric center */}
      <g transform="translate(32 30.5)">
        <circle cx="0" cy="-5.2" r="4.1" fill="#B4182D" />
        <circle cx="4.95" cy="-1.6" r="4.1" fill="#B4182D" />
        <circle cx="3.05" cy="4.2" r="4.1" fill="#B4182D" />
        <circle cx="-3.05" cy="4.2" r="4.1" fill="#B4182D" />
        <circle cx="-4.95" cy="-1.6" r="4.1" fill="#B4182D" />
        <circle cx="0" cy="0" r="2.6" fill="#F5F6FA" />
        <circle cx="0" cy="0" r="1.2" fill="#F5C400" />
      </g>
    </svg>
  );
};

export const WauKiteIcon: React.FC<{ className?: string }> = ({
  className = "w-6 h-6",
}) => (
  <svg
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M16 3C13 7 8 8 4.5 11C6 15.5 10.5 17.5 16 16C21.5 17.5 26 15.5 27.5 11C24 8 19 7 16 3Z"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
    <path
      d="M8.5 22.5C11 26 13.5 27.5 16 27.5C18.5 27.5 21 26 23.5 22.5C21 24 18.5 24.5 16 24.5C13.5 24.5 11 24 8.5 22.5Z"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
    <path d="M16 3.5V27" stroke="currentColor" strokeWidth="1.5" />
    <circle cx="16" cy="14" r="2" fill="currentColor" />
  </svg>
);

export const KampungRoofDivider: React.FC<{
  flip?: boolean;
  topColor?: string;
  bottomColor?: string;
}> = ({ flip = false, topColor = "#0B1033", bottomColor = "#F5F6FA" }) => (
  <div
    className="w-full overflow-hidden leading-none select-none"
    style={{ backgroundColor: topColor }}
    aria-hidden="true"
  >
    <svg
      viewBox="0 0 1440 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`w-full h-7 sm:h-10 block ${flip ? "scale-y-[-1]" : ""}`}
      preserveAspectRatio="none"
    >
      {/* Subtle kampung pitched gable silhouette */}
      <path
        d="M0 44V34L120 22L240 34H360L480 18L600 34H720L840 16L960 34H1080L1200 22L1320 34H1440V44H0Z"
        fill={bottomColor}
      />
      <path
        d="M0 34L120 22L240 34H360L480 18L600 34H720L840 16L960 34H1080L1200 22L1320 34H1440"
        stroke="#F5C400"
        strokeOpacity="0.45"
        strokeWidth="1.5"
      />
    </svg>
  </div>
);

/**
 * Editorial geometric hero illustration blending a soaring Wau Bulan with lively
 * automated golden glow pulse, interactive hover/click sunburst rays & spark
 * particles, kampung gable silhouette, and UK bridge skyline.
 */
export const HeroWauComposition: React.FC = () => {
  const [isHovered, setIsHovered] = React.useState(false);
  const [isBurstPinned, setIsBurstPinned] = React.useState(false);
  const [burstKey, setBurstKey] = React.useState(0);

  const isIlluminated = isHovered || isBurstPinned;

  const triggerBurst = () => {
    setBurstKey((prev) => prev + 1);
    setIsBurstPinned((prev) => !prev);
  };

  return (
    <div
      onMouseEnter={() => {
        setIsHovered(true);
        setBurstKey((prev) => prev + 1);
      }}
      onMouseLeave={() => setIsHovered(false)}
      onClick={triggerBurst}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          triggerBurst();
        }
      }}
      role="button"
      tabIndex={0}
      aria-pressed={isBurstPinned}
      aria-label="Interactive glowing Malaysian wau kite artwork. Hover or click to trigger golden sunburst illumination."
      className="cursor-pointer select-none focus-visible:rounded-2xl"
    >
      <svg
        viewBox="0 0 540 500"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto max-w-[520px] mx-auto overflow-visible"
        role="img"
        aria-label="Stylised geometric artwork showing a glowing Malaysian wau kite and bunga raya flower flying above a bridge uniting kampung roofs and UK city silhouettes"
      >
        {/* Subtle concentric songket compass rings */}
        <circle
          cx="275"
          cy="205"
          r="192"
          stroke="#F5C400"
          strokeOpacity={isIlluminated ? "0.35" : "0.16"}
          strokeWidth="1.2"
          strokeDasharray="6 6"
        />
        <circle
          cx="275"
          cy="205"
          r="142"
          stroke="#F5F6FA"
          strokeOpacity={isIlluminated ? "0.24" : "0.1"}
          strokeWidth="1"
        />

        {/* Warm radial sun / moon halo */}
        <circle
          cx="275"
          cy="192"
          r={isIlluminated ? "118" : "92"}
          fill="#F5C400"
          fillOpacity={isIlluminated ? "0.18" : "0.09"}
        />

        {/* Vivid golden sunburst rays on hover or click */}
        {isIlluminated && (
          <g key={`rays-${burstKey}`} className="wau-ray-burst">
            {Array.from({ length: 12 }).map((_, i) => {
              const angle = i * 30;
              return (
                <line
                  key={i}
                  x1="275"
                  y1="192"
                  x2="275"
                  y2="34"
                  stroke="#F5C400"
                  strokeOpacity={i % 2 === 0 ? "0.7" : "0.38"}
                  strokeWidth={i % 2 === 0 ? "2.4" : "1.4"}
                  strokeLinecap="round"
                  strokeDasharray="16 14"
                  transform={`rotate(${angle} 275 192)`}
                />
              );
            })}
          </g>
        )}

        {/* Floating golden spark particles on hover or click */}
        {isIlluminated && (
          <g key={`sparks-${burstKey}`}>
            {[
              { x: 148, y: 126, r: 4, delay: "0ms" },
              { x: 404, y: 120, r: 4.5, delay: "120ms" },
              { x: 120, y: 214, r: 3.5, delay: "240ms" },
              { x: 432, y: 204, r: 4, delay: "180ms" },
              { x: 224, y: 74, r: 3.8, delay: "90ms" },
              { x: 332, y: 70, r: 4.2, delay: "210ms" },
              { x: 184, y: 280, r: 3.4, delay: "300ms" },
              { x: 374, y: 274, r: 3.6, delay: "150ms" },
            ].map((sp, i) => (
              <g
                key={i}
                className="wau-spark-particle"
                style={{ animationDelay: sp.delay }}
              >
                <path
                  d={`M${sp.x} ${sp.y - sp.r * 1.5}L${sp.x + sp.r} ${sp.y}L${sp.x} ${sp.y + sp.r * 1.5}L${sp.x - sp.r} ${sp.y}Z`}
                  fill="#F5C400"
                />
              </g>
            ))}
          </g>
        )}

        {/* Floating songket diamond stars */}
        <g fill="#F5C400" fillOpacity={isIlluminated ? "0.95" : "0.7"}>
          <path d="M92 98L98 106L92 114L86 106Z" />
          <path d="M452 116L459 125L452 134L445 125Z" />
          <path d="M430 286L435 292L430 298L425 292Z" />
          <path d="M108 274L113 280L108 286L103 280Z" />
        </g>

        {/* Gentle kite string leading toward the UK horizon */}
        <path
          d="M275 304C268 355 210 385 130 412"
          stroke="#F5C400"
          strokeOpacity={isIlluminated ? "0.85" : "0.55"}
          strokeWidth="1.6"
          strokeDasharray="4 4"
        />

        {/* Hero Wau Bulan Kite — automated 1s golden breathing glow + interactive scale 1.05 burst */}
        <g className="wau-float-motion">
          <g
            className={isIlluminated ? "wau-glow-active" : "wau-glow-auto"}
            style={{
              transformBox: "fill-box",
              transformOrigin: "center",
              transform: isIlluminated ? "scale(1.05)" : "scale(1)",
            }}
          >
            <g transform="translate(275 186) rotate(-7)">
              {/* Upper wing */}
              <path
                d="M0 -116C-26 -78 -86 -66 -134 -34C-118 14 -68 38 0 22C68 38 118 14 134 -34C86 -66 26 -78 0 -116Z"
                fill="#151C4D"
                stroke="#F5C400"
                strokeWidth={isIlluminated ? "4" : "3"}
              />
              {/* Inner wing filigree — breathing stroke & fill-opacity */}
              <path
                d="M0 -94C-20 -64 -68 -54 -106 -30C-93 4 -52 22 0 10C52 22 93 4 106 -30C68 -54 20 -64 0 -94Z"
                fill="#F5C400"
                stroke="#F5C400"
                className={isIlluminated ? "" : "wau-stroke-pulse"}
                fillOpacity={isIlluminated ? "0.34" : undefined}
                strokeWidth={isIlluminated ? "2.6" : undefined}
              />
              {/* Wing crimson songket inlays */}
              <path
                d="M-74 -26L-50 -40L-34 -18L-58 -6Z"
                fill="#B4182D"
                fillOpacity="0.92"
              />
              <path
                d="M74 -26L50 -40L34 -18L58 -6Z"
                fill="#B4182D"
                fillOpacity="0.92"
              />
              {/* Waist connector */}
              <path d="M-16 20L-24 62L0 52L24 62L16 20Z" fill="#F5C400" />
              {/* Crescent Moon Tail */}
              <path
                d="M-98 70C-70 112 -36 130 0 130C36 130 70 112 98 70C64 92 34 98 0 98C-34 98 -64 92 -98 70Z"
                fill="#151C4D"
                stroke="#F5C400"
                strokeWidth={isIlluminated ? "4" : "3"}
              />
              <path
                d="M-72 84C-48 108 -24 118 0 118C24 118 48 108 72 84"
                stroke="#B4182D"
                strokeWidth="4"
                strokeLinecap="round"
              />
              {/* Central Spine */}
              <line
                x1="0"
                y1="-116"
                x2="0"
                y2="130"
                stroke="#F5C400"
                strokeWidth="2.4"
              />
              {/* Bunga Raya 5-petal centerpiece */}
              <g transform="translate(0 -22)">
                <circle cx="0" cy="-21" r="16" fill="#B4182D" stroke="#F5F6FA" strokeWidth="1.5" />
                <circle cx="20" cy="-6.5" r="16" fill="#B4182D" stroke="#F5F6FA" strokeWidth="1.5" />
                <circle cx="12.3" cy="17" r="16" fill="#B4182D" stroke="#F5F6FA" strokeWidth="1.5" />
                <circle cx="-12.3" cy="17" r="16" fill="#B4182D" stroke="#F5F6FA" strokeWidth="1.5" />
                <circle cx="-20" cy="-6.5" r="16" fill="#B4182D" stroke="#F5F6FA" strokeWidth="1.5" />
                <circle cx="0" cy="0" r="11" fill="#F5C400" />
                <circle cx="0" cy="0" r="5" fill="#0B1033" />
              </g>
            </g>
          </g>
        </g>

        {/* Horizon Base Card: Kampung Roofs meeting London / UK Skyline */}
        <g transform="translate(30 370)">
          <line x1="0" y1="76" x2="480" y2="76" stroke="#F5C400" strokeOpacity="0.45" strokeWidth="1.5" />
          {/* Left: Kampung house pitched roof */}
          <path
            d="M28 76V46H96V76"
            fill="#151C4D"
            stroke="#F5F6FA"
            strokeOpacity="0.35"
            strokeWidth="1.4"
          />
          <path
            d="M16 48L62 18L108 48H16Z"
            fill="#B4182D"
            stroke="#F5C400"
            strokeWidth="1.5"
          />
          <rect x="44" y="54" width="12" height="14" rx="1" fill="#F5C400" fillOpacity="0.85" />
          <rect x="68" y="54" width="12" height="14" rx="1" fill="#F5C400" fillOpacity="0.85" />

          {/* Center: Graceful arch bridge uniting Malaysia & UK */}
          <path
            d="M114 76C165 36 295 36 346 76"
            stroke="#F5C400"
            strokeWidth="2.2"
            fill="none"
          />
          <path
            d="M150 76C190 50 270 50 310 76"
            stroke="#F5F6FA"
            strokeOpacity="0.3"
            strokeWidth="1.4"
            fill="none"
          />
          {/* Bridge glowing lantern dots */}
          <circle cx="176" cy="54" r="3" fill="#F5C400" />
          <circle cx="230" cy="46" r="3.5" fill="#F5C400" />
          <circle cx="284" cy="54" r="3" fill="#F5C400" />

          {/* Right: Stylised British townhouse & clocktower silhouette */}
          <rect x="358" y="32" width="38" height="44" fill="#151C4D" stroke="#F5F6FA" strokeOpacity="0.35" strokeWidth="1.4" />
          <path d="M354 32L377 14L400 32H354Z" fill="#151C4D" stroke="#F5C400" strokeWidth="1.4" />
          <rect x="404" y="20" width="26" height="56" fill="#151C4D" stroke="#F5F6FA" strokeOpacity="0.35" strokeWidth="1.4" />
          <path d="M404 20L417 2L430 20H404Z" fill="#F5C400" fillOpacity="0.85" />
          <circle cx="417" cy="34" r="5" fill="#F5F6FA" fillOpacity="0.9" />
          <rect x="436" y="42" width="28" height="34" fill="#151C4D" stroke="#F5F6FA" strokeOpacity="0.3" strokeWidth="1.4" />
        </g>
      </svg>
    </div>
  );
};
