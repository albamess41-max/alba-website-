import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;
const line = { fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round", strokeLinejoin: "round" } as const;

export const WhatsAppIcon = (p: P) => (
  <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" {...p}>
    <path fill="currentColor" d="M12.04 2a9.9 9.9 0 0 0-8.5 14.98L2 22l5.16-1.5A9.9 9.9 0 1 0 12.04 2Zm0 18.1a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.06.89.9-2.98-.2-.31a8.2 8.2 0 1 1 6.84 3.73Zm4.5-6.14c-.25-.12-1.46-.72-1.69-.8-.23-.08-.39-.12-.55.12-.16.25-.63.8-.78.97-.14.16-.29.18-.53.06a6.7 6.7 0 0 1-3.32-2.9c-.25-.43.25-.4.72-1.33.08-.16.04-.3-.02-.43-.06-.12-.55-1.33-.76-1.82-.2-.48-.4-.41-.55-.42h-.47a.9.9 0 0 0-.65.3 2.74 2.74 0 0 0-.85 2.04c0 1.2.88 2.37 1 2.53.12.16 1.73 2.64 4.2 3.7 1.56.67 2.17.73 2.95.61.47-.07 1.46-.6 1.67-1.17.2-.58.2-1.07.14-1.17-.06-.1-.22-.16-.47-.28Z" />
  </svg>
);

export const PhoneIcon = (p: P) => (
  <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" {...line} {...p}>
    <path d="M5 3h3.2l1.6 4.2-2 1.3a11 11 0 0 0 5.7 5.7l1.3-2 4.2 1.6V17a3 3 0 0 1-3 3A15 15 0 0 1 2 6a3 3 0 0 1 3-3Z" />
  </svg>
);

export const ArrowIcon = (p: P) => (
  <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" {...line} {...p}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

/* Times of day, drawn as the same ring-and-horizon figure so they read as one family. */
export const MorningIcon = (p: P) => (
  <svg viewBox="0 0 32 32" width="28" height="28" aria-hidden="true" {...line} {...p}>
    <path d="M4 22h24M9 22a7 7 0 0 1 14 0" /><path d="M16 8v3M8.2 11.2l2 2M23.8 11.2l-2 2" />
  </svg>
);
export const MiddayIcon = (p: P) => (
  <svg viewBox="0 0 32 32" width="28" height="28" aria-hidden="true" {...line} {...p}>
    <circle cx="16" cy="14" r="6" /><path d="M4 26h24M16 3v2M5.5 7.5l1.4 1.4M26.5 7.5l-1.4 1.4" />
  </svg>
);
export const EveningIcon = (p: P) => (
  <svg viewBox="0 0 32 32" width="28" height="28" aria-hidden="true" {...line} {...p}>
    <path d="M4 22h24M10 22a6 6 0 0 1 12 0" /><path d="M21 8.5A5 5 0 1 0 25 14a4 4 0 0 1-4-5.5Z" />
  </svg>
);
