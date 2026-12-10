import type { SVGProps } from "react";

export function WeChatIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      {...props}
    >
      <rect width="24" height="24" rx="5.5" fill="#07C160" />
      {/* Back larger bubble */}
      <path
        fill="#FFFFFF"
        d="M9.6 5.6C6.4 5.6 3.8 7.8 3.8 10.5c0 1.5.8 2.9 2.1 3.8l-.5 1.7 1.9-.9c.7.2 1.5.3 2.3.3.2 0 .4 0 .6-.1-.2-.5-.3-1-.3-1.6 0-2.6 2.4-4.7 5.4-4.7.2 0 .4 0 .6.1-.4-2-2.9-3.5-6.3-3.5Z"
      />
      {/* Front smaller bubble */}
      <path
        fill="#FFFFFF"
        d="M15.4 9.7c-2.6 0-4.8 1.8-4.8 4.1 0 2.2 2.1 4.1 4.8 4.1.6 0 1.2-.1 1.7-.3l1.5.8-.4-1.4c1.2-.8 2-1.9 2-3.2 0-2.3-2.2-4.1-4.8-4.1Z"
      />
      {/* Eyes on back bubble */}
      <circle cx="7.7" cy="9.4" r="0.8" fill="#07C160" />
      <circle cx="11.3" cy="9.4" r="0.8" fill="#07C160" />
      {/* Eyes on front bubble */}
      <circle cx="13.8" cy="13.1" r="0.65" fill="#07C160" />
      <circle cx="16.9" cy="13.1" r="0.65" fill="#07C160" />
    </svg>
  );
}
