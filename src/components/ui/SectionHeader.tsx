import React from "react";

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  action?: React.ReactNode;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
  action,
}: SectionHeaderProps) {
  const isCentered = align === "center";

  return (
    <div
      className={`flex flex-col gap-4 ${
        isCentered
          ? "items-center text-center max-w-3xl mx-auto"
          : "sm:flex-row sm:items-end sm:justify-between"
      }`}
    >
      <div className={isCentered ? "space-y-3" : "max-w-2xl space-y-2.5"}>
        <div
          className={`inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-nova-blue dark:text-nova-gold ${
            isCentered ? "justify-center" : ""
          }`}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-nova-gold" />
          <span>{eyebrow}</span>
        </div>

        <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-nova-navy dark:text-nova-white">
          {title}
        </h2>

        {description && (
          <p className="text-sm sm:text-base leading-relaxed text-nova-navy/70 dark:text-nova-white/70">
            {description}
          </p>
        )}
      </div>

      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
