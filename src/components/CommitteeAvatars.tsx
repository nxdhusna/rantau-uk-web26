import React from "react";

interface AvatarProps {
  name: string;
}

/**
 * Eight bespoke, cohesive editorial vector portrait avatars for the
 * 2025–2027 Rantau UK committee members.
 */
export const CommitteeAvatar: React.FC<AvatarProps> = ({ name }) => {
  const renderPortrait = () => {
    switch (name) {
      case "Haris Iskandar":
        // Malaysian man in his 40s, warm navy blazer & gold tie accent
        return (
          <>
            <rect width="120" height="120" fill="#E8ECF6" />
            <path d="M0 95L120 75V120H0V95Z" fill="#0B1033" fillOpacity="0.06" />
            {/* Shoulders & blazer */}
            <path d="M18 120C18 92 36 82 60 82C84 82 102 92 102 120Z" fill="#0B1033" />
            <path d="M48 82L60 104L72 82Z" fill="#F5F6FA" />
            <path d="M57 90H63L61.5 110H58.5Z" fill="#B4182D" />
            {/* Neck & head */}
            <rect x="52" y="70" width="16" height="16" rx="5" fill="#C68E68" />
            <ellipse cx="60" cy="52" rx="19" ry="23" fill="#D59D77" />
            {/* Short neat dark hair with slight silver temple */}
            <path d="M41 48C41 31 50 25 60 25C71 25 79 32 79 48C76 38 70 35 60 35C50 35 44 39 41 48Z" fill="#1F2436" />
            {/* Friendly eyes, glasses & smile */}
            <circle cx="52" cy="52" r="2.2" fill="#0B1033" />
            <circle cx="68" cy="52" r="2.2" fill="#0B1033" />
            <rect x="45" y="47" width="13" height="9" rx="3" stroke="#0B1033" strokeWidth="1.4" />
            <rect x="62" y="47" width="13" height="9" rx="3" stroke="#0B1033" strokeWidth="1.4" />
            <line x1="58" y1="51" x2="62" y2="51" stroke="#0B1033" strokeWidth="1.4" />
            <path d="M53 62C56.5 65.5 63.5 65.5 67 62" stroke="#7A442E" strokeWidth="2" strokeLinecap="round" />
          </>
        );

      case "Tan Mei Ling":
        // Malaysian Chinese woman in her 40s, bob hair, warm crimson cardigan
        return (
          <>
            <rect width="120" height="120" fill="#F7F1E1" />
            <circle cx="96" cy="24" r="22" fill="#F5C400" fillOpacity="0.18" />
            {/* Back hair */}
            <path d="M36 52C36 30 46 23 60 23C74 23 84 30 84 52L86 78H34L36 52Z" fill="#1E202C" />
            {/* Shoulders & crimson top */}
            <path d="M20 120C20 92 38 83 60 83C82 83 100 92 100 120Z" fill="#B4182D" />
            <path d="M48 83C52 93 68 93 72 83Z" fill="#F5F6FA" />
            {/* Neck & face */}
            <rect x="53" y="70" width="14" height="16" rx="5" fill="#E4B596" />
            <ellipse cx="60" cy="52" rx="18" ry="21" fill="#F0C4A7" />
            {/* Side-swept fringe */}
            <path d="M42 46C45 34 56 30 78 39C74 28 50 25 42 46Z" fill="#1E202C" />
            {/* Warm smile */}
            <circle cx="53" cy="52" r="2.1" fill="#0B1033" />
            <circle cx="67" cy="52" r="2.1" fill="#0B1033" />
            <path d="M54 62C57.5 65.5 62.5 65.5 66 62" stroke="#9E4B45" strokeWidth="2" strokeLinecap="round" />
          </>
        );

      case "Kavitha Ramasamy":
        // Malaysian Indian woman in her 30s, dark wavy hair, navy & gold accent
        return (
          <>
            <rect width="120" height="120" fill="#EAEAF4" />
            <path d="M0 0L40 0L0 40Z" fill="#B4182D" fillOpacity="0.12" />
            {/* Long wavy dark hair */}
            <path d="M35 50C35 28 46 21 60 21C74 21 85 28 85 50L90 92H30L35 50Z" fill="#161824" />
            {/* Blazer */}
            <path d="M18 120C18 93 36 83 60 83C84 83 102 93 102 120Z" fill="#151C4D" />
            <path d="M48 83L60 98L72 83Z" fill="#F5C400" />
            {/* Neck & face */}
            <rect x="53" y="70" width="14" height="15" rx="4" fill="#9A6242" />
            <ellipse cx="60" cy="52" rx="18" ry="21" fill="#AA704E" />
            {/* Small gold bindi & earrings */}
            <circle cx="60" cy="46" r="1.4" fill="#F5C400" />
            <circle cx="42" cy="59" r="2.3" fill="#F5C400" />
            <circle cx="78" cy="59" r="2.3" fill="#F5C400" />
            {/* Eyes & warm smile */}
            <circle cx="53" cy="52" r="2.2" fill="#0B1033" />
            <circle cx="67" cy="52" r="2.2" fill="#0B1033" />
            <path d="M53 62C57 66 63 66 67 62" stroke="#5E2D1C" strokeWidth="2" strokeLinecap="round" />
          </>
        );

      case "Adam Zulkifli":
        // Malaysian man in his 30s, warm jumper, neat beard
        return (
          <>
            <rect width="120" height="120" fill="#F5F3EC" />
            <rect x="14" y="14" width="24" height="24" rx="4" fill="#0B1033" fillOpacity="0.06" />
            {/* Sweater & shirt collar */}
            <path d="M18 120C18 92 36 82 60 82C84 82 102 92 102 120Z" fill="#21316E" />
            <path d="M50 82L60 95L70 82Z" fill="#F5F6FA" />
            {/* Neck & head */}
            <rect x="52" y="70" width="16" height="16" rx="5" fill="#B9825E" />
            <ellipse cx="60" cy="52" rx="18.5" ry="22" fill="#CB9470" />
            {/* Hair */}
            <path d="M41 47C41 29 49 24 60 24C71 24 79 30 79 47C75 37 68 34 60 34C52 34 45 37 41 47Z" fill="#1C1E2B" />
            {/* Light trimmed goatee/stubble */}
            <path d="M48 64C52 72 68 72 72 64C68 68 52 68 48 64Z" fill="#1C1E2B" fillOpacity="0.45" />
            <circle cx="53" cy="51" r="2.2" fill="#0B1033" />
            <circle cx="67" cy="51" r="2.2" fill="#0B1033" />
            <path d="M54 61C57.5 64 62.5 64 66 61" stroke="#6E3B25" strokeWidth="2" strokeLinecap="round" />
          </>
        );

      case "Siti Hajar Kamal":
        // Young Malaysian woman wearing a tudung (warm navy/gold shawl)
        return (
          <>
            <rect width="120" height="120" fill="#F4EFE6" />
            <circle cx="24" cy="24" r="18" fill="#B4182D" fillOpacity="0.1" />
            {/* Shoulders */}
            <path d="M18 120C18 92 36 82 60 82C84 82 102 92 102 120Z" fill="#0B1033" />
            {/* Tudung outer drape */}
            <path
              d="M34 54C34 30 45 21 60 21C75 21 86 30 86 54L92 98C80 106 40 106 28 98L34 54Z"
              fill="#B4182D"
            />
            {/* Inner cap & gold trim */}
            <path d="M42 48C42 34 50 28 60 28C70 28 78 34 78 48" stroke="#F5C400" strokeWidth="2" />
            {/* Face */}
            <ellipse cx="60" cy="53" rx="16.5" ry="19.5" fill="#D9A582" />
            {/* Tudung chin wrap */}
            <path d="M43 62C48 75 72 75 77 62L79 84C68 90 52 90 41 84Z" fill="#9B1426" />
            {/* Eyes & cheerful smile */}
            <circle cx="53.5" cy="52" r="2.1" fill="#0B1033" />
            <circle cx="66.5" cy="52" r="2.1" fill="#0B1033" />
            <path d="M54 61C57.5 64.5 62.5 64.5 66 61" stroke="#854434" strokeWidth="2" strokeLinecap="round" />
          </>
        );

      case "Daniel Wong Jun Hao":
        // Malaysian Chinese man in his 30s, NHS teal/navy tunic accent
        return (
          <>
            <rect width="120" height="120" fill="#E8F0F4" />
            {/* Shoulders & crisp medical-blue / navy tunic */}
            <path d="M18 120C18 92 36 82 60 82C84 82 102 92 102 120Z" fill="#194569" />
            <path d="M49 82L60 97L71 82Z" fill="#F5F6FA" />
            {/* Neck & head */}
            <rect x="52" y="70" width="16" height="16" rx="5" fill="#E2B495" />
            <ellipse cx="60" cy="52" rx="18" ry="22" fill="#EFC3A5" />
            {/* Modern side-parted hair */}
            <path d="M42 46C42 29 50 24 62 24C73 24 79 31 78 46C73 36 62 35 42 46Z" fill="#1C1F2B" />
            {/* Friendly eyes & smile */}
            <circle cx="53" cy="52" r="2.1" fill="#0B1033" />
            <circle cx="67" cy="52" r="2.1" fill="#0B1033" />
            <path d="M54 62C57.5 65.5 62.5 65.5 66 62" stroke="#8E4E3B" strokeWidth="2" strokeLinecap="round" />
          </>
        );

      case "Arvin Raj Selvam":
        // Malaysian Indian man in his 30s, creative event producer jacket & gold collar
        return (
          <>
            <rect width="120" height="120" fill="#F5EEE4" />
            <path d="M84 0L120 0L120 36Z" fill="#F5C400" fillOpacity="0.28" />
            {/* Creative navy jacket & warm gold tee */}
            <path d="M18 120C18 92 36 82 60 82C84 82 102 92 102 120Z" fill="#0B1033" />
            <path d="M47 82C51 94 69 94 73 82Z" fill="#F5C400" />
            {/* Neck & head */}
            <rect x="52" y="70" width="16" height="16" rx="5" fill="#8E593B" />
            <ellipse cx="60" cy="51" rx="18.5" ry="22" fill="#9E6645" />
            {/* Full wavy dark hair */}
            <path d="M41 47C39 29 48 21 60 21C73 21 81 29 79 47C75 36 68 33 60 33C51 33 45 36 41 47Z" fill="#161822" />
            {/* Short neat beard */}
            <path d="M44 58C45 71 53 75 60 75C67 75 75 71 76 58C72 67 66 70 60 70C54 70 48 67 44 58Z" fill="#161822" fillOpacity="0.7" />
            <circle cx="53" cy="50" r="2.2" fill="#0B1033" />
            <circle cx="67" cy="50" r="2.2" fill="#0B1033" />
            <path d="M53 60C57 64 63 64 67 60" stroke="#F5F6FA" strokeWidth="1.9" strokeLinecap="round" />
          </>
        );

      case "Jessica Anak Linggi":
      default:
        // East Malaysian woman in her 30s from Kuching, subtle Sarawak pua geometric accent
        return (
          <>
            <rect width="120" height="120" fill="#F2ECF4" />
            {/* Subtle Sarawak geometric diamond motif */}
            <path d="M18 22L28 12L38 22L28 32Z" stroke="#B4182D" strokeOpacity="0.3" strokeWidth="1.5" />
            {/* Flowing dark hair */}
            <path d="M35 50C35 28 46 21 60 21C74 21 85 28 85 50L89 94H31L35 50Z" fill="#1B1D29" />
            {/* Modern structured top with woven gold trim */}
            <path d="M18 120C18 93 36 83 60 83C84 83 102 93 102 120Z" fill="#0B1033" />
            <path d="M44 86L60 97L76 86" stroke="#F5C400" strokeWidth="2.5" strokeLinecap="round" />
            {/* Neck & face */}
            <rect x="53" y="70" width="14" height="16" rx="5" fill="#C99470" />
            <ellipse cx="60" cy="52" rx="18" ry="21" fill="#D9A480" />
            {/* Hair sweep */}
            <path d="M42 46C46 33 59 30 78 40C74 28 50 25 42 46Z" fill="#1B1D29" />
            {/* Eyes & confident smile */}
            <circle cx="53" cy="52" r="2.1" fill="#0B1033" />
            <circle cx="67" cy="52" r="2.1" fill="#0B1033" />
            <path d="M53.5 62C57.5 65.5 62.5 65.5 66.5 62" stroke="#854132" strokeWidth="2" strokeLinecap="round" />
          </>
        );
    }
  };

  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-16 h-16 rounded-full shrink-0 border border-[#0B1033]/12"
      role="img"
      aria-label={`Portrait illustration of ${name}`}
    >
      {renderPortrait()}
    </svg>
  );
};
