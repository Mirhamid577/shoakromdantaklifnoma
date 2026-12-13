export default function Ornament({ className = "" }) {
  return (
    <svg
      viewBox="0 0 200 24"
      aria-hidden="true"
      className={`h-[22px] w-[170px] text-gold ${className}`}
      fill="none"
    >
      <path d="M4 12H78M122 12H196" stroke="currentColor" strokeWidth="0.9" />
      <path
        d="M100 3c5 5 5 13 0 18c-5-5-5-13 0-18zM88 12c4-4 9-4 12 0c-3 4-8 4-12 0zM112 12c-4-4-9-4-12 0c3 4 8 4 12 0z"
        fill="currentColor"
      />
      <circle cx="80" cy="12" r="1.8" fill="currentColor" />
      <circle cx="120" cy="12" r="1.8" fill="currentColor" />
    </svg>
  );
}
