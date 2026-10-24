import Image from "next/image";
import { useId } from "react";

/* The photographed porcelain plate (gold rim), cut out on transparency. */
export function PhotoPlate({ className = "", priority = false, sizes = "(min-width: 1024px) 80vh, 94vw" }: { className?: string; priority?: boolean; sizes?: string }) {
  return <Image src="/scenery/plate.webp" alt="" width={1200} height={1200} priority={priority} sizes={sizes} className={className} aria-hidden="true" />;
}

/* ALBA's porcelain plate, drawn in vector so it stays crisp at any size:
   ivory glaze, a gold rim (the logo's gold), a fine inner gold line, a soft
   well, and three small canopy-green sun-arc marks on the rim — the
   plate-and-rising-sun motif from the logo. */
export function Plate({ className = "", marks = true }: { className?: string; marks?: boolean }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg viewBox="0 0 600 600" className={className} aria-hidden="true">
      <defs>
        <radialGradient id={`glaze-${id}`} cx="45%" cy="40%" r="65%">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset=".7" stopColor="#FBF8F1" />
          <stop offset="1" stopColor="#EFE9DC" />
        </radialGradient>
        <radialGradient id={`well-${id}`} cx="50%" cy="46%" r="55%">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset=".8" stopColor="#F6F2E9" />
          <stop offset="1" stopColor="#E9E2D3" />
        </radialGradient>
        <linearGradient id={`gold-${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#F1D48A" />
          <stop offset=".35" stopColor="#D9AD55" />
          <stop offset=".7" stopColor="#B88A3E" />
          <stop offset="1" stopColor="#E7C373" />
        </linearGradient>
        <filter id={`grain-${id}`}>
          <feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="7" />
          <feColorMatrix values="0 0 0 0 .45  0 0 0 0 .40  0 0 0 0 .32  0 0 0 .06 0" />
          <feComposite in2="SourceGraphic" operator="in" />
        </filter>
      </defs>
      <circle cx="300" cy="300" r="296" fill={`url(#glaze-${id})`} />
      <circle cx="300" cy="300" r="289" fill="none" stroke={`url(#gold-${id})`} strokeWidth="11" />
      <circle cx="300" cy="300" r="279" fill="none" stroke="#C6A15B" strokeWidth=".8" opacity=".55" />
      {/* the well */}
      <circle cx="300" cy="300" r="206" fill="none" stroke="rgba(41,44,38,.06)" strokeWidth="10" />
      <circle cx="300" cy="300" r="200" fill={`url(#well-${id})`} />
      <circle cx="300" cy="300" r="200" fill="none" stroke={`url(#gold-${id})`} strokeWidth="2.2" />
      <circle cx="300" cy="300" r="296" fill="#fff" filter={`url(#grain-${id})`} />
      {marks && [38, 162, 268].map((a) => (
        <g key={a} transform={`rotate(${a} 300 300) translate(300 46)`} stroke="#183D32" strokeWidth="2.6" strokeLinecap="round" fill="none" opacity=".8">
          <path d="M-18 8h36" />
          <path d="M-11 8a11 11 0 0 1 22 0" />
          <path d="M0 -10v-6M-10 -6l-4-4M10 -6l4-4" />
        </g>
      ))}
    </svg>
  );
}

/* The cloche from the ALBA logo, in brushed gold. */
export function Cloche({ className = "" }: { className?: string }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg viewBox="0 0 400 260" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`dome-${id}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#9C7433" />
          <stop offset=".22" stopColor="#E9C878" />
          <stop offset=".42" stopColor="#FFF1C9" />
          <stop offset=".62" stopColor="#D9AD55" />
          <stop offset="1" stopColor="#8E672C" />
        </linearGradient>
        <linearGradient id={`band-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#E7C373" />
          <stop offset="1" stopColor="#A9823D" />
        </linearGradient>
      </defs>
      <path d="M20 232C20 128 100 52 200 52s180 76 180 180Z" fill={`url(#dome-${id})`} />
      <path d="M58 150c18-40 58-72 104-82" fill="none" stroke="#fff" strokeOpacity=".55" strokeWidth="9" strokeLinecap="round" />
      <rect x="6" y="226" width="388" height="16" rx="8" fill={`url(#band-${id})`} />
      <ellipse cx="200" cy="40" rx="20" ry="16" fill={`url(#dome-${id})`} />
      <rect x="192" y="48" width="16" height="10" rx="3" fill="#A9823D" />
    </svg>
  );
}
