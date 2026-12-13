export default function LaceDivider({ className = "" }) {
  return (
    <svg
      viewBox="0 0 240 20"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`block h-3.5 w-full text-gold opacity-55 ${className}`}
    >
      <defs>
        <pattern
          id="lace-pattern"
          width="24"
          height="20"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M0 2h24M0 2c4 0 6 12 12 12s8-12 12-12"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
          />
          <circle
            cx="12"
            cy="8"
            r="2.2"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.8"
          />
          <circle cx="12" cy="17" r="1.1" fill="currentColor" />
          <circle cx="4" cy="6" r="0.8" fill="currentColor" />
          <circle cx="20" cy="6" r="0.8" fill="currentColor" />
        </pattern>
      </defs>
      <rect width="240" height="20" fill="url(#lace-pattern)" />
    </svg>
  );
}
