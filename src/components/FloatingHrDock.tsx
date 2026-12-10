"use client";

import { useState } from "react";
import { ChevronDown, FileDown, Phone, Sparkles } from "lucide-react";
import { LineIcon } from "@/components/icons/LineIcon";
import { useLanguage } from "@/context/LanguageContext";
import { portfolioData } from "@/data/portfolio";
import {
  getResumePdfFilename,
  getResumePdfHref,
} from "@/data/resumeTranslations";
import type { Locale } from "@/data/translations";

interface DockCopy {
  ariaLabel: string;
  tag: string;
  line: string;
  lineTitle: string;
  call: string;
  callTitle: string;
  pdf: string;
  pdfTitle: string;
  minimize: string;
  expand: string;
}

const DOCK_COPY: Record<Locale, DockCopy> = {
  th: {
    ariaLabel: "ปุ่มลัดสำหรับ HR: LINE โทร และดาวน์โหลด Resume PDF",
    tag: "สำหรับ HR",
    line: "LINE",
    lineTitle: "แชทผ่าน LINE ทันที",
    call: "โทร",
    callTitle: "โทร 092-479-7666",
    pdf: "โหลด PDF",
    pdfTitle: "ดาวน์โหลด Resume 1 หน้า (PDF ภาษาไทย)",
    minimize: "ย่อแถบทางลัด",
    expand: "LINE · โทร · PDF",
  },
  en: {
    ariaLabel: "HR Quick Actions: LINE, Call, and Download Resume PDF",
    tag: "For HR",
    line: "LINE",
    lineTitle: "Chat via LINE",
    call: "Call",
    callTitle: "Call 092-479-7666",
    pdf: "Resume PDF",
    pdfTitle: "Download 1-Page Resume PDF (English)",
    minimize: "Minimize quick bar",
    expand: "LINE · Call · PDF",
  },
  zh: {
    ariaLabel: "HR 快捷联系：LINE、致电与下载 PDF 简历",
    tag: "HR 快捷",
    line: "LINE",
    lineTitle: "通过 LINE 联系",
    call: "致电",
    callTitle: "致电 092-479-7666",
    pdf: "下载 PDF",
    pdfTitle: "下载一页式简历 PDF（中文）",
    minimize: "收起快捷栏",
    expand: "LINE · 致电 · PDF",
  },
};

export function FloatingHrDock() {
  const { locale } = useLanguage();
  const copy = DOCK_COPY[locale];
  const { profile } = portfolioData;
  const [minimized, setMinimized] = useState(false);

  if (minimized) {
    return (
      <div className="no-print fixed right-4 bottom-[max(0.85rem,env(safe-area-inset-bottom))] z-40 sm:right-5 sm:bottom-5">
        <button
          type="button"
          onClick={() => setMinimized(false)}
          aria-label={copy.expand}
          className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-full border border-white/20 bg-slate-900/95 px-4 py-2.5 text-xs font-bold text-white shadow-[0_12px_32px_rgba(15,23,42,0.34)] backdrop-blur-xl transition-all active:scale-95 hover:-translate-y-0.5 hover:bg-slate-800"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          <Sparkles className="h-3.5 w-3.5 text-sky-300" />
          <span>{copy.expand}</span>
        </button>
      </div>
    );
  }

  return (
    <aside
      aria-label={copy.ariaLabel}
      className="no-print fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-40 mx-auto max-w-md sm:inset-x-auto sm:right-5 sm:bottom-5 sm:mx-0 sm:max-w-none"
    >
      <div className="rounded-2xl border border-white/18 bg-slate-900/94 p-1.5 shadow-[0_16px_42px_rgba(15,23,42,0.38)] ring-1 ring-blue-950/20 backdrop-blur-xl">
        {/* Compact Header Strip on Desktop for Instant HR Clarity */}
        <div className="mb-1 hidden items-center justify-between px-2 pt-0.5 sm:flex">
          <div className="inline-flex items-center gap-1.5 text-[10.5px] font-semibold tracking-wide text-blue-100/90">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span>{copy.tag}</span>
          </div>
          <button
            type="button"
            onClick={() => setMinimized(true)}
            title={copy.minimize}
            aria-label={copy.minimize}
            className="inline-flex h-5 w-5 cursor-pointer items-center justify-center rounded-md text-slate-400 transition-colors hover:bg-white/10 hover:text-white"
          >
            <ChevronDown className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* 3 High-Contrast Action Buttons: LINE · Call · Resume PDF */}
        <div className="grid grid-cols-3 gap-1.5 sm:flex sm:items-center">
          {/* 1. LINE */}
          <a
            href={profile.lineHref}
            target="_blank"
            rel="noopener noreferrer"
            title={copy.lineTitle}
            className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-[#06C755] px-2.5 py-2 text-xs font-bold text-white shadow-sm transition-all duration-200 active:scale-[0.97] hover:-translate-y-0.5 hover:bg-[#05b54d] hover:shadow-md sm:min-h-0 sm:px-3.5 sm:py-2"
          >
            <LineIcon className="h-[18px] w-[18px] shrink-0 rounded-[5px] ring-1 ring-white/45" />
            <span className="whitespace-nowrap">{copy.line}</span>
          </a>

          {/* 2. Call */}
          <a
            href={profile.phoneHref}
            title={copy.callTitle}
            className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-white px-2.5 py-2 text-xs font-bold text-slate-900 shadow-sm transition-all duration-200 active:scale-[0.97] hover:-translate-y-0.5 hover:bg-blue-50 hover:shadow-md sm:min-h-0 sm:px-3.5 sm:py-2"
          >
            <Phone className="h-4 w-4 shrink-0 text-blue-900" />
            <span className="whitespace-nowrap">{copy.call}</span>
          </a>

          {/* 3. Download Resume PDF */}
          <a
            href={getResumePdfHref(locale)}
            download={getResumePdfFilename(locale)}
            title={copy.pdfTitle}
            className="btn-shimmer inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-blue-600 to-sky-500 px-2.5 py-2 text-xs font-bold text-white shadow-sm transition-all duration-200 active:scale-[0.97] hover:-translate-y-0.5 hover:from-blue-500 hover:to-sky-400 hover:shadow-md sm:min-h-0 sm:px-4 sm:py-2"
          >
            <FileDown className="h-4 w-4 shrink-0" />
            <span className="whitespace-nowrap">{copy.pdf}</span>
          </a>
        </div>
      </div>
    </aside>
  );
}
