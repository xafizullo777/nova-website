import React from "react";
import { Info } from "lucide-react";

interface SampleNoticeProps {
  message?: string;
  className?: string;
}

export function SampleNotice({
  message = "Ushbu bo‘limdagi kartalar va sanalar platforma tuzilmasini ko‘rsatish uchun «Namuna» sifatida joylashtirilgan. Rasmiy e'lonlar va haqiqiy ma'lumotlar keyingi bosqichda backend tizimi ulangach faollashadi.",
  className = "",
}: SampleNoticeProps) {
  return (
    <div
      role="note"
      className={`flex items-start gap-3 rounded-xl border border-nova-gold/35 bg-nova-gold/10 dark:bg-nova-gold/10 px-4 py-3 text-xs sm:text-sm text-nova-navy/85 dark:text-nova-white/85 ${className}`}
    >
      <Info className="h-4 w-4 shrink-0 mt-0.5 text-nova-gold-deep dark:text-nova-gold" />
      <p className="leading-relaxed">{message}</p>
    </div>
  );
}
