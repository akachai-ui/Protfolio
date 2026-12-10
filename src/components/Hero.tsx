"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  Award,
  Baby,
  Cake,
  Calendar,
  Check,
  Copy,
  Download,
  ExternalLink,
  GraduationCap,
  Heart,
  Mail,
  Phone,
  X,
} from "lucide-react";
import { LineIcon } from "@/components/icons/LineIcon";
import { WeChatIcon } from "@/components/icons/WeChatIcon";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { TiltCard } from "@/components/ui/TiltCard";
import { portfolioData } from "@/data/portfolio";
import {
  getResumePdfFilename,
  getResumePdfHref,
  resumeTranslations,
} from "@/data/resumeTranslations";
import { calculateAge } from "@/data/translations";
import { useLanguage } from "@/context/LanguageContext";

export function Hero() {
  const [wechatOpen, setWechatOpen] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [activeEduIndex, setActiveEduIndex] = useState(0);
  const { profile } = portfolioData;
  const { locale, t } = useLanguage();
  const h = t.hero;
  const edu = t.education;
  const resumeLabel = resumeTranslations[locale].downloadButtonLabel;
  const currentAge = calculateAge();

  const higherItems = edu.items.filter((item) => !item.isFoundation);
  const foundationItems = edu.items.filter((item) => item.isFoundation);

  const progressPercent =
    higherItems.length > 1
      ? (activeEduIndex / (higherItems.length - 1)) * 100
      : 100;

  const copyText = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      setTimeout(() => {
        setCopiedKey((curr) => (curr === key ? null : curr));
      }, 1800);
    } catch {
      // Ignore clipboard errors in restricted contexts
    }
  };

  useEffect(() => {
    if (!wechatOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setWechatOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [wechatOpen]);

  return (
    <section
      id="portfolio"
      className="relative flex min-h-screen w-full flex-col justify-center px-4 pt-[76px] pb-6 sm:px-6 lg:px-8"
    >
      <div className="flex w-full flex-col gap-4 sm:gap-5">
        {/* Row 1: Full-Width Interactive Executive Bento Grid */}
        <div className="grid w-full grid-cols-1 items-stretch gap-4 sm:gap-5 lg:grid-cols-12">
          {/* Left Bento (4 cols): 3D Tilt Executive Navy Portrait Card */}
          <TiltCard
            maxTilt={3}
            className="bento-reveal bg-executive-panel flex flex-col justify-between rounded-3xl p-5 text-white shadow-xl sm:p-6 lg:col-span-4"
          >
            {/* Breathing Ambient Glow Orbs */}
            <div
              aria-hidden="true"
              className="animate-ambient-slow pointer-events-none absolute -top-20 -right-20 h-64 w-64 rounded-full bg-blue-500/20 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="animate-ambient-reverse pointer-events-none absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-sky-400/15 blur-3xl"
            />

            <div className="relative z-10 flex flex-1 flex-col justify-center">
              {/* Crisp 1:1 Square Frame matching original profile.jpeg proportions */}
              <div className="group relative mx-auto aspect-square w-full max-w-[270px] overflow-hidden rounded-2xl border-2 border-white/20 bg-slate-200 shadow-xl xl:max-w-[300px]">
                <Image
                  src={profile.avatarSrc}
                  alt={h.card.displayName}
                  fill
                  sizes="(max-width: 1024px) 280px, 300px"
                  preload={true}
                  className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>

              <div className="mt-4">
                <p className="text-xs font-semibold tracking-[0.18em] text-blue-200 uppercase">
                  {h.card.eyebrow}
                </p>
                <h2 className="mt-1 text-xl font-bold tracking-tight text-white sm:text-2xl">
                  {h.card.displayName}
                </h2>
                <p className="text-sm font-medium text-blue-200/90">
                  {h.card.englishName}
                </p>
                <p className="mt-0.5 text-xs text-slate-300">
                  {h.card.subtitle}
                </p>
              </div>
            </div>

            {/* Direct Contact with 1-Click Quick Copy inside Dark Bento */}
            <div className="relative z-10 mt-4 grid grid-cols-1 gap-2 border-t border-white/15 pt-3.5 text-xs text-slate-200 sm:grid-cols-2 lg:grid-cols-1">
              <div className="flex items-center justify-between gap-1 rounded-xl bg-white/6 px-3 py-2 transition-colors hover:bg-white/12">
                <a
                  href={profile.phoneHref}
                  className="flex min-w-0 items-center gap-2 hover:text-white"
                >
                  <Phone className="h-3.5 w-3.5 shrink-0 text-blue-300" />
                  <span className="truncate font-medium">
                    {profile.phoneDisplay}
                  </span>
                </a>
                <button
                  type="button"
                  onClick={() => copyText("phone", profile.phoneDisplay)}
                  aria-label="Copy phone number"
                  className="shrink-0 cursor-pointer rounded-md p-1 text-blue-200/80 transition-colors hover:bg-white/15 hover:text-white"
                >
                  {copiedKey === "phone" ? (
                    <Check className="h-3.5 w-3.5 text-emerald-300" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>

              <div className="flex items-center justify-between gap-1 rounded-xl bg-white/6 px-3 py-2 transition-colors hover:bg-white/12">
                <a
                  href={profile.emailHref}
                  className="flex min-w-0 items-center gap-2 hover:text-white"
                >
                  <Mail className="h-3.5 w-3.5 shrink-0 text-blue-300" />
                  <span className="truncate font-medium">{profile.email}</span>
                </a>
                <button
                  type="button"
                  onClick={() => copyText("email", profile.email)}
                  aria-label="Copy email address"
                  className="shrink-0 cursor-pointer rounded-md p-1 text-blue-200/80 transition-colors hover:bg-white/15 hover:text-white"
                >
                  {copiedKey === "email" ? (
                    <Check className="h-3.5 w-3.5 text-emerald-300" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>
            </div>
          </TiltCard>

          {/* Right Bento Stack (8 cols) */}
          <div className="flex flex-col gap-4 sm:gap-5 lg:col-span-8">
            {/* Top Main Spotlight Hero Card */}
            <SpotlightCard className="bento-reveal bento-delay-1 executive-card flex flex-1 flex-col justify-between rounded-3xl p-6 sm:p-7 lg:p-8">
              <div className="bg-executive-gradient absolute inset-x-0 top-0 z-10 h-1.5" />

              <div className="relative z-10">
                {/* Live Radar-Ping Status Pill */}
                <div className="inline-flex items-center gap-2 rounded-full border border-blue-900/15 bg-blue-50/90 px-3.5 py-1 text-xs font-medium text-blue-950">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-600" />
                  </span>
                  <span>{h.badge}</span>
                </div>

                <h1 className="text-executive-gradient mt-4 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
                  {h.title}
                </h1>

                <p className="mt-3 max-w-3xl text-sm font-semibold leading-relaxed text-blue-950 sm:text-lg">
                  {h.roleLine}
                </p>

                {/* Interactive Hover Focus Pills */}
                <div className="mt-4 flex flex-wrap gap-2">
                  {h.card.focusTags.map((tag) => (
                    <span
                      key={tag}
                      className="cursor-default rounded-full border border-blue-900/12 bg-blue-50/80 px-3.5 py-1 text-xs font-medium text-blue-900 transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-800/30 hover:bg-blue-100/80 hover:shadow-2xs"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* 4 Tactile Contact Action Buttons */}
              <div className="relative z-10 mt-6 border-t border-slate-200/80 pt-5">
                <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
                  <a
                    href={profile.phoneHref}
                    className="bg-executive-gradient btn-shimmer inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md active:translate-y-0"
                  >
                    <Phone className="h-4 w-4" />
                    <span>{h.actions.call}</span>
                  </a>

                  <a
                    href={profile.emailHref}
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-300/90 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-900/35 hover:bg-blue-50/50 hover:shadow-xs active:translate-y-0"
                  >
                    <Mail className="h-4 w-4 text-blue-900" />
                    <span>{h.actions.email}</span>
                  </a>

                  <a
                    href={profile.lineHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-[#06C755]/25 bg-[#06C755]/10 px-4 py-2.5 text-sm font-semibold text-emerald-950 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#06C755]/16 hover:shadow-xs active:translate-y-0"
                  >
                    <LineIcon className="h-5 w-5 shrink-0" />
                    <span>{h.actions.line}</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => setWechatOpen(true)}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#07C160]/25 bg-[#07C160]/10 px-4 py-2.5 text-sm font-semibold text-emerald-950 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#07C160]/16 hover:shadow-xs active:translate-y-0"
                  >
                    <WeChatIcon className="h-5 w-5 shrink-0" />
                    <span>{h.actions.wechat}</span>
                  </button>

                  <a
                    href={getResumePdfHref(locale)}
                    download={getResumePdfFilename(locale)}
                    className="inline-flex items-center gap-2 rounded-xl border border-blue-900/25 bg-blue-50/90 px-4 py-2.5 text-sm font-semibold text-blue-950 transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-900/45 hover:bg-blue-100/80 hover:shadow-xs active:translate-y-0"
                  >
                    <Download className="h-4 w-4 text-blue-900" />
                    <span>{resumeLabel}</span>
                  </a>
                </div>
              </div>
            </SpotlightCard>

            {/* 4 Spotlight Personal Detail Tiles */}
            <dl className="bento-reveal bento-delay-2 grid grid-cols-2 gap-3.5 sm:grid-cols-4 sm:gap-4">
              <SpotlightCard className="executive-card group flex items-center gap-3 rounded-2xl p-4">
                <div className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-900 ring-1 ring-blue-900/10 transition-transform duration-300 group-hover:scale-110">
                  <Calendar className="h-4 w-4" />
                </div>
                <div className="relative z-10 min-w-0">
                  <dt className="text-xs font-medium text-slate-500">
                    {h.details.birthDateLabel}
                  </dt>
                  <dd className="mt-0.5 truncate text-sm font-bold text-slate-900">
                    {h.details.birthDateValue}
                  </dd>
                </div>
              </SpotlightCard>

              <SpotlightCard className="executive-card group flex items-center gap-3 rounded-2xl p-4">
                <div className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-900 ring-1 ring-blue-900/10 transition-transform duration-300 group-hover:scale-110">
                  <Cake className="h-4 w-4" />
                </div>
                <div className="relative z-10 min-w-0">
                  <dt className="text-xs font-medium text-slate-500">
                    {h.details.ageLabel}
                  </dt>
                  <dd className="mt-0.5 text-sm font-bold text-slate-900">
                    {currentAge} {h.details.ageUnit}
                  </dd>
                </div>
              </SpotlightCard>

              <SpotlightCard className="executive-card group flex items-center gap-3 rounded-2xl p-4">
                <div className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-900 ring-1 ring-blue-900/10 transition-transform duration-300 group-hover:scale-110">
                  <Heart className="h-4 w-4" />
                </div>
                <div className="relative z-10 min-w-0">
                  <dt className="text-xs font-medium text-slate-500">
                    {h.details.maritalStatusLabel}
                  </dt>
                  <dd className="mt-0.5 text-sm font-bold text-slate-900">
                    {h.details.maritalStatusValue}
                  </dd>
                </div>
              </SpotlightCard>

              <SpotlightCard className="executive-card group flex items-center gap-3 rounded-2xl p-4">
                <div className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-900 ring-1 ring-blue-900/10 transition-transform duration-300 group-hover:scale-110">
                  <Baby className="h-4 w-4" />
                </div>
                <div className="relative z-10 min-w-0">
                  <dt className="text-xs font-medium text-slate-500">
                    {h.details.childrenLabel}
                  </dt>
                  <dd className="mt-0.5 text-sm font-bold text-slate-900">
                    {h.details.childrenValue}
                  </dd>
                </div>
              </SpotlightCard>
            </dl>
          </div>
        </div>

        {/* Row 2: Interactive Full-Width Education Timeline Bento Card */}
        <SpotlightCard
          id="education"
          className="bento-reveal bento-delay-3 executive-card scroll-mt-24 rounded-3xl p-5 sm:p-6"
        >
          {/* Education Header Row */}
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/80 pb-4">
            <div className="flex items-center gap-3">
              <div className="bg-executive-gradient flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-white shadow-xs">
                <GraduationCap className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-base font-bold text-slate-900 sm:text-lg">
                  {edu.title}
                </h2>
                <p className="text-xs text-slate-500">{edu.eyebrow}</p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-900 ring-1 ring-blue-900/15">
              <Award className="h-3.5 w-3.5" />
              <span>{edu.highestBadge}</span>
            </span>
          </div>

          {/* Tier 1: Interactive 3-Step Higher Education Timeline */}
          <div className="relative z-10 mt-5">
            {/* Interactive Animated Horizontal Connector Rail */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-3.5 right-[16.66%] left-[16.66%] hidden h-1 overflow-hidden rounded-full bg-slate-200/90 lg:block"
            >
              <div
                style={{ width: `${Math.max(12, progressPercent)}%` }}
                className="bg-executive-gradient h-full rounded-full transition-all duration-500 ease-out"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
              {higherItems.map((item, idx) => {
                const isActive = activeEduIndex === idx;
                return (
                  <div
                    key={`${item.period}-${item.level}`}
                    onMouseEnter={() => setActiveEduIndex(idx)}
                    onClick={() => setActiveEduIndex(idx)}
                    className="group flex cursor-pointer flex-col"
                  >
                    {/* Interactive Timeline Year Node */}
                    <div className="relative z-10 mb-3 flex items-center lg:justify-center">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-bold transition-all duration-300 ${
                          isActive
                            ? "bg-executive-gradient scale-105 text-white shadow-md"
                            : "border border-blue-900/20 bg-white text-blue-950 group-hover:border-blue-800/40"
                        }`}
                      >
                        <Calendar className="h-3 w-3" />
                        <span>{item.period}</span>
                      </span>
                    </div>

                    {/* Interactive Degree Card */}
                    <article
                      className={`flex flex-1 items-start gap-3.5 rounded-2xl border p-4 transition-all duration-300 ${
                        isActive
                          ? "-translate-y-1 border-blue-800/35 bg-white shadow-md ring-1 ring-blue-900/10"
                          : "border-slate-200/80 bg-slate-50/55 hover:border-blue-900/20 hover:bg-white"
                      }`}
                    >
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-slate-200/90 bg-white p-1 shadow-2xs transition-transform duration-300 group-hover:scale-105">
                        <Image
                          src={item.logoSrc}
                          alt={item.institution}
                          width={item.logoWidth}
                          height={item.logoHeight}
                          className="h-full w-full object-contain"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <h3 className="text-sm font-bold leading-snug text-slate-900">
                          {item.level}
                        </h3>
                        <p className="mt-0.5 text-xs font-medium text-slate-600">
                          {item.institution}
                        </p>
                        {item.major && (
                          <p className="mt-1.5 text-xs font-semibold text-blue-900">
                            {item.majorLabel}: {item.major}
                          </p>
                        )}
                      </div>
                    </article>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Tier 2: Compact Foundation Strip (ม.3 & ประถมศึกษา) */}
          {foundationItems.length > 0 && (
            <div className="relative z-10 mt-4 border-t border-slate-200/80 pt-4">
              <div className="flex flex-col gap-3 md:flex-row md:items-center">
                <span className="shrink-0 text-xs font-semibold tracking-wider text-slate-400 uppercase">
                  {edu.foundationLabel}
                </span>
                <div className="grid flex-1 grid-cols-1 gap-3 sm:grid-cols-2">
                  {foundationItems.map((item) => (
                    <article
                      key={`${item.period}-${item.level}`}
                      className="group flex items-center gap-3 rounded-xl border border-slate-200/75 bg-slate-50/60 px-3.5 py-2.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-900/25 hover:bg-white hover:shadow-xs"
                    >
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-slate-200/90 bg-white p-1 transition-transform duration-200 group-hover:scale-110">
                        <Image
                          src={item.logoSrc}
                          alt={item.institution}
                          width={item.logoWidth}
                          height={item.logoHeight}
                          className="h-full w-full object-contain"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <h3 className="truncate text-xs font-bold text-slate-800 sm:text-sm">
                            {item.level}
                          </h3>
                          <span className="shrink-0 rounded-full bg-white px-2 py-0.5 text-[11px] font-semibold text-slate-600 ring-1 ring-slate-200">
                            {item.period}
                          </span>
                        </div>
                        <p className="truncate text-xs text-slate-500">
                          {item.institution}
                        </p>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          )}
        </SpotlightCard>
      </div>

      {/* Floating Quick-Copy Toast Feedback */}
      {(copiedKey === "phone" || copiedKey === "email") && (
        <div
          role="status"
          aria-live="polite"
          className="animate-modal-pop fixed right-6 bottom-6 z-50 inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white shadow-lg ring-1 ring-white/15"
        >
          <Check className="h-4 w-4 text-emerald-400" />
          <span>{h.wechatModal.copied}</span>
        </div>
      )}

      {/* WeChat QR Code Modal */}
      {wechatOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="wechat-modal-title"
          onClick={() => setWechatOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="animate-modal-pop relative w-full max-w-sm overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
          >
            <div className="bg-executive-gradient h-1.5 w-full" />

            <div className="p-6 text-center">
              <button
                type="button"
                onClick={() => setWechatOpen(false)}
                aria-label={h.wechatModal.close}
                className="absolute top-4 right-4 inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="inline-flex items-center justify-center gap-2">
                <WeChatIcon className="h-6 w-6" />
                <h3
                  id="wechat-modal-title"
                  className="text-lg font-bold text-slate-900"
                >
                  {h.wechatModal.title}
                </h3>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                {h.wechatModal.subtitle}
              </p>

              <div className="mt-4 overflow-hidden rounded-xl border border-slate-200 bg-white p-2 shadow-2xs">
                <Image
                  src="/images/wechat-qr.jpg"
                  alt="WeChat QR Code - Akachai Habantan (Max)"
                  width={763}
                  height={1024}
                  className="mx-auto max-h-64 w-auto rounded-lg object-contain"
                />
              </div>

              <p className="mt-2.5 text-xs text-slate-500">
                {h.wechatModal.longPressHint}
              </p>

              <div className="mt-4 flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-left">
                <div className="min-w-0">
                  <span className="block text-[11px] font-medium text-slate-500">
                    {h.wechatModal.idLabel}
                  </span>
                  <span className="block truncate font-mono text-xs font-semibold text-slate-900">
                    {profile.wechatId}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => copyText("wechat", profile.wechatId)}
                  className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-blue-900 transition-colors hover:border-blue-900/30 hover:bg-blue-50"
                >
                  {copiedKey === "wechat" ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-600" />
                      <span className="text-emerald-700">
                        {h.wechatModal.copied}
                      </span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>{h.wechatModal.copyId}</span>
                    </>
                  )}
                </button>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
                <a
                  href="weixin://"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#07C160] px-4 py-2.5 text-xs font-semibold text-white shadow-sm transition-opacity hover:opacity-95"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span>{h.wechatModal.openApp}</span>
                </a>
                <a
                  href="/images/wechat-qr.jpg"
                  download="Akachai-WeChat-QR.jpg"
                  className="bg-executive-gradient btn-shimmer inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-semibold text-white shadow-sm transition-opacity hover:opacity-95"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>{h.wechatModal.download}</span>
                </a>
                <button
                  type="button"
                  onClick={() => setWechatOpen(false)}
                  className="inline-flex cursor-pointer items-center rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50"
                >
                  {h.wechatModal.close}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
