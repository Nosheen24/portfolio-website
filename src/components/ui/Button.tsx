"use client";

import Link from "next/link";
import { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "outline";

interface ButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: Variant;
  className?: string;
  external?: boolean;
  type?: "button" | "submit";
}

const variants: Record<Variant, string> = {
  primary: "btn-primary",
  outline: "btn-outline",
};

export function Button({
  children,
  href,
  onClick,
  variant = "primary",
  className,
  external,
  type = "button",
}: ButtonProps) {
  const classes = cn(variants[variant], className);

  if (href) {
    return (
      <Link
        href={href}
        className={classes}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {children}
      </Link>
    );
  }
  return (
    <button type={type} onClick={onClick} className={classes}>
      {children}
    </button>
  );
}
