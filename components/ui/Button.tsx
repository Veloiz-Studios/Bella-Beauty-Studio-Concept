import React from "react";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "link";
  size?: "sm" | "md" | "lg";
  href?: string;
  className?: string;
  children: React.ReactNode;
}

export function Button({
  variant = "primary",
  size = "md",
  href,
  className = "",
  children,
  ...props
}: ButtonProps) {
  const baseStyles =
    "inline-flex items-center justify-center font-sans uppercase font-medium tracking-ultra transition-all duration-250 ease-out focus-visible:outline-2 focus-visible:outline-espresso focus-visible:outline-offset-2 min-h-[44px] cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed select-none";

  const sizeStyles = {
    sm: "px-4 py-2 text-xs",
    md: "px-6 py-3 text-xs md:text-sm",
    lg: "px-8 py-4 text-sm tracking-widest",
  };

  const variantStyles = {
    primary:
      "bg-espresso text-ivory border border-espresso hover:bg-rose hover:text-espresso hover:border-rose shadow-sm active:scale-[0.99]",
    secondary:
      "bg-transparent text-espresso border border-espresso/70 hover:bg-espresso hover:text-ivory active:scale-[0.99]",
    outline:
      "bg-ivory/80 text-espresso border border-beige-dark hover:bg-beige hover:border-taupe active:scale-[0.99]",
    link:
      "bg-transparent text-espresso p-0 min-h-0 border-b border-espresso/40 hover:border-espresso font-normal tracking-wide",
  };

  const combinedClasses = `${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`;

  if (href) {
    return (
      <a href={href} className={combinedClasses}>
        {children}
      </a>
    );
  }

  return (
    <button className={combinedClasses} {...props}>
      {children}
    </button>
  );
}
