import React from "react";

interface NovaLogoProps {
  showSubtitle?: boolean;
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function NovaLogo({
  showSubtitle = false,
  size = "md",
  className = "",
}: NovaLogoProps) {
  const iconSize = size === "sm" ? 32 : size === "lg" ? 48 : 38;

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="2"
          y="2"
          width="44"
          height="44"
          rx="12"
          className="fill-nova-navy dark:fill-nova-dark-elevated stroke-nova-gold/60"
          strokeWidth="1.5"
        />
        <circle
          cx="24"
          cy="24"
          r="15"
          className="stroke-nova-blue-light/50"
          strokeWidth="1"
          strokeDasharray="2.5 3"
        />
        <ellipse
          cx="24"
          cy="24"
          rx="16"
          ry="6.5"
          transform="rotate(-32 24 24)"
          className="stroke-nova-gold/75"
          strokeWidth="1.2"
        />
        <path
          d="M24 9L26.9 21.1L39 24L26.9 26.9L24 39L21.1 26.9L9 24L21.1 21.1L24 9Z"
          className="fill-nova-gold"
        />
        <circle cx="24" cy="24" r="3" className="fill-nova-navy" />
      </svg>

      <div className="flex flex-col leading-none">
        <span className="font-serif text-xl font-bold tracking-[0.14em] text-nova-navy dark:text-nova-white">
          NOVA
        </span>
        {showSubtitle && (
          <span className="mt-1 text-[10px] font-medium uppercase tracking-[0.18em] text-nova-blue dark:text-nova-gold-soft">
            Science &amp; Olympiad Society
          </span>
        )}
      </div>
    </div>
  );
}
