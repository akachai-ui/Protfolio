import type { SVGProps } from "react";

export function LineIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      {...props}
    >
      <rect width="24" height="24" rx="5.5" fill="#06C755" />
      <path
        fill="#FFFFFF"
        d="M19.8 11.1c0-3.5-3.5-6.3-7.8-6.3S4.2 7.6 4.2 11.1c0 3.1 2.8 5.7 6.5 6.2.3.1.6.2.7.5.1.2 0 .6 0 .8l-.1.7c0 .2-.2.8.7.4.9-.4 4.7-2.8 6.4-4.7 1.1-1.2 1.4-2.5 1.4-3.9Z"
      />
      <path
        d="M7.4 9.5v3h1.5M10.1 9.5v3M11.3 12.5v-3l2.1 3v-3M16.5 9.5h-1.8v3h1.8M14.7 11h1.5"
        stroke="#06C755"
        strokeWidth="0.95"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
