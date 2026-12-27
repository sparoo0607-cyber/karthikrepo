/**
 * Architectural Rooftop Corner Sketch for Contact Section.
 */
export function RooftopSketch() {
  return (
    <svg
      viewBox="0 0 220 130"
      className="h-auto w-40 md:w-48 select-none"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M25 128 L65 44 L158 14 L218 42 L218 128 Z"
        fill="var(--bg-secondary)"
        stroke="var(--border-color)"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M50 52 L162 20 L218 46"
        stroke="var(--accent-coral)"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      <rect
        x="92"
        y="64"
        width="28"
        height="36"
        fill="var(--accent-teal-soft)"
        stroke="var(--border-color)"
        strokeWidth="1.8"
      />
      <line x1="106" y1="64" x2="106" y2="100" stroke="var(--border-color)" strokeWidth="1.5" />
      <rect
        x="142"
        y="54"
        width="28"
        height="36"
        fill="var(--accent-teal-soft)"
        stroke="var(--border-color)"
        strokeWidth="1.8"
      />
      <line x1="156" y1="54" x2="156" y2="90" stroke="var(--border-color)" strokeWidth="1.5" />
      <g stroke="var(--border-color)" strokeWidth="1.8" fill="var(--accent-sage)">
        <circle cx="32" cy="110" r="16" />
        <circle cx="52" cy="100" r="20" fill="#8EA87A" />
        <circle cx="72" cy="114" r="14" />
      </g>
    </svg>
  );
}
