"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  Download,
  Globe,
  Mail,
  MessageCircle,
  Phone,
  Printer,
} from "lucide-react";
import { LocaleFlag } from "@/components/icons/FlagIcons";
import { useLanguage } from "@/context/LanguageContext";
import { portfolioData } from "@/data/portfolio";
import {
  getResumePdfFilename,
  getResumePdfHref,
  resumeTranslations,
} from "@/data/resumeTranslations";
import {
  calculateAge,
  LOCALE_OPTIONS,
  type Locale,
} from "@/data/translations";

function parseLocale(val: string | null): Locale | null {
  if (val === "th" || val === "en" || val === "zh") return val;
  return null;
}

// 210mm x 297mm at 96 CSS DPI
const A4_WIDTH_PX = 793.7;
const A4_HEIGHT_PX = 1122.5;

export function ResumeSheet() {
  const searchParams = useSearchParams();
  const urlLocale = parseLocale(searchParams.get("lang"));
  const { locale: ctxLocale, setLocale } = useLanguage();
  const [overrideLocale, setOverrideLocale] = useState<Locale | null>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const [sheetScale, setSheetScale] = useState(1);

  useEffect(() => {
    const el = frameRef.current;
    if (!el) return;
    const updateScale = () => {
      const available = el.clientWidth;
      if (available > 0) {
        setSheetScale(available < A4_WIDTH_PX ? available / A4_WIDTH_PX : 1);
      }
    };
    updateScale();
    const ro = new ResizeObserver(updateScale);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const activeLocale: Locale = overrideLocale ?? urlLocale ?? ctxLocale;
  const r = resumeTranslations[activeLocale];
  const { profile } = portfolioData;
  const age = calculateAge();

  const handleSwitchLocale = (next: Locale) => {
    setOverrideLocale(next);
    setLocale(next);
  };

  return (
    <div className="min-h-screen bg-slate-200/85 px-3 py-4 sm:px-4 sm:py-6 print:min-h-0 print:bg-white print:p-0">
      {/* Top Interactive Toolbar (Hidden when printing/exporting PDF) */}
      <div className="no-print mx-auto mb-3.5 flex w-full max-w-[210mm] flex-wrap items-center justify-between gap-2 rounded-2xl border border-slate-200 bg-white/95 px-3 py-2.5 shadow-sm backdrop-blur-md sm:mb-4 sm:gap-3 sm:px-4">
        <Link
          href="/"
          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors active:scale-95 hover:bg-blue-50 hover:text-blue-950"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>{r.toolbarBack}</span>
        </Link>

        {/* 3-Language Switcher */}
        <div className="inline-flex items-center rounded-xl border border-slate-200 bg-slate-100 p-0.5">
          {LOCALE_OPTIONS.map((opt) => {
            const on = activeLocale === opt.code;
            return (
              <button
                key={opt.code}
                type="button"
                onClick={() => handleSwitchLocale(opt.code)}
                className={`inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold transition-all ${
                  on
                    ? "bg-executive-gradient text-white shadow-2xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <LocaleFlag
                  locale={opt.code}
                  className="h-3 w-4 shrink-0 rounded-[2px]"
                />
                <span>{opt.label}</span>
              </button>
            );
          })}
        </div>

        {/* Download Static PDF + Print Controls */}
        <div className="grid w-full grid-cols-2 gap-2 sm:flex sm:w-auto sm:items-center">
          <a
            href={getResumePdfHref(activeLocale)}
            download={getResumePdfFilename(activeLocale)}
            className="bg-executive-gradient inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-semibold text-white shadow-sm transition-opacity active:scale-95 sm:min-h-0 hover:opacity-95"
          >
            <Download className="h-3.5 w-3.5" />
            <span>{r.toolbarDownload}</span>
          </a>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex min-h-[40px] cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 active:scale-95 sm:min-h-0 hover:bg-slate-50"
          >
            <Printer className="h-3.5 w-3.5 text-blue-900" />
            <span>{r.toolbarPrint}</span>
          </button>
        </div>
      </div>

      {/* Responsive Screen-Scale Wrapper (Exact 1:1 210mm x 297mm on Print) */}
      <div
        ref={frameRef}
        className="mx-auto w-full max-w-[210mm] overflow-hidden rounded-lg shadow-2xl sm:rounded-none print:!h-[297mm] print:!w-[210mm] print:!max-w-none print:overflow-visible print:rounded-none print:shadow-none"
        style={{
          height: sheetScale < 1 ? `${A4_HEIGHT_PX * sheetScale}px` : "297mm",
        }}
      >
        {/* Exact Single-Page A4 Executive Navy Resume Sheet (210mm x 297mm) */}
        <article
          style={{
            transform: sheetScale < 1 ? `scale(${sheetScale})` : undefined,
            transformOrigin: "top left",
          }}
          className="flex h-[297mm] w-[210mm] flex-col overflow-hidden bg-white text-slate-800 print:!h-[297mm] print:!w-[210mm] print:!transform-none"
        >
        {/* Top Executive Navy Header Banner */}
        <header className="bg-executive-panel flex items-center justify-between gap-5 px-[9mm] py-[6mm] text-white">
          <div className="flex min-w-0 items-center gap-4">
            <div className="relative h-[20mm] w-[20mm] shrink-0 overflow-hidden rounded-xl border-2 border-white/25 bg-slate-200 shadow-md">
              <Image
                src={profile.avatarSrc}
                alt={r.fullName}
                fill
                sizes="80px"
                preload={true}
                unoptimized
                className="object-cover object-center"
              />
            </div>
            <div className="min-w-0">
              <h1 className="text-[20px] font-bold leading-tight tracking-tight text-white">
                {r.fullName}
              </h1>
              <p className="mt-0.5 text-[11px] font-medium text-blue-200">
                {r.secondaryName}
              </p>
              <p className="mt-1 text-[10.5px] font-semibold tracking-wide text-sky-200">
                {r.roleLine}
              </p>
            </div>
          </div>

          <div className="shrink-0 space-y-0.5 text-right text-[9.5px] leading-[1.35] text-slate-200">
            <a
              href={profile.phoneHref}
              className="flex items-center justify-end gap-1.5 font-semibold text-white hover:underline"
            >
              <span>{profile.phoneDisplay}</span>
              <Phone className="h-3 w-3 text-sky-300" />
            </a>
            <a
              href={profile.emailHref}
              className="flex items-center justify-end gap-1.5 hover:underline"
            >
              <span>{profile.email}</span>
              <Mail className="h-3 w-3 text-sky-300" />
            </a>
            <a
              href={profile.lineHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-end gap-1.5 hover:underline"
            >
              <span>LINE: line.me/ti/p/htYYhK-o1q</span>
              <MessageCircle className="h-3 w-3 text-emerald-300" />
            </a>
            <div className="flex items-center justify-end gap-1.5">
              <span>WeChat: {profile.wechatId}</span>
              <MessageCircle className="h-3 w-3 text-emerald-300" />
            </div>
            <a
              href={`https://${r.portfolioUrl}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-end gap-1.5 text-sky-200 hover:underline"
            >
              <span>{r.portfolioUrl}</span>
              <Globe className="h-3 w-3 text-sky-300" />
            </a>
          </div>
        </header>

        {/* Main 2-Column A4 Body */}
        <div className="grid flex-1 grid-cols-[67mm_1fr] overflow-hidden">
          {/* Left Executive Sidebar */}
          <aside className="flex flex-col justify-between border-r border-slate-200/90 bg-slate-50/90 px-[6mm] py-[5mm]">
            {/* 1. Personal Info */}
            <section>
              <h2 className="border-b border-blue-900/20 pb-1 text-[11px] font-bold tracking-wider text-blue-950 uppercase">
                {r.personalTitle}
              </h2>
              <dl className="mt-2 space-y-1 text-[10px]">
                <div className="flex justify-between gap-2">
                  <dt className="text-slate-500">{r.birthLabel}</dt>
                  <dd className="font-semibold text-slate-900">{r.birthValue}</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-slate-500">{r.ageLabel}</dt>
                  <dd className="font-semibold text-slate-900">
                    {age} {r.ageUnit}
                  </dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-slate-500">{r.maritalLabel}</dt>
                  <dd className="font-semibold text-slate-900">
                    {r.maritalValue} ({r.childrenLabel}: {r.childrenValue})
                  </dd>
                </div>
              </dl>
            </section>

            {/* 2. Education */}
            <section className="mt-3">
              <h2 className="border-b border-blue-900/20 pb-1 text-[11px] font-bold tracking-wider text-blue-950 uppercase">
                {r.educationTitle}
              </h2>
              <div className="mt-2 space-y-2">
                {r.education.map((edu) => (
                  <div key={`${edu.period}-${edu.degree}`} className="text-[10px]">
                    <div className="font-mono text-[9.5px] font-bold text-blue-900">
                      {edu.period}
                    </div>
                    <div className="font-bold leading-snug text-slate-900">
                      {edu.degree}
                    </div>
                    <div className="text-[9.5px] leading-snug text-slate-600">
                      {edu.school}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* 3. Core Skills */}
            <section className="mt-3">
              <h2 className="border-b border-blue-900/20 pb-1 text-[11px] font-bold tracking-wider text-blue-950 uppercase">
                {r.skillsTitle}
              </h2>
              <div className="mt-2 space-y-1.5">
                {r.skills.map((sk) => (
                  <div key={sk.name}>
                    <div className="flex justify-between text-[9.5px]">
                      <span className="font-semibold text-slate-800">
                        {sk.name}
                      </span>
                      <span className="font-mono font-bold text-blue-950">
                        {sk.score}%
                      </span>
                    </div>
                    <div className="mt-0.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-200">
                      <div
                        style={{ width: `${sk.score}%` }}
                        className="bg-executive-gradient h-full rounded-full"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* 4. Software & Tools */}
            <section className="mt-3">
              <h2 className="border-b border-blue-900/20 pb-1 text-[11px] font-bold tracking-wider text-blue-950 uppercase">
                {r.toolsTitle}
              </h2>
              <div className="mt-2 space-y-1.5 text-[9.5px] leading-snug">
                {r.toolGroups.map((grp) => (
                  <div key={grp.label}>
                    <span className="font-bold text-blue-950">{grp.label}:</span>{" "}
                    <span className="text-slate-600">{grp.items}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* 5. Soft Skills */}
            <section className="mt-3">
              <h2 className="border-b border-blue-900/20 pb-1 text-[11px] font-bold tracking-wider text-blue-950 uppercase">
                {r.softSkillsTitle}
              </h2>
              <div className="mt-1.5 flex flex-wrap gap-1">
                {r.softSkills.map((sf) => (
                  <span
                    key={sf}
                    className="rounded border border-blue-900/15 bg-white px-1.5 py-0.5 text-[9px] font-semibold text-slate-700"
                  >
                    {sf}
                  </span>
                ))}
              </div>
            </section>
          </aside>

          {/* Right Main Experience Column */}
          <main className="flex flex-col justify-between bg-white px-[7mm] py-[5mm]">
            <div>
              {/* Executive Summary */}
              <section>
                <h2 className="border-b border-blue-900/20 pb-1 text-[11.5px] font-bold tracking-wider text-blue-950 uppercase">
                  {r.summaryTitle}
                </h2>
                <p className="mt-1.5 rounded-lg border-l-[3px] border-blue-900 bg-blue-50/45 px-2.5 py-1.5 text-[10px] leading-relaxed text-slate-700">
                  {r.summaryText}
                </p>
              </section>

              {/* Work Experience (All 6 Organizations) */}
              <section className="mt-2.5">
                <h2 className="border-b border-blue-900/20 pb-1 text-[11.5px] font-bold tracking-wider text-blue-950 uppercase">
                  {r.experienceTitle}
                </h2>

                <div className="mt-1.5 space-y-2">
                  {r.experiences.map((exp) => (
                    <div
                      key={`${exp.period}-${exp.company}`}
                      className="border-b border-slate-100 pb-1.5 last:border-b-0 last:pb-0"
                    >
                      <div className="flex items-baseline justify-between gap-2">
                        <h3 className="text-[10.8px] font-bold text-slate-900">
                          {exp.role}
                        </h3>
                        <span className="shrink-0 rounded bg-blue-50 px-1.5 py-0.5 font-mono text-[9.2px] font-bold text-blue-950">
                          {exp.period}
                        </span>
                      </div>
                      <div className="text-[9.8px] font-semibold text-blue-900">
                        {exp.company}
                      </div>
                      <ul className="mt-0.5 space-y-0.5 text-[9.5px] leading-[1.38] text-slate-600">
                        {exp.bullets.map((b) => (
                          <li key={b} className="flex items-start gap-1.5">
                            <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-blue-800" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            {/* Sales Data Analytical Edge Footer Box */}
            <section className="mt-2 rounded-lg border border-blue-900/15 bg-slate-900 px-3 py-2 text-white">
              <div className="text-[9.8px] font-bold tracking-wide text-sky-300 uppercase">
                {r.salesEdgeTitle}
              </div>
              <p className="mt-0.5 text-[9.3px] leading-snug text-slate-200">
                {r.salesEdgeText}
              </p>
            </section>
          </main>
        </div>
      </article>
      </div>
    </div>
  );
}
