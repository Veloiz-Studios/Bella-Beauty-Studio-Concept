import React from "react";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "demo" | "neutral" | "accent";
  className?: string;
}

export function Badge({ children, variant = "demo", className = "" }: BadgeProps) {
  const baseStyles =
    "inline-flex items-center px-2.5 py-1 text-[10px] sm:text-[11px] font-sans font-medium uppercase tracking-wider rounded-sm transition-colors max-w-full whitespace-normal break-words text-left leading-relaxed";

  const variantStyles = {
    demo: "bg-beige/70 text-espresso/80 border border-taupe/40",
    neutral: "bg-ivory text-espresso border border-beige",
    accent: "bg-rose/20 text-espresso border border-rose/40",
  };

  return (
    <span className={`${baseStyles} ${variantStyles[variant]} ${className}`}>
      {children}
    </span>
  );
}
