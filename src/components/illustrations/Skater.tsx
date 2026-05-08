interface SkaterProps {
  variant?: "yellow" | "white" | "outline";
  className?: string;
}

/**
 * Stylized cartoon skater character — based on Inlineškola Figma mascot.
 * A yellow figure with helmet, arms outstretched, on inline skates.
 */
export function Skater({ variant = "yellow", className }: SkaterProps) {
  const fill = variant === "white" ? "#FFFFFF" : variant === "outline" ? "transparent" : "#F4D751";
  const stroke = "#1F1F1F";

  return (
    <svg
      viewBox="0 0 160 220"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Helmet */}
      <ellipse cx="80" cy="38" rx="32" ry="26" fill={fill} stroke={stroke} strokeWidth="2.5" />
      <path d="M50 40 Q80 28 110 40" stroke={stroke} strokeWidth="2.5" fill="none" />
      {/* Helmet strap */}
      <path d="M58 50 Q80 60 102 50" stroke={stroke} strokeWidth="2" fill="none" />
      {/* Face */}
      <ellipse cx="80" cy="60" rx="20" ry="18" fill="#FFE3C0" stroke={stroke} strokeWidth="2" />
      {/* Eyes */}
      <circle cx="73" cy="58" r="2.5" fill={stroke} />
      <circle cx="87" cy="58" r="2.5" fill={stroke} />
      {/* Smile */}
      <path d="M72 66 Q80 72 88 66" stroke={stroke} strokeWidth="2" strokeLinecap="round" fill="none" />
      {/* Body */}
      <path d="M58 82 L102 82 L108 140 L52 140 Z" fill={fill} stroke={stroke} strokeWidth="2.5" strokeLinejoin="round" />
      {/* Left arm — outstretched */}
      <path d="M58 88 Q30 92 18 110" stroke="#FFE3C0" strokeWidth="10" strokeLinecap="round" fill="none" />
      <path d="M58 88 Q30 92 18 110" stroke={stroke} strokeWidth="2" fill="none" />
      {/* Right arm — outstretched */}
      <path d="M102 88 Q132 92 145 105" stroke="#FFE3C0" strokeWidth="10" strokeLinecap="round" fill="none" />
      <path d="M102 88 Q132 92 145 105" stroke={stroke} strokeWidth="2" fill="none" />
      {/* Hands */}
      <circle cx="18" cy="110" r="6" fill="#FFE3C0" stroke={stroke} strokeWidth="2" />
      <circle cx="145" cy="105" r="6" fill="#FFE3C0" stroke={stroke} strokeWidth="2" />
      {/* Legs */}
      <path d="M64 140 L62 178" stroke={fill} strokeWidth="14" strokeLinecap="round" />
      <path d="M64 140 L62 178" stroke={stroke} strokeWidth="2" fill="none" />
      <path d="M96 140 L98 178" stroke={fill} strokeWidth="14" strokeLinecap="round" />
      <path d="M96 140 L98 178" stroke={stroke} strokeWidth="2" fill="none" />
      {/* Inline skates */}
      <rect x="48" y="180" width="32" height="10" rx="3" fill={stroke} />
      <rect x="84" y="180" width="32" height="10" rx="3" fill={stroke} />
      {/* Wheels */}
      <circle cx="54" cy="198" r="5" fill="#1F1F1F" />
      <circle cx="64" cy="200" r="5" fill="#1F1F1F" />
      <circle cx="74" cy="198" r="5" fill="#1F1F1F" />
      <circle cx="90" cy="198" r="5" fill="#1F1F1F" />
      <circle cx="100" cy="200" r="5" fill="#1F1F1F" />
      <circle cx="110" cy="198" r="5" fill="#1F1F1F" />
      <circle cx="54" cy="198" r="2" fill="#666" />
      <circle cx="64" cy="200" r="2" fill="#666" />
      <circle cx="74" cy="198" r="2" fill="#666" />
      <circle cx="90" cy="198" r="2" fill="#666" />
      <circle cx="100" cy="200" r="2" fill="#666" />
      <circle cx="110" cy="198" r="2" fill="#666" />
    </svg>
  );
}
