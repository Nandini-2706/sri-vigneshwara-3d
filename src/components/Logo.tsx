interface LogoProps {
  compact?: boolean;
}

export function Logo({ compact = false }: LogoProps) {
  return (
    <div className="flex items-center gap-3 select-none">
      {/* Precision 3D Cube + Layer Mark */}
      <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-stone-900 text-amber-300 shadow-sm ring-1 ring-stone-800">
        <svg
          viewBox="0 0 36 36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-6 w-6"
          aria-hidden="true"
        >
          {/* Outer isometric cube */}
          <path
            d="M18 4L30 10.8V24.4L18 31.2L6 24.4V10.8L18 4Z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          {/* Inner 3D facet lines */}
          <path
            d="M18 17.6L30 10.8M18 17.6L6 10.8M18 17.6V31.2"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Precision origin dot */}
          <circle cx="18" cy="17.6" r="2.2" fill="#FCD34D" />
        </svg>
      </div>

      {!compact && (
        <div className="min-w-0">
          <div className="font-display text-sm font-bold tracking-tight text-stone-900 leading-tight">
            Sri Vigneshwara 3D
          </div>
          <div className="text-[11px] font-medium tracking-wide text-stone-500 truncate">
            Ideas Into Real World
          </div>
        </div>
      )}
    </div>
  );
}
