"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Briefcase,
  Building2,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Sparkles,
} from "lucide-react";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { useLanguage } from "@/context/LanguageContext";
import {
  COMPANY_LOGOS,
  experienceTranslations,
} from "@/data/experienceTranslations";

export function ExperienceSection() {
  const { locale } = useLanguage();
  const data = experienceTranslations[locale];
  const [selectedId, setSelectedId] = useState<string>(data.items[0].id);
  const [activeBannerIdx, setActiveBannerIdx] = useState(0);

  const activeIndex = Math.max(
    0,
    data.items.findIndex((item) => item.id === selectedId)
  );
  const current = data.items[activeIndex] ?? data.items[0];
  const currentLogo = COMPANY_LOGOS[current.id];

  const handleSelect = (id: string) => {
    setSelectedId(id);
    setActiveBannerIdx(0);
  };

  const handleStep = (delta: number) => {
    const nextIdx = (activeIndex + delta + data.items.length) % data.items.length;
    handleSelect(data.items[nextIdx].id);
  };

  return (
    <section
      id="experience"
      className="relative flex w-full flex-col justify-center border-t border-slate-200/80 px-3.5 py-10 sm:px-6 sm:py-14 lg:min-h-screen lg:px-8 lg:py-16"
    >
      <div className="flex w-full flex-col gap-4 sm:gap-5">
        {/* Section Header Bar */}
        <div className="flex flex-wrap items-end justify-between gap-3 sm:gap-4">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-blue-900/15 bg-blue-50/90 px-3 py-1 text-[11px] font-semibold tracking-wider text-blue-900 uppercase sm:px-3.5 sm:text-xs">
              <Briefcase className="h-3.5 w-3.5" />
              <span>{data.eyebrow}</span>
            </span>
            <h2 className="text-executive-gradient mt-2.5 text-2xl font-bold tracking-tight sm:mt-3 sm:text-4xl lg:text-5xl">
              {data.title}
            </h2>
            <p className="mt-1.5 max-w-2xl text-xs leading-relaxed text-slate-600 sm:mt-2 sm:text-base">
              {data.subtitle}
            </p>
          </div>

          <div className="flex w-full items-center justify-between gap-2 sm:w-auto sm:justify-start sm:gap-2.5">
            <span className="rounded-full border border-slate-200 bg-white/90 px-3 py-1.5 text-[11px] font-semibold text-slate-700 shadow-2xs sm:px-3.5 sm:text-xs">
              {data.rolesCountLabel}
            </span>
            <div className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white/90 p-1 shadow-2xs">
              <button
                type="button"
                onClick={() => handleStep(-1)}
                aria-label={data.prevAria}
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-slate-600 transition-colors active:scale-95 hover:bg-blue-50 hover:text-blue-900 sm:h-8 sm:w-8"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <span className="px-1.5 font-mono text-xs font-semibold text-slate-700">
                {activeIndex + 1}/{data.items.length}
              </span>
              <button
                type="button"
                onClick={() => handleStep(1)}
                aria-label={data.nextAria}
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-slate-600 transition-colors active:scale-95 hover:bg-blue-50 hover:text-blue-900 sm:h-8 sm:w-8"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Concise HR Executive Summary Card (10-Second Decision Overview) */}
        <SpotlightCard className="executive-card relative overflow-hidden rounded-2xl p-3.5 sm:p-5">
          <div
            aria-hidden="true"
            className="bg-executive-gradient absolute inset-y-0 left-0 z-10 w-1.5"
          />
          <div className="relative z-10 pl-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-2.5 py-0.5 text-[11px] font-bold text-blue-950 ring-1 ring-blue-900/15">
                <Sparkles className="h-3 w-3 text-blue-800" />
                <span>{data.hrSummaryBadge}</span>
              </span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-slate-700 sm:text-sm">
              {data.hrSummaryText}
            </p>
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {data.hrSummaryHighlights.map((tag) => (
                <span
                  key={tag}
                  className="rounded-lg border border-blue-900/12 bg-blue-50/65 px-2 py-0.5 text-[10.5px] font-semibold text-blue-950 sm:px-2.5 sm:py-1 sm:text-[11px]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </SpotlightCard>

        {/* Mobile Horizontal Snap-Scroll Company Strip (Instant Detail Feedback Without Scrolling) */}
        <div className="lg:hidden">
          <p className="mb-2 px-1 text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
            {data.selectHint}
          </p>
          <div
            role="tablist"
            aria-label={data.title}
            className="no-scrollbar -mx-3.5 flex snap-x snap-mandatory gap-2 overflow-x-auto px-3.5 pb-1"
          >
            {data.items.map((item) => {
              const isActive = item.id === current.id;
              const logo = COMPANY_LOGOS[item.id];
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleSelect(item.id)}
                  className={`flex min-w-[158px] max-w-[175px] shrink-0 snap-start cursor-pointer items-center gap-2.5 rounded-2xl border p-2.5 text-left transition-all duration-200 active:scale-[0.98] ${
                    isActive
                      ? "bg-executive-gradient border-transparent text-white shadow-md"
                      : "border-slate-200/90 bg-white/95 text-slate-800 shadow-2xs"
                  }`}
                >
                  {logo && (
                    <div
                      className={`flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-xl border bg-white ${
                        logo.fullBleed ? "p-0" : "p-1"
                      } ${isActive ? "border-white/30" : "border-slate-200/80"}`}
                    >
                      <Image
                        src={logo.src}
                        alt={item.company}
                        width={logo.width}
                        height={logo.height}
                        className={`h-full w-full ${
                          logo.fullBleed ? "object-cover" : "object-contain"
                        }`}
                      />
                    </div>
                  )}
                  <div className="min-w-0 flex-1">
                    <div
                      className={`font-mono text-[10px] font-bold ${
                        isActive ? "text-blue-200" : "text-blue-900"
                      }`}
                    >
                      {item.shortYear}
                    </div>
                    <div
                      className={`truncate text-xs font-bold leading-tight ${
                        isActive ? "text-white" : "text-slate-900"
                      }`}
                    >
                      {item.company}
                    </div>
                    <div
                      className={`truncate text-[10px] ${
                        isActive ? "text-blue-100/90" : "text-slate-500"
                      }`}
                    >
                      {item.category}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Full-Width 12-Column Interactive Master-Detail Bento Grid */}
        <div className="grid w-full grid-cols-1 items-stretch gap-5 lg:grid-cols-12">
          {/* Left Master Selector Rail (Desktop 4 cols) */}
          <SpotlightCard className="executive-card hidden flex-col justify-between rounded-3xl p-4 sm:p-5 lg:col-span-4 lg:flex">
            <div className="relative z-10">
              <p className="mb-3 px-2 text-xs font-semibold tracking-wider text-slate-500 uppercase">
                {data.selectHint}
              </p>

              <div
                role="tablist"
                aria-label={data.title}
                className="space-y-2"
              >
                {data.items.map((item) => {
                  const isActive = item.id === current.id;
                  const logo = COMPANY_LOGOS[item.id];
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => handleSelect(item.id)}
                      className={`group relative flex w-full cursor-pointer items-center gap-3 rounded-2xl border p-3 text-left transition-all duration-300 sm:p-3.5 ${
                        isActive
                          ? "bg-executive-gradient border-transparent text-white shadow-md"
                          : "border-slate-200/80 bg-slate-50/70 text-slate-800 hover:-translate-y-0.5 hover:border-blue-900/25 hover:bg-white hover:shadow-xs"
                      }`}
                    >
                      {/* Company Logo Emblem */}
                      {logo && (
                        <div
                          className={`flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl border bg-white shadow-2xs transition-transform duration-300 group-hover:scale-105 ${
                            logo.fullBleed ? "p-0" : "p-1.5"
                          } ${
                            isActive
                              ? "border-white/30"
                              : "border-slate-200/90"
                          }`}
                        >
                          <Image
                            src={logo.src}
                            alt={item.company}
                            width={logo.width}
                            height={logo.height}
                            className={`h-full w-full ${
                              logo.fullBleed
                                ? "object-cover"
                                : "object-contain"
                            }`}
                          />
                        </div>
                      )}

                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <span
                            className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                              isActive
                                ? "bg-white/15 text-blue-100"
                                : "bg-blue-50 text-blue-900"
                            }`}
                          >
                            {item.category}
                          </span>
                          <span
                            className={`ml-auto text-xs font-semibold ${
                              isActive ? "text-blue-200" : "text-slate-500"
                            }`}
                          >
                            {item.shortYear}
                          </span>
                        </div>

                        <h3
                          className={`mt-1.5 truncate text-sm font-bold ${
                            isActive ? "text-white" : "text-slate-900"
                          }`}
                        >
                          {item.role}
                        </h3>
                        <p
                          className={`mt-0.5 truncate text-xs ${
                            isActive ? "text-blue-100/90" : "text-slate-500"
                          }`}
                        >
                          {item.company}
                        </p>
                      </div>

                      <ChevronRight
                        className={`h-4 w-4 shrink-0 transition-transform duration-300 ${
                          isActive
                            ? "translate-x-0.5 text-white"
                            : "text-slate-300 group-hover:translate-x-0.5 group-hover:text-blue-800"
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </SpotlightCard>

          {/* Right Detail Bento Stage (8 cols) */}
          <SpotlightCard
            key={current.id}
            role="tabpanel"
            className="executive-card animate-modal-pop relative flex flex-col justify-between overflow-hidden rounded-2xl p-4 sm:rounded-3xl sm:p-7 lg:col-span-8 lg:p-8"
          >
            {/* Top Executive Accent Bar */}
            <div className="bg-executive-gradient absolute inset-x-0 top-0 z-10 h-1.5" />

            <div className="relative z-10 flex flex-1 flex-col justify-between gap-5 sm:gap-6">
              <div>
                {/* Top Meta Row */}
                <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-2.5 py-1 text-[11px] font-semibold text-blue-900 ring-1 ring-blue-900/15 sm:px-3 sm:text-xs">
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>{current.category}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-[11px] font-bold text-slate-700 sm:px-3.5 sm:text-xs">
                    <Calendar className="h-3.5 w-3.5 text-blue-800" />
                    <span>{current.period}</span>
                  </span>
                </div>

                {/* Role & Company Header with Logo */}
                <div className="mt-3.5 flex items-center gap-3 sm:mt-4 sm:flex-wrap sm:gap-4">
                  {currentLogo && (
                    <div
                      className={`flex h-12 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-slate-200/90 bg-white shadow-xs sm:h-14 sm:rounded-2xl ${
                        currentLogo.wide
                          ? "w-auto max-w-[120px] px-2.5 py-1.5 sm:max-w-[160px] sm:px-3 sm:py-2"
                          : currentLogo.fullBleed
                            ? "w-12 p-0 sm:w-14"
                            : "w-12 p-1.5 sm:w-14 sm:p-2"
                      }`}
                    >
                      <Image
                        src={currentLogo.src}
                        alt={current.company}
                        width={currentLogo.width}
                        height={currentLogo.height}
                        className={`h-full w-auto ${
                          currentLogo.fullBleed
                            ? "w-full object-cover"
                            : "object-contain"
                        }`}
                      />
                    </div>
                  )}
                  <div className="min-w-0 flex-1">
                    <h3 className="text-lg font-bold leading-snug tracking-tight text-slate-900 sm:text-3xl">
                      {current.role}
                    </h3>
                    <div className="mt-0.5 flex items-center gap-1.5 text-xs font-semibold text-blue-900 sm:mt-1 sm:gap-2 sm:text-base">
                      <Building2 className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
                      <span className="leading-snug">{current.company}</span>
                    </div>
                  </div>
                </div>

                <p className="mt-3 text-xs leading-relaxed text-slate-600 sm:text-sm">
                  {current.summary}
                </p>

                {/* Main Content Area: Highlights + Optional Side Portrait/Square Media */}
                <div
                  className={`mt-4 grid grid-cols-1 gap-4 sm:mt-6 sm:gap-6 ${
                    current.image && current.image.layout !== "landscape"
                      ? "md:grid-cols-12 md:items-start"
                      : ""
                  }`}
                >
                  <div
                    className={
                      current.image && current.image.layout !== "landscape"
                        ? "md:col-span-8"
                        : ""
                    }
                  >
                    <p className="mb-3 text-xs font-semibold tracking-wider text-slate-500 uppercase">
                      {data.responsibilitiesLabel}
                    </p>
                    <ul className="space-y-3">
                      {current.highlights.map((h) => (
                        <li
                          key={h.label}
                          className="flex items-start gap-3 rounded-2xl border border-slate-200/80 bg-slate-50/65 p-4 transition-colors hover:border-blue-900/20 hover:bg-white"
                        >
                          <span className="bg-executive-gradient mt-1.5 h-2 w-2 shrink-0 rounded-full" />
                          <div className="text-sm leading-relaxed text-slate-700">
                            <strong className="font-semibold text-slate-900">
                              {h.label}:
                            </strong>{" "}
                            {h.text}
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Side Portrait / Square Image (SWU / Major Cineplex) */}
                  {current.image && current.image.layout !== "landscape" && (
                    <figure className="md:col-span-4">
                      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 shadow-xs">
                        <Image
                          src={current.image.src}
                          alt={current.image.alt}
                          width={current.image.width}
                          height={current.image.height}
                          className={
                            current.image.layout === "portrait"
                              ? "mx-auto max-h-72 w-full object-cover"
                              : "mx-auto max-h-56 w-full object-cover"
                          }
                        />
                      </div>
                      {current.image.caption && (
                        <figcaption className="mt-2 text-xs leading-snug text-slate-500">
                          {current.image.caption}
                        </figcaption>
                      )}
                    </figure>
                  )}
                </div>

                {/* Focus Summary Tiles (Mr. Bur / Liackseng) */}
                {current.focusStats && current.focusStats.length > 0 && (
                  <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
                    {current.focusStats.map((stat) => (
                      <div
                        key={stat.label}
                        className="rounded-2xl border border-blue-900/12 bg-blue-50/45 p-4"
                      >
                        <div className="text-xs font-medium text-slate-500">
                          {stat.label}
                        </div>
                        <div className="mt-1 text-sm font-bold text-blue-950">
                          {stat.value}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Dual-Photo Company & Product Showcase (Liackseng Trading) */}
                {current.gallery && current.gallery.length > 0 && (
                  <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {current.gallery.map((photo) => (
                      <figure
                        key={photo.src}
                        className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xs"
                      >
                        <div className="relative h-44 w-full overflow-hidden bg-slate-100">
                          <Image
                            src={photo.src}
                            alt={photo.alt}
                            fill
                            sizes="(max-width: 640px) 100vw, 400px"
                            className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                          />
                        </div>
                        <figcaption className="border-t border-slate-100 px-3.5 py-2.5 text-xs font-medium text-slate-600">
                          {photo.caption}
                        </figcaption>
                      </figure>
                    ))}
                  </div>
                )}

                {/* Landscape Photo + Modern Trade Key Accounts Logos (Mahn Co., Ltd.) */}
                {current.image && current.image.layout === "landscape" && (
                  <div className="mt-5 grid grid-cols-1 gap-4 xl:grid-cols-12 xl:items-stretch">
                    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 xl:col-span-6">
                      <Image
                        src={current.image.src}
                        alt={current.image.alt}
                        width={current.image.width}
                        height={current.image.height}
                        className="h-full max-h-52 w-full object-cover"
                      />
                    </div>

                    {current.keyAccounts && current.keyAccounts.length > 0 && (
                      <div className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-slate-50/75 p-4 xl:col-span-6">
                        <p className="text-xs font-semibold text-slate-700">
                          {data.keyAccountsLabel}
                        </p>
                        <div className="mt-3 grid grid-cols-3 gap-2.5">
                          {current.keyAccounts.map((logo) => (
                            <div
                              key={logo.name}
                              className="flex h-14 items-center justify-center rounded-xl border border-slate-200/80 bg-white p-2 shadow-2xs transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-xs"
                              title={logo.name}
                            >
                              <Image
                                src={logo.src}
                                alt={logo.name}
                                width={logo.width}
                                height={logo.height}
                                className="max-h-9 w-auto object-contain"
                              />
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Interactive Panoramic Showcase (Ad On Co., Ltd.) */}
                {current.banners && current.banners.length > 0 && (
                  <div className="mt-5 space-y-3">
                    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 shadow-2xs">
                      <Image
                        src={current.banners[activeBannerIdx]?.src ?? current.banners[0].src}
                        alt={current.banners[activeBannerIdx]?.alt ?? current.banners[0].alt}
                        width={current.banners[activeBannerIdx]?.width ?? current.banners[0].width}
                        height={current.banners[activeBannerIdx]?.height ?? current.banners[0].height}
                        className="h-auto w-full object-cover"
                      />
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      {current.bannersCaption && (
                        <p className="text-xs text-slate-500">
                          {current.bannersCaption}
                        </p>
                      )}
                      <div className="flex items-center gap-1.5">
                        {current.banners.map((banner, idx) => (
                          <button
                            key={banner.src}
                            type="button"
                            onClick={() => setActiveBannerIdx(idx)}
                            className={`cursor-pointer rounded-lg px-2.5 py-1 text-xs font-semibold transition-all ${
                              activeBannerIdx === idx
                                ? "bg-executive-gradient text-white shadow-2xs"
                                : "border border-slate-200 bg-white text-slate-600 hover:border-blue-800/30"
                            }`}
                          >
                            #{idx + 1}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Bottom Skills Footer Strip */}
              <div className="border-t border-slate-200/80 pt-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="mr-1 text-xs font-semibold text-slate-500">
                    {data.skillsLabel}:
                  </span>
                  {current.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-blue-900/12 bg-blue-50/75 px-3 py-1 text-xs font-medium text-blue-900"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}
