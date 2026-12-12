"use client";

import React from "react";
import { SearchX } from "lucide-react";
import { Button } from "./Button";

interface EmptyStateProps {
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}

export function EmptyState({
  title,
  description,
  actionLabel,
  onAction,
}: EmptyStateProps) {
  return (
    <div className="nova-card flex flex-col items-center justify-center text-center px-6 py-12 sm:py-16">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-nova-blue/10 dark:bg-nova-gold/15 text-nova-blue dark:text-nova-gold mb-4">
        <SearchX className="h-7 w-7" />
      </div>
      <h3 className="font-serif text-xl font-bold text-nova-navy dark:text-nova-white">
        {title}
      </h3>
      <p className="mt-2 max-w-md text-sm text-nova-navy/70 dark:text-nova-white/70 leading-relaxed">
        {description}
      </p>
      {actionLabel && onAction && (
        <Button variant="outline" size="sm" onClick={onAction} className="mt-6">
          {actionLabel}
        </Button>
      )}
    </div>
  );
}
