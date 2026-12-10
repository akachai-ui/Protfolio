import type { SVGProps } from "react";
import type { Locale } from "@/data/translations";

export function FlagTH(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 16" fill="none" aria-hidden="true" {...props}>
      <clipPath id="flag-th-clip">
        <rect width="24" height="16" rx="2.5" />
      </clipPath>
      <g clipPath="url(#flag-th-clip)">
        <rect width="24" height="16" fill="#A51931" />
        <rect y="2.67" width="24" height="10.66" fill="#F4F5F8" />
        <rect y="5.33" width="24" height="5.34" fill="#2D2A4A" />
      </g>
      <rect
        x="0.25"
        y="0.25"
        width="23.5"
        height="15.5"
        rx="2.25"
        stroke="rgba(15,23,42,0.14)"
        strokeWidth="0.5"
      />
    </svg>
  );
}

export function FlagEN(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 16" fill="none" aria-hidden="true" {...props}>
      <clipPath id="flag-en-clip">
        <rect width="24" height="16" rx="2.5" />
      </clipPath>
      <g clipPath="url(#flag-en-clip)">
        <rect width="24" height="16" fill="#012169" />
        <path
          d="M0 0L24 16M24 0L0 16"
          stroke="#FFFFFF"
          strokeWidth="3.2"
        />
        <path
          d="M0 0L24 16M24 0L0 16"
          stroke="#C8102E"
          strokeWidth="1.5"
        />
        <path d="M12 0V16M0 8H24" stroke="#FFFFFF" strokeWidth="5.2" />
        <path d="M12 0V16M0 8H24" stroke="#C8102E" strokeWidth="3" />
      </g>
      <rect
        x="0.25"
        y="0.25"
        width="23.5"
        height="15.5"
        rx="2.25"
        stroke="rgba(15,23,42,0.14)"
        strokeWidth="0.5"
      />
    </svg>
  );
}

export function FlagZH(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 16" fill="none" aria-hidden="true" {...props}>
      <clipPath id="flag-zh-clip">
        <rect width="24" height="16" rx="2.5" />
      </clipPath>
      <g clipPath="url(#flag-zh-clip)">
        <rect width="24" height="16" fill="#DE2910" />
        {/* Main Star */}
        <path
          d="M4.8 2.2L5.37 3.95H7.21L5.72 5.03L6.29 6.78L4.8 5.7L3.31 6.78L3.88 5.03L2.39 3.95H4.23L4.8 2.2Z"
          fill="#FFDE00"
        />
        {/* 4 Smaller Stars */}
        <circle cx="8.9" cy="2.1" r="0.6" fill="#FFDE00" />
        <circle cx="10.2" cy="3.5" r="0.6" fill="#FFDE00" />
        <circle cx="10.2" cy="5.5" r="0.6" fill="#FFDE00" />
        <circle cx="8.9" cy="6.9" r="0.6" fill="#FFDE00" />
      </g>
      <rect
        x="0.25"
        y="0.25"
        width="23.5"
        height="15.5"
        rx="2.25"
        stroke="rgba(15,23,42,0.14)"
        strokeWidth="0.5"
      />
    </svg>
  );
}

export function LocaleFlag({
  locale,
  className = "h-3.5 w-5 shrink-0",
}: {
  locale: Locale;
  className?: string;
}) {
  if (locale === "th") return <FlagTH className={className} />;
  if (locale === "en") return <FlagEN className={className} />;
  return <FlagZH className={className} />;
}
