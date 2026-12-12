"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AlertTriangle, RotateCcw, Home } from "lucide-react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("NOVA runtime error:", error);
  }, [error]);

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-2xl flex-col items-center justify-center px-4 py-20 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-amber-500/30 bg-amber-500/10 text-amber-500">
        <AlertTriangle className="h-8 w-8" />
      </div>
      <p className="mt-6 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-nova-gold">
        Unexpected Error
      </p>
      <h1 className="mt-2 font-serif text-3xl font-bold text-nova-navy dark:text-nova-white">
        Something went wrong
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-nova-navy/70 dark:text-nova-white/70">
        An unexpected interface error occurred while rendering this section. You
        can safely retry or return to the NOVA homepage.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => reset()}
          className="inline-flex items-center gap-2 rounded-xl bg-nova-gold px-5 py-2.5 text-sm font-semibold text-nova-navy transition hover:bg-nova-gold-light"
        >
          <RotateCcw className="h-4 w-4" />
          Try Again
        </button>
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-xl border border-nova-navy/15 px-5 py-2.5 text-sm font-semibold text-nova-navy transition hover:border-nova-gold dark:border-white/15 dark:text-nova-white"
        >
          <Home className="h-4 w-4" />
          Home
        </Link>
      </div>
    </div>
  );
}
