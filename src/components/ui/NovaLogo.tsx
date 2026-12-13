import React from "react";
import Image from "next/image";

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
  const iconSize = size === "sm" ? 34 : size === "lg" ? 48 : 40;

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <div
        style={{ width: iconSize, height: iconSize }}
        className="relative shrink-0 overflow-hidden rounded-xl border border-nova-gold/40 bg-[#0B1324] shadow-sm"
      >
        <Image
          src="/images/nova-logo.webp"
          alt="NOVA Logotipi"
          fill
          sizes="48px"
          className="object-cover"
          priority
        />
      </div>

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
