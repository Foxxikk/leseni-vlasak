// Rotující kulatý odznak s textem po obvodu (jako v referenci).
export default function SpinBadge({ text = "POSTAVÍME VÁM LEŠENÍ • " }) {
  return (
    <div className="relative h-24 w-24">
      <svg viewBox="0 0 100 100" className="h-full w-full animate-spinSlow">
        <defs>
          <path
            id="circlePath"
            d="M 50,50 m -38,0 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0"
          />
        </defs>
        <circle cx="50" cy="50" r="48" fill="#0C2233" />
        <text fontSize="9" fontWeight="700" fill="#F5A623" letterSpacing="1.5">
          <textPath href="#circlePath" startOffset="0%">
            {text + text}
          </textPath>
        </text>
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand text-navy">
          ↗
        </span>
      </div>
    </div>
  );
}
