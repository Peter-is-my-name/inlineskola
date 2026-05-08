import type { SVGProps } from "react";

/*
  Hand-drawn stick-figure sport doodles inspired by the Figma file
  (frame 1-6780 — the homepage sport-nav strip).

  Style:
    • thin charcoal stroke (1.6) on transparent fill
    • white-filled rounded heads + bodies, dot eyes
    • equipment is sketched with the same line weight
    • a few small "speed" tick marks at the feet
    • viewBox is square so each doodle drops into a 1:1 tile
*/

type DoodleProps = SVGProps<SVGSVGElement>;

const STROKE = "#1F1F1F";
const FILL = "#FFFFFF";

function Base({
  children,
  ...props
}: DoodleProps & { children: React.ReactNode }) {
  return (
    <svg
      viewBox="0 0 200 220"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      stroke={STROKE}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      {...props}
    >
      {children}
    </svg>
  );
}

/* shared head + face */
function Head({ cx = 130, cy = 38, dot = -3 }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={20} fill={FILL} />
      <circle cx={cx + 5 + dot} cy={cy - 1} r={1.6} fill={STROKE} />
    </g>
  );
}

export function InlineSkaterDoodle(props: DoodleProps) {
  return (
    <Base {...props}>
      <Head />
      {/* body — leaning forward racing pose */}
      <path d="M118 60 C 95 90 75 130 70 175" fill={FILL} strokeWidth={20} stroke={FILL} />
      <path d="M118 60 C 95 90 75 130 70 175" />
      {/* trailing arm */}
      <path d="M120 80 C 145 88 152 100 150 116" />
      {/* front arm tucked */}
      <path d="M108 80 C 96 96 90 110 100 122" />
      {/* back leg pushing off */}
      <path d="M82 152 C 100 158 122 158 140 154" />
      {/* front skate */}
      <ellipse cx="62" cy="184" rx="28" ry="6" fill={FILL} />
      <circle cx="42" cy="190" r="4" fill={FILL} />
      <circle cx="55" cy="192" r="4" fill={FILL} />
      <circle cx="68" cy="192" r="4" fill={FILL} />
      <circle cx="80" cy="190" r="4" fill={FILL} />
      {/* back skate */}
      <ellipse cx="148" cy="170" rx="22" ry="5" fill={FILL} />
      <circle cx="134" cy="176" r="3.5" fill={FILL} />
      <circle cx="148" cy="178" r="3.5" fill={FILL} />
      <circle cx="160" cy="176" r="3.5" fill={FILL} />
      {/* speed dots */}
      <circle cx="34" cy="200" r="2" fill={STROKE} />
      <circle cx="22" cy="206" r="2" fill={STROKE} />
    </Base>
  );
}

export function ScooterDoodle(props: DoodleProps) {
  return (
    <Base {...props}>
      <Head cx={120} />
      {/* body crouched */}
      <path d="M110 60 C 96 100 92 130 96 150" />
      {/* arms gripping handle */}
      <path d="M120 78 C 128 88 134 96 132 110" />
      <path d="M104 78 C 96 88 92 96 96 110" />
      {/* scooter handlebar */}
      <line x1="110" y1="116" x2="118" y2="118" />
      <line x1="120" y1="118" x2="148" y2="92" />
      <line x1="148" y1="92" x2="160" y2="84" />
      {/* T-bar stem */}
      <line x1="148" y1="92" x2="118" y2="180" />
      {/* deck */}
      <path d="M70 184 L160 184" />
      <path d="M62 184 C 50 184 50 196 62 196 L168 196 C 180 196 180 184 168 184" fill={FILL} />
      {/* legs */}
      <path d="M96 150 L100 184" />
      <path d="M88 150 L92 184" />
      {/* wheels */}
      <circle cx="58" cy="200" r="10" fill={FILL} />
      <circle cx="58" cy="200" r="3" fill={STROKE} />
      <circle cx="172" cy="200" r="10" fill={FILL} />
      <circle cx="172" cy="200" r="3" fill={STROKE} />
    </Base>
  );
}

export function IceSkaterDoodle(props: DoodleProps) {
  return (
    <Base {...props}>
      <Head cx={130} />
      {/* deep crouch racing pose */}
      <path d="M118 58 C 90 80 60 110 50 140" />
      {/* trailing arm reaching back */}
      <path d="M120 78 C 150 96 162 110 158 124" />
      {/* tucked arm */}
      <path d="M108 78 C 86 90 80 100 92 118" />
      {/* legs — one extended back, one bent under body */}
      <path d="M62 138 C 100 150 130 154 156 148" />
      <path d="M62 138 L 56 178" />
      {/* skating blade — long thin blade */}
      <line x1="40" y1="190" x2="84" y2="186" />
      <line x1="40" y1="190" x2="42" y2="196" />
      <line x1="84" y1="186" x2="86" y2="192" />
      {/* boot */}
      <path d="M48 178 L 80 174 L 84 186 L 42 190 Z" fill={FILL} />
      {/* speed lines */}
      <line x1="170" y1="146" x2="184" y2="142" />
      <line x1="174" y1="156" x2="188" y2="154" />
    </Base>
  );
}

export function PaddleboardDoodle(props: DoodleProps) {
  return (
    <Base {...props}>
      <Head cx={106} cy={42} />
      {/* upright body */}
      <path d="M106 64 L 106 132" strokeWidth={6} stroke={FILL} />
      <path d="M106 64 L 106 132" />
      {/* arms holding paddle */}
      <path d="M106 80 L 80 102" />
      <path d="M106 88 L 132 110" />
      {/* paddle shaft */}
      <line x1="74" y1="56" x2="138" y2="172" />
      {/* paddle blade */}
      <path d="M64 50 L 84 42 L 86 60 L 70 64 Z" fill={FILL} />
      {/* legs */}
      <path d="M106 132 L 96 168" />
      <path d="M106 132 L 116 168" />
      {/* paddleboard */}
      <ellipse cx="100" cy="180" rx="62" ry="10" fill={FILL} />
      {/* water lines */}
      <path d="M30 198 C 60 192 80 200 110 196 C 140 192 160 200 180 196" />
      <path d="M40 208 C 70 202 90 210 120 206 C 150 202 170 210 188 206" />
    </Base>
  );
}

export function KayakDoodle(props: DoodleProps) {
  return (
    <Base {...props}>
      <Head cx={100} cy={56} />
      {/* body */}
      <path d="M100 78 L 100 124" strokeWidth={6} stroke={FILL} />
      <path d="M100 78 L 100 124" />
      {/* arms gripping paddle */}
      <path d="M100 90 L 70 112" />
      <path d="M100 96 L 130 118" />
      {/* paddle shaft (diagonal) */}
      <line x1="58" y1="80" x2="146" y2="148" />
      {/* paddle blades */}
      <path d="M44 72 L 60 64 L 66 78 L 52 86 Z" fill={FILL} />
      <path d="M138 138 L 156 132 L 162 146 L 148 154 Z" fill={FILL} />
      {/* kayak hull */}
      <path d="M30 162 C 60 144 140 144 174 162 C 160 184 40 184 30 162 Z" fill={FILL} />
      <path d="M30 162 C 60 144 140 144 174 162" />
      {/* cockpit */}
      <ellipse cx="100" cy="148" rx="20" ry="6" fill={FILL} />
      {/* water ripples */}
      <path d="M14 198 C 50 190 100 204 140 196 C 168 190 184 198 192 196" />
    </Base>
  );
}

export function SkierDoodle(props: DoodleProps) {
  return (
    <Base {...props}>
      <Head cx={120} />
      {/* leaning forward */}
      <path d="M112 60 C 92 96 80 130 78 158" />
      {/* arms with poles */}
      <path d="M118 80 L 154 110" />
      <path d="M104 78 L 70 100" />
      {/* poles */}
      <line x1="156" y1="110" x2="172" y2="180" />
      <line x1="68" y1="100" x2="48" y2="170" />
      <line x1="48" y1="170" x2="44" y2="180" />
      <line x1="172" y1="180" x2="170" y2="190" />
      {/* legs */}
      <path d="M78 158 L 70 188" />
      <path d="M82 158 L 102 184" />
      {/* skis */}
      <path d="M30 198 L 130 192" />
      <path d="M52 200 L 168 194" />
      <path d="M30 198 L 28 194 M130 192 L 132 188" />
      <path d="M52 200 L 50 196 M168 194 L 170 190" />
      {/* snow puffs */}
      <circle cx="28" cy="208" r="3" fill={FILL} />
      <circle cx="36" cy="212" r="2.5" fill={FILL} />
    </Base>
  );
}

export function CyclistDoodle(props: DoodleProps) {
  return (
    <Base {...props}>
      <Head cx={114} cy={44} />
      {/* helmet line */}
      <path d="M96 38 C 110 26 130 30 138 42" />
      {/* leaning body */}
      <path d="M106 64 C 86 92 70 122 64 152" />
      {/* arms to handlebars */}
      <path d="M110 78 C 140 92 156 106 158 120" />
      {/* legs cycling */}
      <path d="M70 148 L 88 178" />
      <path d="M70 148 L 56 184" />
      {/* bike frame */}
      <line x1="56" y1="184" x2="158" y2="120" />
      <line x1="56" y1="184" x2="100" y2="186" />
      <line x1="100" y1="186" x2="158" y2="120" />
      <line x1="100" y1="186" x2="100" y2="200" />
      {/* wheels */}
      <circle cx="46" cy="194" r="22" fill={FILL} />
      <circle cx="46" cy="194" r="4" fill={STROKE} />
      <circle cx="160" cy="194" r="22" fill={FILL} />
      <circle cx="160" cy="194" r="4" fill={STROKE} />
      {/* spokes hint */}
      <line x1="46" y1="174" x2="46" y2="214" />
      <line x1="26" y1="194" x2="66" y2="194" />
      <line x1="160" y1="174" x2="160" y2="214" />
      <line x1="140" y1="194" x2="180" y2="194" />
    </Base>
  );
}

/* Generic stand-around stick figure used as a friendly accent next to CTAs */
export function StickGuyDoodle(props: DoodleProps) {
  return (
    <Base {...props}>
      <Head cx={100} cy={48} />
      <path d="M100 70 L 100 138" strokeWidth={6} stroke={FILL} />
      <path d="M100 70 L 100 138" />
      <path d="M100 88 L 70 110" />
      <path d="M100 88 L 130 110" />
      <path d="M100 138 L 80 188" />
      <path d="M100 138 L 120 188" />
      {/* feet */}
      <line x1="74" y1="190" x2="88" y2="190" />
      <line x1="114" y1="190" x2="128" y2="190" />
      {/* one hand giving thumbs up */}
      <circle cx="68" cy="110" r="3" fill={FILL} />
      <circle cx="132" cy="110" r="3" fill={FILL} />
    </Base>
  );
}
