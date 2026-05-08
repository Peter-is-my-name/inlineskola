import type { SVGProps } from "react";

/*
  Wavy continuous yellow line that flows down the page connecting hero →
  activities → gallery sections (Figma frame 1-6454, vector node 1:7130 / 1:6671).
  Use as a decorative <WavyLine /> placed full-bleed.
*/
export function WavyLine(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 1700 180"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="none"
      aria-hidden="true"
      {...props}
    >
      <path
        d="M -10 90
           C 200 10, 380 170, 600 110
           S 980 10, 1200 90
           S 1500 170, 1710 80"
        stroke="var(--color-brand-yellow)"
        strokeWidth="7"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}
