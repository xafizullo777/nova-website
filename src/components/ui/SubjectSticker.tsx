import React from "react";
import { Atom, BookOpen, Code2, Award } from "lucide-react";
import type { SubjectSlug } from "@/types";

interface SubjectStickerProps {
  subject: SubjectSlug | "olympiad";
  size?: "sm" | "md" | "lg";
  className?: string;
}

const SIZE_MAP = {
  sm: "h-9 w-9 rounded-xl text-base",
  md: "h-11 w-11 rounded-2xl text-lg",
  lg: "h-14 w-14 rounded-2xl text-2xl",
};

const ICON_SIZE = {
  sm: "h-4 w-4",
  md: "h-5 w-5",
  lg: "h-7 w-7",
};

export function SubjectSticker({
  subject,
  size = "md",
  className = "",
}: SubjectStickerProps) {
  const styleClass =
    subject === "mathematics"
      ? "sticker-math"
      : subject === "physics"
      ? "sticker-physics"
      : subject === "english"
      ? "sticker-english"
      : subject === "programming"
      ? "sticker-programming"
      : "sticker-olympiad";

  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center text-white font-bold select-none ${SIZE_MAP[size]} ${styleClass} ${className}`}
      aria-hidden="true"
    >
      {subject === "mathematics" && (
        <span className="font-serif leading-none">π</span>
      )}
      {subject === "physics" && <Atom className={ICON_SIZE[size]} strokeWidth={2.2} />}
      {subject === "english" && (
        <BookOpen className={ICON_SIZE[size]} strokeWidth={2.2} />
      )}
      {subject === "programming" && (
        <Code2 className={ICON_SIZE[size]} strokeWidth={2.3} />
      )}
      {subject === "olympiad" && (
        <Award className={ICON_SIZE[size]} strokeWidth={2.2} />
      )}
    </span>
  );
}
