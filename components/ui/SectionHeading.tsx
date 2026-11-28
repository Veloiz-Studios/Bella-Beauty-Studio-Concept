import React from "react";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
  titleAs?: "h1" | "h2" | "h3";
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  className = "",
  titleAs = "h2",
}: SectionHeadingProps) {
  const isCenter = align === "center";
  const HeadingTag = titleAs;

  return (
    <div
      className={`max-w-2xl ${
        isCenter ? "mx-auto text-center" : "text-left"
      } ${className}`}
    >
      {eyebrow && (
        <span className="inline-block text-xs uppercase tracking-ultra font-sans text-taupe-dark mb-3">
          {eyebrow}
        </span>
      )}
      <HeadingTag className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal leading-tightest text-espresso tracking-tight">
        {title}
      </HeadingTag>
      {subtitle && (
        <p className="mt-4 text-base sm:text-lg text-espresso/80 font-sans font-normal leading-relaxed">
          {subtitle}
        </p>
      )}
      <div
        className={`w-12 h-[1px] bg-rose mt-5 ${
          isCenter ? "mx-auto" : "mr-auto"
        }`}
        aria-hidden="true"
      />
    </div>
  );
}
