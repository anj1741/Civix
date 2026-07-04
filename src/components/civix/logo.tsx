import { cn } from "@/lib/utils";

interface LogoProps {
  variant?: "light" | "dark";
  className?: string;
  showWordmark?: boolean;
}

/**
 * CIVIX logo mark — three unified citizen figures standing on a curved blue base.
 * Inline SVG so it scales crisply at any size and inherits brand colors.
 */
export function CivixLogo({ variant = "dark", className, showWordmark = true }: LogoProps) {
  const navy = "#0F4C81";
  const sky = "#4F9DDE";
  const wordmarkColor = variant === "light" ? "#FFFFFF" : "#0F4C81";

  return (
    <div className={cn("flex items-center gap-2.5 select-none", className)}>
      <svg
        viewBox="0 0 64 64"
        className="h-9 w-9 shrink-0"
        role="img"
        aria-label="CIVIX logo"
      >
        {/* Curved blue base */}
        <path
          d="M6 46 C 18 56, 46 56, 58 46 L 58 58 L 6 58 Z"
          fill={navy}
        />
        <path
          d="M6 46 C 18 56, 46 56, 58 46"
          fill="none"
          stroke={sky}
          strokeWidth="2.4"
          strokeLinecap="round"
        />

        {/* Three unified citizen figures */}
        {/* Left figure */}
        <circle cx="20" cy="22" r="5" fill={sky} />
        <path d="M12 40 C 12 30, 28 30, 28 40 Z" fill={navy} />

        {/* Center figure (slightly elevated to suggest unity / leadership) */}
        <circle cx="32" cy="18" r="5.6" fill={navy} />
        <path d="M23 38 C 23 27, 41 27, 41 38 Z" fill={sky} />

        {/* Right figure */}
        <circle cx="44" cy="22" r="5" fill={sky} />
        <path d="M36 40 C 36 30, 52 30, 52 40 Z" fill={navy} />
      </svg>

      {showWordmark && (
        <div className="flex flex-col leading-none">
          <span
            className="text-xl font-bold tracking-tight"
            style={{ color: wordmarkColor, letterSpacing: "0.02em" }}
          >
            CIVIX
          </span>
          <span
            className="text-[10px] font-medium uppercase tracking-[0.18em]"
            style={{ color: variant === "light" ? "rgba(255,255,255,0.7)" : "#4F9DDE" }}
          >
            Citizen Engagement
          </span>
        </div>
      )}
    </div>
  );
}
