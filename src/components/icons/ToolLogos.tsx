import { useId } from "react";

export type ToolId =
  | "excel"
  | "word"
  | "powerpoint"
  | "sheets"
  | "workspace"
  | "sap"
  | "express"
  | "erpcrm"
  | "html"
  | "css"
  | "javascript"
  | "typescript"
  | "react"
  | "nextjs"
  | "tailwind"
  | "bootstrap"
  | "firebase"
  | "supabase"
  | "github"
  | "vscode"
  | "vercel"
  | "canva"
  | "photoshop"
  | "illustrator"
  | "capcut"
  | "meta"
  | "lineoa"
  | "tiktok"
  | "chatgpt"
  | "gemini"
  | "antigravity";

interface ToolLogoProps {
  id: ToolId;
  className?: string;
}

export function ToolLogo({ id, className = "h-6 w-6" }: ToolLogoProps) {
  const uid = useId().replace(/:/g, "");

  switch (id) {
    /* ─── Office, Data & Corporate ERP ─────────────────────────────── */
    case "excel":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <rect x="9" y="3" width="20" height="26" rx="3" fill="#21A366" />
          <path d="M19 3h7a3 3 0 0 1 3 3v5H19V3z" fill="#33C481" />
          <path d="M19 18h10v8a3 3 0 0 1-3 3h-7V18z" fill="#107C41" />
          <rect x="3" y="8" width="15" height="16" rx="2.5" fill="#185C37" />
          <path
            d="M7.4 11.5h2.2l1.4 2.7 1.4-2.7h2.1l-2.3 4.4 2.4 4.6h-2.2l-1.5-2.9-1.5 2.9H7.2l2.4-4.6-2.2-4.4z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case "word":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <rect x="9" y="3" width="20" height="26" rx="3" fill="#2B7CD3" />
          <path d="M9 10h20v6H9z" fill="#185ABD" />
          <path d="M9 22h20v4a3 3 0 0 1-3 3H12a3 3 0 0 1-3-3v-4z" fill="#103F91" />
          <rect x="3" y="8" width="15" height="16" rx="2.5" fill="#185ABD" />
          <path
            d="M6.4 11.8h1.8l1.1 5.3 1.4-5.3h1.6l1.4 5.3 1.1-5.3h1.8l-1.9 8.4h-1.8l-1.4-5.2-1.4 5.2H8.3l-1.9-8.4z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case "powerpoint":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <circle cx="18.5" cy="16" r="11.5" fill="#D24726" />
          <path d="M18.5 4.5A11.5 11.5 0 0 1 30 16H18.5V4.5z" fill="#ED6C47" />
          <path d="M18.5 4.5A11.5 11.5 0 0 0 7 16h11.5V4.5z" fill="#F39A7E" />
          <rect x="3" y="8" width="15" height="16" rx="2.5" fill="#B73518" />
          <path
            d="M7.6 11.6h3.5c2 0 3.2 1.1 3.2 2.8 0 1.8-1.2 2.9-3.2 2.9H9.5v3.1H7.6v-8.8zm1.9 4.1h1.4c.9 0 1.4-.4 1.4-1.3 0-.8-.5-1.2-1.4-1.2H9.5v2.5z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case "sheets":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <path
            d="M7 3h12l7 7v19a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"
            fill="#0F9D58"
          />
          <path d="M19 3l7 7h-5a2 2 0 0 1-2-2V3z" fill="#87CEAC" />
          <rect x="9.5" y="14.5" width="12.5" height="9.5" rx="1" fill="none" stroke="#FFFFFF" strokeWidth="1.6" />
          <line x1="9.5" y1="18.5" x2="22" y2="18.5" stroke="#FFFFFF" strokeWidth="1.4" />
          <line x1="14.5" y1="14.5" x2="14.5" y2="24" stroke="#FFFFFF" strokeWidth="1.4" />
        </svg>
      );

    case "workspace":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <path
            d="M27.5 16.3c0-.9-.1-1.7-.2-2.5H16v4.8h6.5c-.3 1.5-1.1 2.8-2.4 3.6v3h3.9c2.3-2.1 3.5-5.2 3.5-8.9z"
            fill="#4285F4"
          />
          <path
            d="M16 28c3.2 0 6-1.1 8-2.9l-3.9-3c-1.1.7-2.5 1.2-4.1 1.2-3.2 0-5.8-2.1-6.8-5H5.2v3.1C7.2 25.3 11.3 28 16 28z"
            fill="#34A853"
          />
          <path
            d="M9.2 18.3c-.2-.7-.4-1.5-.4-2.3s.1-1.6.4-2.3v-3.1H5.2C4.4 12.2 4 14.1 4 16s.4 3.8 1.2 5.4l4-3.1z"
            fill="#FBBC05"
          />
          <path
            d="M16 8.7c1.8 0 3.3.6 4.6 1.8l3.4-3.4C22 5.2 19.2 4 16 4 11.3 4 7.2 6.7 5.2 10.6l4 3.1c1-2.9 3.6-5 6.8-5z"
            fill="#EA4335"
          />
        </svg>
      );

    case "sap":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <defs>
            <linearGradient id={`sap-${uid}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0FAAFF" />
              <stop offset="100%" stopColor="#0066CC" />
            </linearGradient>
          </defs>
          <path d="M2 8h28L20 24H2V8z" fill={`url(#sap-${uid})`} rx="2" />
          <text
            x="4.5"
            y="19.5"
            fill="#FFFFFF"
            fontSize="9.5"
            fontWeight="800"
            fontFamily="system-ui, sans-serif"
            letterSpacing="0.3"
          >
            SAP
          </text>
        </svg>
      );

    case "express":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <rect x="2.5" y="4" width="27" height="24" rx="5" fill="#0F766E" />
          <rect x="2.5" y="4" width="27" height="7" rx="4" fill="#14B8A6" />
          <text
            x="16"
            y="22"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="11.5"
            fontWeight="800"
            fontFamily="system-ui, sans-serif"
          >
            EXP
          </text>
        </svg>
      );

    case "erpcrm":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <rect x="2.5" y="3.5" width="27" height="25" rx="6" fill="#1E3A8A" />
          <circle cx="16" cy="11" r="3" fill="#93C5FD" />
          <circle cx="9.5" cy="21" r="2.7" fill="#60A5FA" />
          <circle cx="22.5" cy="21" r="2.7" fill="#60A5FA" />
          <path
            d="M14.2 13.5l-3.4 5.2M17.8 13.5l3.4 5.2M12.2 21h7.6"
            stroke="#FFFFFF"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </svg>
      );

    /* ─── Programming, Web & Database ──────────────────────────────── */
    case "html":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <path d="M5 4l2 21.5L16 28l9-2.5L27 4H5z" fill="#E34F26" />
          <path d="M16 6v20l7.3-2 1.7-18H16z" fill="#EF652A" />
          <path
            d="M16 11.5h-4.7l.3 3.2H16v2.7h-4.1l.3 3 3.8 1 3.8-1 .4-4.5H16v-2.7h6.6l.5-4.7H9l.9 9.7h7.7l-.2 2.4-1.4.4-1.4-.4-.1-1.2h-2.8l.3 3.3 4 1.1 4-1.1.7-7.7H12l-.2-2.2h8.9l.2-2.7H16z"
            fill="#FFFFFF"
            opacity="0.96"
          />
        </svg>
      );

    case "css":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <path d="M5 4l2 21.5L16 28l9-2.5L27 4H5z" fill="#1572B6" />
          <path d="M16 6v20l7.3-2 1.7-18H16z" fill="#33A9DC" />
          <path
            d="M9.8 9.2h12.4l-.4 2.8h-9.3l.3 2.5h8.7l-.8 7.5L16 23.4l-4.7-1.4-.3-3.2h2.7l.2 1.4 2.1.6 2.2-.6.3-3H10.5l-.7-8z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case "javascript":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <rect x="3" y="3" width="26" height="26" rx="4.5" fill="#F7DF1E" />
          <text
            x="25.5"
            y="24.5"
            textAnchor="end"
            fill="#0F172A"
            fontSize="13.5"
            fontWeight="800"
            fontFamily="system-ui, sans-serif"
          >
            JS
          </text>
        </svg>
      );

    case "typescript":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <rect x="3" y="3" width="26" height="26" rx="4.5" fill="#3178C6" />
          <text
            x="25.5"
            y="24.5"
            textAnchor="end"
            fill="#FFFFFF"
            fontSize="13.5"
            fontWeight="800"
            fontFamily="system-ui, sans-serif"
          >
            TS
          </text>
        </svg>
      );

    case "react":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <circle cx="16" cy="16" r="2.6" fill="#0EA5E9" />
          <g fill="none" stroke="#0EA5E9" strokeWidth="1.6">
            <ellipse cx="16" cy="16" rx="12" ry="4.7" />
            <ellipse cx="16" cy="16" rx="12" ry="4.7" transform="rotate(60 16 16)" />
            <ellipse cx="16" cy="16" rx="12" ry="4.7" transform="rotate(120 16 16)" />
          </g>
        </svg>
      );

    case "nextjs":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <circle cx="16" cy="16" r="13" fill="#0F172A" />
          <path d="M11 22V10.5l10.6 13.8" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <line x1="21" y1="10.5" x2="21" y2="18.2" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );

    case "tailwind":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <path
            d="M16 9c-3.5 0-5.7 1.7-6.6 5.2 1.3-1.7 2.9-2.4 4.6-2 1 .2 1.7 1 2.5 1.8 1.3 1.3 2.8 2.8 6 2.8 3.5 0 5.7-1.7 6.6-5.2-1.3 1.7-2.9 2.4-4.6 2-1-.2-1.7-1-2.5-1.8C20.7 10.5 19.2 9 16 9zM9.5 16.8c-3.5 0-5.7 1.7-6.6 5.2 1.3-1.7 2.9-2.4 4.6-2 1 .2 1.7 1 2.5 1.8 1.3 1.3 2.8 2.8 6 2.8 3.5 0 5.7-1.7 6.6-5.2-1.3 1.7-2.9 2.4-4.6 2-1-.2-1.7-1-2.5-1.8-1.3-1.3-2.8-2.8-6-2.8z"
            fill="#06B6D4"
          />
        </svg>
      );

    case "bootstrap":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <rect x="3" y="4" width="26" height="24" rx="6" fill="#7952B3" />
          <text
            x="16"
            y="22"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="16"
            fontWeight="800"
            fontFamily="system-ui, sans-serif"
          >
            B
          </text>
        </svg>
      );

    case "firebase":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <path d="M7.5 23.5L11 6.5c.2-.9 1.3-1.1 1.8-.4l3.5 6.4-8.8 11z" fill="#FFA000" />
          <path d="M7.5 23.5l12.6-12.1c.6-.6 1.7-.2 1.8.6L24.5 24l-8.5 4.8-8.5-5.3z" fill="#FFCA28" />
          <path d="M7.5 23.5l7.2-13.7c.4-.8 1.5-.8 1.9 0l2.1 4L7.5 23.5z" fill="#F57C00" />
        </svg>
      );

    case "supabase":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <path
            d="M17.8 27.4c-.7.9-2.1.4-2.1-.7V17h10.8c1.1 0 1.7 1.3 1 2.2l-9.7 8.2z"
            fill="#3ECF8E"
          />
          <path
            d="M14.2 4.6c.7-.9 2.1-.4 2.1.7V15H5.5c-1.1 0-1.7-1.3-1-2.2l9.7-8.2z"
            fill="#249361"
          />
        </svg>
      );

    case "github":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M16 3.5C9.1 3.5 3.5 9.1 3.5 16c0 5.5 3.6 10.2 8.5 11.9.6.1.9-.3.9-.6v-2.2c-3.5.8-4.2-1.5-4.2-1.5-.6-1.4-1.4-1.8-1.4-1.8-1.1-.8.1-.8.1-.8 1.2.1 1.9 1.3 1.9 1.3 1.1 1.9 2.9 1.3 3.6 1 .1-.8.4-1.3.8-1.7-2.8-.3-5.7-1.4-5.7-6.2 0-1.4.5-2.5 1.3-3.4-.1-.3-.6-1.6.1-3.3 0 0 1.1-.3 3.4 1.3 1-.3 2.1-.4 3.1-.4s2.1.1 3.1.4c2.4-1.6 3.4-1.3 3.4-1.3.7 1.7.2 3 .1 3.3.8.9 1.3 2 1.3 3.4 0 4.8-2.9 5.9-5.7 6.2.4.4.8 1.1.8 2.3v3.4c0 .3.2.7.9.6 5-1.7 8.5-6.3 8.5-11.9C28.5 9.1 22.9 3.5 16 3.5z"
            fill="#181717"
          />
        </svg>
      );

    case "vscode":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <path d="M22.8 4.2l5 2.4v18.8l-5 2.4-10.3-9.3-5.7 4.4-2.5-1.3v-11l2.5-1.3 5.7 4.4L22.8 4.2z" fill="#007ACC" />
          <path d="M22.8 10.6L15.4 16l7.4 5.4V10.6z" fill="#FFFFFF" />
          <path d="M6.8 13.2L10.3 16l-3.5 2.8v-5.6z" fill="#FFFFFF" />
        </svg>
      );

    case "vercel":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <circle cx="16" cy="16" r="13" fill="#0F172A" />
          <path d="M16 9l7.8 13.2H8.2L16 9z" fill="#FFFFFF" />
        </svg>
      );

    /* ─── Graphic, Video & Digital Marketing ───────────────────────── */
    case "canva":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <defs>
            <linearGradient id={`canva-${uid}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#00C4CC" />
              <stop offset="55%" stopColor="#3B82F6" />
              <stop offset="100%" stopColor="#7D2AE8" />
            </linearGradient>
          </defs>
          <circle cx="16" cy="16" r="13" fill={`url(#canva-${uid})`} />
          <path
            d="M20.6 19.6c-1.1 1.4-2.8 2.4-4.8 2.4-3.2 0-5.4-2.3-5.4-5.9 0-3.8 2.5-6.6 5.9-6.6 2.1 0 3.7 1.1 3.7 2.6 0 1-.6 1.7-1.4 1.7-.7 0-1.1-.4-1.2-1-.1-.7-.5-1.1-1.3-1.1-1.6 0-3 1.7-3 4.3 0 2.3 1.2 3.7 3 3.7 1.4 0 2.4-.7 3.2-1.7l1.3 1.6z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case "photoshop":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <rect x="3" y="3" width="26" height="26" rx="5.5" fill="#001E36" />
          <text
            x="16"
            y="21.5"
            textAnchor="middle"
            fill="#31A8FF"
            fontSize="14"
            fontWeight="800"
            fontFamily="system-ui, sans-serif"
          >
            Ps
          </text>
        </svg>
      );

    case "illustrator":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <rect x="3" y="3" width="26" height="26" rx="5.5" fill="#330000" />
          <text
            x="16"
            y="21.5"
            textAnchor="middle"
            fill="#FF9A00"
            fontSize="14"
            fontWeight="800"
            fontFamily="system-ui, sans-serif"
          >
            Ai
          </text>
        </svg>
      );

    case "capcut":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <rect x="3" y="3" width="26" height="26" rx="6" fill="#0F172A" />
          <path
            d="M8.5 11.5l15 9M23.5 11.5l-15 9M8.5 11.5h5.5M8.5 20.5h5.5"
            stroke="#FFFFFF"
            strokeWidth="2.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "meta":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <defs>
            <linearGradient id={`meta-${uid}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0081FB" />
              <stop offset="100%" stopColor="#0064E0" />
            </linearGradient>
          </defs>
          <path
            d="M8.8 11c-2.6 0-4.8 3-4.8 6.4 0 2.5 1.4 4.1 3.4 4.1 2.2 0 4-2.1 6.3-5.8l2.3-3.6c2.2-3.4 4.3-5.1 7-5.1 3 0 5 2.7 5 6.4 0 3.7-2.1 6.6-5.2 6.6-2.5 0-4.4-1.7-6.8-5.3"
            fill="none"
            stroke={`url(#meta-${uid})`}
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M8.8 11c2.4 0 4.3 1.7 6.8 5.4l1.2 1.8c2.2 3.4 4.1 5 6 5"
            fill="none"
            stroke="#0081FB"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>
      );

    case "lineoa":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <rect x="2.5" y="2.5" width="27" height="27" rx="7" fill="#06C755" />
          <path
            d="M16 7.5c-5.4 0-9.7 3.5-9.7 7.9 0 3.9 3.4 7.1 8.1 7.8.3.1.7.2.8.5.1.3.1.8 0 1.1l-.3 1.5c-.1.4.2.7.6.5 3.1-1.3 8.1-4.6 9.8-7.7.6-1.1 1-2.4 1-3.7 0-4.4-4.4-7.9-10.3-7.9z"
            fill="#FFFFFF"
          />
          <text
            x="16"
            y="18.2"
            textAnchor="middle"
            fill="#06C755"
            fontSize="7.5"
            fontWeight="800"
            fontFamily="system-ui, sans-serif"
          >
            OA
          </text>
        </svg>
      );

    case "tiktok":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <rect x="3" y="3" width="26" height="26" rx="6.5" fill="#0F172A" />
          <path
            d="M17.8 9.2v9.9a3.4 3.4 0 1 1-2.6-3.3v2.5a1 1 0 1 0 .4.8V9.2h2.2c.3 1.7 1.6 3 3.4 3.2v2.2a5.8 5.8 0 0 1-3.4-1.2z"
            fill="#25F4EE"
            transform="translate(-1,-0.8)"
          />
          <path
            d="M17.8 9.2v9.9a3.4 3.4 0 1 1-2.6-3.3v2.5a1 1 0 1 0 .4.8V9.2h2.2c.3 1.7 1.6 3 3.4 3.2v2.2a5.8 5.8 0 0 1-3.4-1.2z"
            fill="#FE2C55"
            transform="translate(1,0.8)"
          />
          <path
            d="M17.8 9.2v9.9a3.4 3.4 0 1 1-2.6-3.3v2.5a1 1 0 1 0 .4.8V9.2h2.2c.3 1.7 1.6 3 3.4 3.2v2.2a5.8 5.8 0 0 1-3.4-1.2z"
            fill="#FFFFFF"
          />
        </svg>
      );

    /* ─── AI & Productivity Tools ──────────────────────────────────── */
    case "chatgpt":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <rect x="3" y="3" width="26" height="26" rx="6.5" fill="#10A37F" />
          <g fill="none" stroke="#FFFFFF" strokeWidth="1.7" strokeLinejoin="round">
            <circle cx="16" cy="11.6" r="4.2" />
            <circle cx="19.8" cy="13.8" r="4.2" />
            <circle cx="19.8" cy="18.2" r="4.2" />
            <circle cx="16" cy="20.4" r="4.2" />
            <circle cx="12.2" cy="18.2" r="4.2" />
            <circle cx="12.2" cy="13.8" r="4.2" />
          </g>
          <circle cx="16" cy="16" r="2.2" fill="#10A37F" />
        </svg>
      );

    case "gemini":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <defs>
            <linearGradient id={`gem-${uid}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#4285F4" />
              <stop offset="52%" stopColor="#9B72CB" />
              <stop offset="100%" stopColor="#D96570" />
            </linearGradient>
          </defs>
          <path
            d="M16 3.5c1.8 7.4 5.1 10.7 12.5 12.5-7.4 1.8-10.7 5.1-12.5 12.5-1.8-7.4-5.1-10.7-12.5-12.5C10.9 14.2 14.2 10.9 16 3.5z"
            fill={`url(#gem-${uid})`}
          />
        </svg>
      );

    case "antigravity":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <defs>
            <linearGradient id={`agy-${uid}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0F172A" />
              <stop offset="55%" stopColor="#1E3A8A" />
              <stop offset="100%" stopColor="#3B82F6" />
            </linearGradient>
          </defs>
          <rect x="2.5" y="2.5" width="27" height="27" rx="7" fill={`url(#agy-${uid})`} />
          <path
            d="M10 22.5L16 8.5l6 14"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <ellipse
            cx="16"
            cy="18.2"
            rx="8.5"
            ry="2.6"
            transform="rotate(-14 16 18.2)"
            fill="none"
            stroke="#7DD3FC"
            strokeWidth="1.6"
          />
        </svg>
      );
  }
}
