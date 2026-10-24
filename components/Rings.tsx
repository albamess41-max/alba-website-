/* ALBA's signature figure: concentric rings that read as both a dining plate
   seen from above and a sun rising over a horizon. `variant="sun"` crops it
   to the upper half. Purely decorative. */
export default function Rings({ className = "", variant = "plate", count = 7 }: { className?: string; variant?: "plate" | "sun"; count?: number }) {
  const rings = Array.from({ length: count }, (_, i) => 30 + i * 22);
  return (
    <svg viewBox={variant === "sun" ? "0 0 400 200" : "0 0 400 400"} className={className} aria-hidden="true" fill="none" stroke="currentColor">
      {rings.map((r, i) => (
        <circle key={r} cx="200" cy="200" r={r} strokeWidth={i === count - 3 ? 1.4 : 0.8} opacity={1 - i * 0.09} />
      ))}
    </svg>
  );
}
