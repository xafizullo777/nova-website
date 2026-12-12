import React from "react";
import { Info } from "lucide-react";

interface SampleNoticeProps {
  message?: string;
  className?: string;
}

export function SampleNotice({
  message = "Items labeled «Sample» demonstrate the NOVA platform architecture. Official dates, results, and winners are never fabricated and will be published exclusively after backend integration.",
  className = "",
}: SampleNoticeProps) {
  return (
    <div
      role="note"
      className={`flex items-start gap-3 rounded-xl border border-nova-gold/35 bg-nova-gold/10 px-4 py-3 text-xs sm:text-sm text-nova-navy/85 dark:text-nova-white/85 ${className}`}
    >
      <Info className="h-4 w-4 shrink-0 mt-0.5 text-nova-gold-deep dark:text-nova-gold" />
      <p className="leading-relaxed">{message}</p>
    </div>
  );
}
