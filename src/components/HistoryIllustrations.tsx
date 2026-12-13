import React from "react";

interface HistoryIllustrationProps {
  year: number;
  title: string;
}

/**
 * Eight bespoke, cohesive editorial SVG illustrations for Rantau UK's 1998–2026
 * history milestones using the brand palette (#0B1033, #F5C400, #B4182D, #F5F6FA).
 */
export const HistoryIllustration: React.FC<HistoryIllustrationProps> = ({
  year,
  title,
}) => {
  switch (year) {
    case 1998:
      return (
        <svg
          viewBox="0 0 320 190"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full object-cover"
          role="img"
          aria-label={`Illustration for 1998: ${title}`}
        >
          <rect width="320" height="190" fill="#0B1033" />
          {/* Warm kitchen window night sky */}
          <rect x="24" y="22" width="96" height="74" rx="4" fill="#151C4D" stroke="#F5C400" strokeOpacity="0.4" />
          <line x1="72" y1="22" x2="72" y2="96" stroke="#F5C400" strokeOpacity="0.25" />
          <line x1="24" y1="59" x2="120" y2="59" stroke="#F5C400" strokeOpacity="0.25" />
          <circle cx="96" cy="40" r="8" fill="#F5C400" fillOpacity="0.75" />
          {/* Wooden kitchen table */}
          <rect x="0" y="138" width="320" height="52" fill="#1E2761" />
          <line x1="0" y1="138" x2="320" y2="138" stroke="#F5C400" strokeOpacity="0.5" strokeWidth="2" />
          {/* Late-90s CRT desktop computer */}
          <rect x="136" y="42" width="96" height="72" rx="6" fill="#E6E9F2" stroke="#0B1033" strokeWidth="2" />
          <rect x="146" y="52" width="76" height="52" rx="3" fill="#0B1033" />
          <rect x="154" y="61" width="42" height="5" rx="2" fill="#F5C400" />
          <rect x="154" y="72" width="56" height="4" rx="2" fill="#F5F6FA" fillOpacity="0.6" />
          <rect x="154" y="81" width="48" height="4" rx="2" fill="#F5F6FA" fillOpacity="0.45" />
          <rect x="154" y="90" width="32" height="4" rx="2" fill="#B4182D" />
          {/* Monitor stand & keyboard */}
          <path d="M170 114H198L206 126H162L170 114Z" fill="#CDD3E4" />
          <rect x="132" y="128" width="104" height="10" rx="2" fill="#E6E9F2" />
          {/* Two steaming mugs of teh tarik */}
          <g transform="translate(56 106)">
            <rect x="0" y="8" width="24" height="24" rx="3" fill="#B4182D" />
            <path d="M24 13C30 13 30 25 24 25" stroke="#B4182D" strokeWidth="3" />
            <path d="M8 2C8 -4 14 -4 14 -9" stroke="#F5C400" strokeOpacity="0.7" strokeWidth="1.8" strokeLinecap="round" />
            <path d="M16 4C16 -2 21 -2 21 -7" stroke="#F5C400" strokeOpacity="0.5" strokeWidth="1.6" strokeLinecap="round" />
          </g>
          <g transform="translate(254 110)">
            <rect x="0" y="4" width="22" height="24" rx="3" fill="#F5C400" />
            <path d="M22 10C28 10 28 21 22 21" stroke="#F5C400" strokeWidth="3" />
            <path d="M9 -2C9 -7 14 -7 14 -12" stroke="#F5F6FA" strokeOpacity="0.6" strokeWidth="1.6" strokeLinecap="round" />
          </g>
        </svg>
      );

    case 2001:
      return (
        <svg
          viewBox="0 0 320 190"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full object-cover"
          role="img"
          aria-label={`Illustration for 2001: ${title}`}
        >
          <rect width="320" height="190" fill="#151C4D" />
          {/* Church hall timber roof beams */}
          <path d="M0 44L160 10L320 44" stroke="#F5C400" strokeOpacity="0.3" strokeWidth="3" />
          {/* Paper bunting string */}
          <path d="M0 34Q80 68 160 40Q240 68 320 34" stroke="#F5F6FA" strokeOpacity="0.55" strokeWidth="1.5" />
          <polygon points="36,45 48,48 40,60" fill="#F5C400" />
          <polygon points="74,52 86,52 80,66" fill="#B4182D" />
          <polygon points="116,48 128,45 124,60" fill="#F5F6FA" />
          <polygon points="196,46 208,49 200,61" fill="#F5C400" />
          <polygon points="236,52 248,52 242,66" fill="#B4182D" />
          <polygon points="276,47 288,44 284,59" fill="#F5F6FA" />
          {/* Homemade wau displayed on back wall */}
          <g transform="translate(160 88) scale(0.55)">
            <path d="M0 -42C-18 -24 -44 -20 -62 -6C-54 14 -28 24 0 16C28 24 54 14 62 -6C44 -20 18 -24 0 -42Z" fill="#F5C400" />
            <path d="M-42 28C-26 48 -12 56 0 56C12 56 26 48 42 28C26 38 14 40 0 40C-14 40 -26 38 -42 28Z" fill="#B4182D" />
            <circle cx="0" cy="-6" r="10" fill="#B4182D" />
          </g>
          {/* Banquet table with nasi lemak cones & karaoke mic */}
          <rect x="28" y="138" width="264" height="52" fill="#0B1033" />
          <rect x="24" y="132" width="272" height="10" rx="2" fill="#F5F6FA" />
          {/* Banana-leaf nasi lemak packets */}
          <polygon points="62,132 76,108 90,132" fill="#2E7D4F" stroke="#F5C400" strokeWidth="1.2" />
          <polygon points="94,132 108,110 122,132" fill="#2E7D4F" stroke="#F5C400" strokeWidth="1.2" />
          {/* Serving tray */}
          <ellipse cx="164" cy="126" rx="34" ry="8" fill="#F5C400" />
          <ellipse cx="164" cy="123" rx="24" ry="5" fill="#B4182D" />
          {/* Karaoke microphone on stand */}
          <line x1="252" y1="88" x2="252" y2="132" stroke="#F5F6FA" strokeWidth="2.5" />
          <circle cx="252" cy="83" r="8" fill="#F5C400" />
          <path d="M266 76C272 79 272 87 266 90" stroke="#F5C400" strokeOpacity="0.65" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );

    case 2006:
      return (
        <svg
          viewBox="0 0 320 190"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full object-cover"
          role="img"
          aria-label={`Illustration for 2006: ${title}`}
        >
          <rect width="320" height="190" fill="#0B1033" />
          {/* Subtle grid */}
          <path d="M0 48H320M0 96H320M0 144H320M80 0V190M160 0V190M240 0V190" stroke="#F5F6FA" strokeOpacity="0.06" />
          {/* Simplified geometric Great Britain silhouette */}
          <path
            d="M150 20L172 28L182 54L174 74L194 98L206 132L214 156L176 168L130 172L118 158L138 140L128 118L142 96L134 68L144 40Z"
            fill="#151C4D"
            stroke="#F5F6FA"
            strokeOpacity="0.35"
            strokeWidth="1.8"
          />
          {/* Network connections between London, Birmingham, Manchester, Glasgow */}
          <path
            d="M192 152L166 124L158 98L154 54"
            stroke="#F5C400"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path
            d="M192 152L158 98"
            stroke="#B4182D"
            strokeWidth="1.6"
            strokeDasharray="4 4"
          />
          {/* City nodes & labels */}
          <circle cx="154" cy="54" r="6" fill="#F5C400" />
          <text x="196" y="58" fill="#F5F6FA" fontSize="11" fontFamily="sans-serif">Glasgow</text>
          <line x1="160" y1="54" x2="191" y2="54" stroke="#F5C400" strokeOpacity="0.5" />

          <circle cx="158" cy="98" r="6" fill="#F5C400" />
          <text x="58" y="102" fill="#F5F6FA" fontSize="11" fontFamily="sans-serif">Manchester</text>
          <line x1="122" y1="98" x2="152" y2="98" stroke="#F5C400" strokeOpacity="0.5" />

          <circle cx="166" cy="124" r="6" fill="#F5C400" />
          <text x="210" y="128" fill="#F5F6FA" fontSize="11" fontFamily="sans-serif">Birmingham</text>
          <line x1="172" y1="124" x2="205" y2="124" stroke="#F5C400" strokeOpacity="0.5" />

          <circle cx="192" cy="152" r="7.5" fill="#B4182D" stroke="#F5C400" strokeWidth="2" />
          <text x="218" y="156" fill="#F5C400" fontSize="11" fontWeight="600" fontFamily="sans-serif">London</text>
        </svg>
      );

    case 2012:
      return (
        <svg
          viewBox="0 0 320 190"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full object-cover"
          role="img"
          aria-label={`Illustration for 2012: ${title}`}
        >
          <rect width="320" height="190" fill="#151C4D" />
          {/* Warm desk lamp glow */}
          <path d="M84 44L174 150H18L84 44Z" fill="#F5C400" fillOpacity="0.1" />
          {/* Desk surface */}
          <rect x="0" y="144" width="320" height="46" fill="#0B1033" />
          <line x1="0" y1="144" x2="320" y2="144" stroke="#F5C400" strokeOpacity="0.4" strokeWidth="1.5" />
          {/* Desk lamp */}
          <path d="M52 144V92L80 56" stroke="#F5F6FA" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M68 48L98 62L88 74L60 60Z" fill="#F5C400" />
          <rect x="38" y="138" width="28" height="6" rx="2" fill="#F5F6FA" />
          {/* Classic helpline telephone */}
          <rect x="136" y="108" width="76" height="36" rx="6" fill="#B4182D" />
          <path d="M126 102C146 86 202 86 222 102L214 114C198 104 150 104 134 114Z" fill="#F5F6FA" />
          <circle cx="174" cy="126" r="10" fill="#0B1033" stroke="#F5C400" strokeWidth="1.5" />
          {/* Caring soundwaves & heart */}
          <path d="M232 90C244 82 258 84 266 94" stroke="#F5C400" strokeWidth="2" strokeLinecap="round" />
          <path d="M238 78C254 68 272 72 282 86" stroke="#F5C400" strokeOpacity="0.55" strokeWidth="2" strokeLinecap="round" />
          <path
            d="M254 54C254 47 264 44 268 50C272 44 282 47 282 54C282 63 268 71 268 71C268 71 254 63 254 54Z"
            fill="#F5C400"
          />
        </svg>
      );

    case 2017:
      return (
        <svg
          viewBox="0 0 320 190"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full object-cover"
          role="img"
          aria-label={`Illustration for 2017: ${title}`}
        >
          <rect width="320" height="190" fill="#0B1033" />
          {/* Station arched roof */}
          <path d="M10 140C40 36 280 36 310 140" stroke="#F5F6FA" strokeOpacity="0.16" strokeWidth="2" />
          <path d="M40 140C68 62 252 62 280 140" stroke="#F5C400" strokeOpacity="0.2" strokeWidth="1.5" />
          {/* Station clock */}
          <circle cx="160" cy="48" r="16" fill="#151C4D" stroke="#F5C400" strokeWidth="2" />
          <line x1="160" y1="48" x2="160" y2="39" stroke="#F5F6FA" strokeWidth="2" strokeLinecap="round" />
          <line x1="160" y1="48" x2="167" y2="48" stroke="#F5C400" strokeWidth="2" strokeLinecap="round" />
          {/* Platform floor */}
          <rect x="0" y="146" width="320" height="44" fill="#1E2761" />
          <line x1="0" y1="154" x2="320" y2="154" stroke="#F5C400" strokeWidth="3" />
          {/* Two students greeting with a suitcase */}
          {/* Student 1 (new arrival) */}
          <circle cx="116" cy="86" r="13" fill="#F5C400" />
          <path d="M98 146V110C98 103 104 99 116 99C128 99 134 103 134 110V146Z" fill="#B4182D" />
          {/* Suitcase */}
          <rect x="64" y="108" width="28" height="38" rx="4" fill="#F5F6FA" />
          <line x1="78" y1="94" x2="78" y2="108" stroke="#F5F6FA" strokeWidth="2.5" />
          <rect x="70" y="120" width="16" height="6" rx="1" fill="#F5C400" />
          {/* Student 2 (Arrival Buddy) */}
          <circle cx="198" cy="84" r="13" fill="#F5F6FA" />
          <path d="M180 146V108C180 101 186 97 198 97C210 97 216 101 216 108V146Z" fill="#2A357A" stroke="#F5C400" strokeWidth="1.5" />
          {/* Warm autumn leaves floating */}
          <ellipse cx="256" cy="74" rx="7" ry="4" transform="rotate(-24 256 74)" fill="#F5C400" />
          <ellipse cx="274" cy="108" rx="6" ry="3.5" transform="rotate(20 274 108)" fill="#B4182D" />
          <ellipse cx="52" cy="68" rx="6" ry="3.5" transform="rotate(18 52 68)" fill="#F5C400" fillOpacity="0.8" />
        </svg>
      );

    case 2020:
      return (
        <svg
          viewBox="0 0 320 190"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full object-cover"
          role="img"
          aria-label={`Illustration for 2020: ${title}`}
        >
          <rect width="320" height="190" fill="#0B1033" />
          {/* Cosy video call frame */}
          <rect x="30" y="20" width="260" height="150" rx="10" fill="#151C4D" stroke="#F5C400" strokeOpacity="0.55" strokeWidth="2" />
          {/* 3x2 grid of Malaysian households celebrating */}
          {[
            { x: 42, y: 32, bg: "#212B6B", accent: "#F5C400" },
            { x: 124, y: 32, bg: "#2B1E4A", accent: "#B4182D" },
            { x: 206, y: 32, bg: "#1B2E59", accent: "#F5C400" },
            { x: 42, y: 100, bg: "#282252", accent: "#B4182D" },
            { x: 124, y: 100, bg: "#1B2A59", accent: "#F5C400" },
            { x: 206, y: 100, bg: "#232C68", accent: "#F5F6FA" },
          ].map((tile, idx) => (
            <g key={idx}>
              <rect x={tile.x} y={tile.y} width="72" height="58" rx="5" fill={tile.bg} stroke="#F5F6FA" strokeOpacity="0.14" />
              <circle cx={tile.x + 36} cy={tile.y + 22} r="10" fill={tile.accent} />
              <path
                d={`M${tile.x + 18} ${tile.y + 52}C${tile.x + 18} ${tile.y + 39} ${tile.x + 54} ${tile.y + 39} ${tile.x + 54} ${tile.y + 52}Z`}
                fill="#F5F6FA"
                fillOpacity="0.85"
              />
              {/* Little festive lantern/bowl accent */}
              <circle cx={tile.x + 60} cy={tile.y + 12} r="3.5" fill="#F5C400" />
            </g>
          ))}
        </svg>
      );

    case 2023:
      return (
        <svg
          viewBox="0 0 320 190"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full object-cover"
          role="img"
          aria-label={`Illustration for 2023: ${title}`}
        >
          <rect width="320" height="190" fill="#151C4D" />
          {/* Warm summer dusk sky glow */}
          <ellipse cx="160" cy="110" rx="140" ry="60" fill="#B4182D" fillOpacity="0.22" />
          {/* Park meadow */}
          <path d="M0 138Q160 124 320 138V190H0V138Z" fill="#0B1033" />
          {/* Overhead golden string lights */}
          <path d="M0 32Q160 72 320 32" stroke="#F5F6FA" strokeOpacity="0.45" strokeWidth="1.4" />
          {[36, 76, 118, 160, 202, 244, 284].map((cx, i) => (
            <circle
              key={i}
              cx={cx}
              cy={i === 3 ? 52 : i === 2 || i === 4 ? 49 : i === 1 || i === 5 ? 43 : 37}
              r="4.5"
              fill="#F5C400"
            />
          ))}
          {/* Colourful festival food tents */}
          <g transform="translate(26 88)">
            <polygon points="0,24 36,0 72,24" fill="#B4182D" />
            <rect x="6" y="24" width="60" height="34" fill="#F5F6FA" fillOpacity="0.92" />
            <rect x="18" y="34" width="36" height="14" fill="#0B1033" fillOpacity="0.15" />
          </g>
          <g transform="translate(122 80)">
            <polygon points="0,26 40,0 80,26" fill="#F5C400" />
            <rect x="8" y="26" width="64" height="38" fill="#F5F6FA" />
            <rect x="20" y="36" width="40" height="16" fill="#B4182D" fillOpacity="0.8" />
          </g>
          <g transform="translate(224 90)">
            <polygon points="0,22 34,0 68,22" fill="#B4182D" />
            <rect x="6" y="22" width="56" height="34" fill="#F5F6FA" fillOpacity="0.92" />
          </g>
        </svg>
      );

    case 2026:
    default:
      return (
        <svg
          viewBox="0 0 320 190"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full object-cover"
          role="img"
          aria-label={`Illustration for 2026: ${title}`}
        >
          <rect width="320" height="190" fill="#0B1033" />
          {/* 7 stars representing the 7 regional chapters */}
          {[56, 92, 126, 160, 194, 228, 264].map((x, idx) => (
            <path
              key={idx}
              d={`M${x} ${24 + (idx % 2) * 8}L${x + 4} ${30 + (idx % 2) * 8}L${x} ${36 + (idx % 2) * 8}L${x - 4} ${30 + (idx % 2) * 8}Z`}
              fill="#F5C400"
            />
          ))}
          {/* Rising golden horizon arc */}
          <path d="M16 146C90 78 230 78 304 146" stroke="#F5C400" strokeOpacity="0.4" strokeWidth="2" />
          {/* Diverse smiling Malaysian community silhouettes */}
          <g transform="translate(46 90)">
            <circle cx="24" cy="24" r="14" fill="#F5C400" />
            <path d="M4 82C4 56 44 56 44 82Z" fill="#B4182D" />
          </g>
          <g transform="translate(102 78)">
            <circle cx="28" cy="24" r="15" fill="#F5F6FA" />
            <path d="M6 94C6 64 50 64 50 94Z" fill="#2A357A" stroke="#F5C400" strokeWidth="1.5" />
          </g>
          <g transform="translate(162 72)">
            {/* Tudung silhouette */}
            <path d="M10 38C10 14 48 14 48 38L52 60H6L10 38Z" fill="#B4182D" />
            <circle cx="29" cy="28" r="11" fill="#F5C400" />
            <path d="M4 100C4 68 54 68 54 100Z" fill="#F5F6FA" />
          </g>
          <g transform="translate(226 88)">
            <circle cx="24" cy="24" r="14" fill="#F5F6FA" />
            <path d="M4 84C4 58 44 58 44 84Z" fill="#F5C400" />
          </g>
        </svg>
      );
  }
};
