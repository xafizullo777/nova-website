"use client";

import React from "react";
import Link from "next/link";

type ButtonVariant = "primary" | "secondary" | "gold" | "outline" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

interface BaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: React.ReactNode;
}

type ButtonAsButton = BaseProps &
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type ButtonAsLink = BaseProps & {
  href: string;
  onClick?: () => void;
  ariaLabel?: string;
};

export type ButtonProps = ButtonAsButton | ButtonAsLink;

const VARIANT_STYLES: Record<ButtonVariant, string> = {
  primary:
    "bg-nova-navy text-nova-white hover:bg-nova-blue dark:bg-nova-blue dark:hover:bg-nova-blue-light shadow-sm",
  secondary:
    "bg-nova-blue/10 text-nova-blue hover:bg-nova-blue/20 dark:bg-white/10 dark:text-nova-white dark:hover:bg-white/15",
  gold: "bg-nova-gold text-nova-navy hover:bg-nova-gold-soft font-semibold shadow-gold-glow",
  outline:
    "border border-nova-navy/20 dark:border-white/20 text-nova-navy dark:text-nova-white hover:border-nova-blue dark:hover:border-nova-gold hover:bg-nova-navy/[0.03] dark:hover:bg-white/5",
  ghost:
    "text-nova-navy/80 dark:text-nova-white/80 hover:text-nova-navy dark:hover:text-nova-white hover:bg-nova-navy/5 dark:hover:bg-white/10",
};

const SIZE_STYLES: Record<ButtonSize, string> = {
  sm: "px-3.5 py-2 text-xs rounded-lg gap-1.5",
  md: "px-5 py-2.5 text-sm rounded-xl gap-2",
  lg: "px-6 py-3.5 text-sm sm:text-base rounded-xl gap-2.5",
};

export function Button(props: ButtonProps) {
  const {
    variant = "primary",
    size = "md",
    className = "",
    children,
  } = props;

  const classes = `inline-flex items-center justify-center font-medium transition-all duration-200 nova-focus-ring disabled:opacity-50 disabled:cursor-not-allowed ${VARIANT_STYLES[variant]} ${SIZE_STYLES[size]} ${className}`;

  if (typeof props.href === "string") {
    return (
      <Link
        href={props.href}
        onClick={props.onClick}
        aria-label={props.ariaLabel}
        className={classes}
      >
        {children}
      </Link>
    );
  }

  const buttonProps: React.ButtonHTMLAttributes<HTMLButtonElement> = {
    ...props,
  };
  delete (buttonProps as Partial<BaseProps>).variant;
  delete (buttonProps as Partial<BaseProps>).size;
  delete (buttonProps as Partial<BaseProps>).className;
  delete (buttonProps as Partial<BaseProps>).children;
  delete (buttonProps as { href?: undefined }).href;

  return (
    <button type={props.type ?? "button"} className={classes} {...buttonProps}>
      {children}
    </button>
  );
}
