"use client";

import { useState } from "react";
import { LayoutGrid, Play, Sparkles, Wrench } from "lucide-react";
import { ToolLogo, type ToolId } from "@/components/icons/ToolLogos";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { useLanguage } from "@/context/LanguageContext";
import {
  TOOLS_LIST,
  toolsTranslations,
  type ToolCategory,
  type ToolItem,
} from "@/data/toolsTranslations";

const ROW_1_TOOLS = TOOLS_LIST.filter((t) => t.row === 1);
const ROW_2_TOOLS = TOOLS_LIST.filter((t) => t.row === 2);

const CATEGORY_ORDER: ToolCategory[] = ["office", "dev", "media", "ai"];

export function ToolsMarqueeSection() {
  const { locale } = useLanguage();
  const copy = toolsTranslations[locale];

  const [viewMode, setViewMode] = useState<"marquee" | "grid">("marquee");
  const [selectedCategory, setSelectedCategory] = useState<"all" | ToolCategory>("all");
  const [activeToolId, setActiveToolId] = useState<ToolId>("excel");

  const activeTool: ToolItem =
    TOOLS_LIST.find((t) => t.id === activeToolId) ?? TOOLS_LIST[0];

  const filteredTools =
    selectedCategory === "all"
      ? TOOLS_LIST
      : TOOLS_LIST.filter((t) => t.category === selectedCategory);

  const renderToolChip = (
    tool: ToolItem,
    keyPrefix: string,
    isDuplicate = false
  ) => {
    const isActive = activeToolId === tool.id;
    return (
      <button
        key={`${keyPrefix}-${tool.id}`}
        type="button"
        tabIndex={isDuplicate ? -1 : undefined}
        onMouseEnter={() => setActiveToolId(tool.id)}
        onFocus={() => setActiveToolId(tool.id)}
        onClick={() => setActiveToolId(tool.id)}
        className={`group flex shrink-0 cursor-pointer items-center gap-2 rounded-xl border px-2.5 py-1.5 text-left transition-all duration-200 ${
          isActive
            ? "-translate-y-0.5 border-blue-800/40 bg-white shadow-sm ring-1 ring-blue-900/15"
            : "border-slate-200/90 bg-white/95 shadow-2xs hover:-translate-y-0.5 hover:border-blue-800/30 hover:bg-white hover:shadow-xs"
        }`}
      >
        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-slate-50/90 p-0.5 ring-1 ring-slate-200/70 transition-transform duration-200 group-hover:scale-105">
          <ToolLogo id={tool.id} className="h-5 w-5" />
        </span>
        <span className="flex items-center gap-1.5 leading-tight">
          <span className="whitespace-nowrap text-xs font-bold text-slate-800">
            {tool.name}
          </span>
          {tool.corporateUse && (
            <span className="rounded bg-blue-50 px-1.5 py-0.5 whitespace-nowrap text-[10px] font-semibold text-blue-800 ring-1 ring-blue-900/10">
              {copy.corporateTag}
            </span>
          )}
        </span>
      </button>
    );
  };

  return (
    <SpotlightCard
      id="tools"
      className="executive-card relative scroll-mt-24 overflow-hidden rounded-2xl p-3.5 sm:p-4"
    >
      {/* Top Executive Gradient Accent Line */}
      <div className="bg-executive-gradient absolute inset-x-0 top-0 z-10 h-1" />

      <div className="relative z-10 flex flex-col gap-2.5">
        {/* Compact Single-Row Dock Header */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="bg-executive-gradient flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-white shadow-2xs">
              <Wrench className="h-3.5 w-3.5" />
            </span>
            <h3 className="text-sm font-bold text-slate-900 sm:text-base">
              {copy.title}
            </h3>
            <span className="rounded-full border border-blue-900/15 bg-blue-50/90 px-2.5 py-0.5 text-[11px] font-semibold text-blue-900">
              {copy.countBadge}
            </span>
          </div>

          {/* Right View Mode Toggle (Marquee vs View All Grid for HR) */}
          <div
            role="group"
            aria-label="Tools display mode"
            className="inline-flex items-center rounded-lg border border-slate-200/90 bg-slate-100/90 p-0.5 shadow-2xs"
          >
            <button
              type="button"
              onClick={() => setViewMode("marquee")}
              className={`inline-flex cursor-pointer items-center gap-1 rounded-md px-2.5 py-1 text-[11px] font-semibold transition-all ${
                viewMode === "marquee"
                  ? "bg-executive-gradient text-white shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <Play className="h-3 w-3" />
              <span>{copy.viewMarquee}</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode("grid")}
              className={`inline-flex cursor-pointer items-center gap-1 rounded-md px-2.5 py-1 text-[11px] font-semibold transition-all ${
                viewMode === "grid"
                  ? "bg-executive-gradient text-white shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <LayoutGrid className="h-3 w-3" />
              <span>{copy.viewAllGrid}</span>
            </button>
          </div>
        </div>

        {/* Mode A: Dual-Row Smooth Infinite Marquee Dock (Default) */}
        {viewMode === "marquee" ? (
          <div className="space-y-2">
            {/* Row 1: Office, Data, Corporate ERP/SAP/Express & AI Tools */}
            <div>
              <span className="mb-1 block px-1 text-[11px] font-semibold tracking-wide text-slate-500">
                {copy.row1Label}
              </span>
              <div className="marquee-row marquee-fade-mask overflow-hidden py-0.5">
                <div className="marquee-track-left">
                  <div className="flex shrink-0 items-center gap-2 pr-2">
                    {ROW_1_TOOLS.map((tool) => renderToolChip(tool, "r1a"))}
                  </div>
                  <div
                    aria-hidden="true"
                    className="flex shrink-0 items-center gap-2 pr-2"
                  >
                    {ROW_1_TOOLS.map((tool) =>
                      renderToolChip(tool, "r1b", true)
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Row 2: Programming, Web & Database, Graphic, Video & Marketing */}
            <div>
              <span className="mb-1 block px-1 text-[11px] font-semibold tracking-wide text-slate-500">
                {copy.row2Label}
              </span>
              <div className="marquee-row marquee-fade-mask overflow-hidden py-0.5">
                <div className="marquee-track-right">
                  <div className="flex shrink-0 items-center gap-2 pr-2">
                    {ROW_2_TOOLS.map((tool) => renderToolChip(tool, "r2a"))}
                  </div>
                  <div
                    aria-hidden="true"
                    className="flex shrink-0 items-center gap-2 pr-2"
                  >
                    {ROW_2_TOOLS.map((tool) =>
                      renderToolChip(tool, "r2b", true)
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* Mode B: Static Filterable All-Tools Grid for HR Quick Scan */
          <div className="space-y-2.5">
            <div className="no-scrollbar -mx-1 flex flex-nowrap gap-1.5 overflow-x-auto px-1 pb-0.5 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0">
              <button
                type="button"
                onClick={() => setSelectedCategory("all")}
                className={`shrink-0 cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold transition-all active:scale-95 sm:px-2.5 sm:py-1 ${
                  selectedCategory === "all"
                    ? "bg-executive-gradient text-white shadow-xs"
                    : "border border-slate-200 bg-slate-50 text-slate-600 hover:border-blue-800/30 hover:bg-white"
                }`}
              >
                {copy.allFilter}
              </button>
              {CATEGORY_ORDER.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`shrink-0 cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold transition-all active:scale-95 sm:px-2.5 sm:py-1 ${
                    selectedCategory === cat
                      ? "bg-executive-gradient text-white shadow-xs"
                      : "border border-slate-200 bg-slate-50 text-slate-600 hover:border-blue-800/30 hover:bg-white"
                  }`}
                >
                  {copy.categories[cat]}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap gap-1.5">
              {filteredTools.map((tool) => renderToolChip(tool, "grid"))}
            </div>
          </div>
        )}

        {/* Live Executive Navy Tool Spotlight Strip */}
        <div className="bg-executive-panel flex flex-col gap-2 rounded-xl px-3.5 py-2.5 text-white shadow-sm sm:flex-row sm:items-center sm:justify-between">
          <div className="flex min-w-0 items-center gap-2.5">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white p-1 shadow-xs">
              <ToolLogo id={activeTool.id} className="h-6 w-6" />
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-xs font-bold text-white sm:text-sm">
                  {activeTool.name}
                </span>
                <span className="rounded-full bg-white/12 px-2 py-0.5 text-[10px] font-semibold text-blue-200">
                  {copy.categories[activeTool.category].replace(/\s*\(\d+\)/, "")}
                </span>
                {activeTool.corporateUse && (
                  <span className="rounded-full bg-sky-400/20 px-2 py-0.5 text-[10px] font-semibold text-sky-200 ring-1 ring-sky-300/30">
                    {copy.corporateTag}
                  </span>
                )}
              </div>
              <p className="mt-0.5 text-xs leading-snug text-slate-200">
                {activeTool.usage[locale]}
              </p>
            </div>
          </div>

          <span className="hidden shrink-0 items-center gap-1.5 text-[11px] font-medium text-blue-200/85 xl:inline-flex">
            <Sparkles className="h-3.5 w-3.5" />
            <span>{copy.hoverHint}</span>
          </span>
        </div>
      </div>
    </SpotlightCard>
  );
}
