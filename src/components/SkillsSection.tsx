"use client";

import { useState } from "react";
import {
  BarChart3,
  CheckCircle2,
  Code2,
  Cpu,
  Handshake,
  Layers,
  Sparkles,
} from "lucide-react";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { TiltCard } from "@/components/ui/TiltCard";
import { ToolsMarqueeSection } from "@/components/ToolsMarqueeSection";
import { useLanguage } from "@/context/LanguageContext";
import {
  skillsTranslations,
  type SkillCategoryId,
} from "@/data/skillsTranslations";

const pillarIcons: Record<SkillCategoryId, typeof Handshake> = {
  sales: Handshake,
  ops: Layers,
  data: BarChart3,
  tech: Code2,
};

// 4-axis radar geometry centered at (180, 110), max radius 72 inside a 360x220 viewBox
// Generous horizontal margins ensure side labels ("IT & Code" / "Operations") never clip
const RADAR_CX = 180;
const RADAR_CY = 110;
const RADAR_MAX_R = 72;

const AXIS_ANGLES: Record<
  SkillCategoryId,
  {
    dx: number;
    dy: number;
    lx: number;
    ly: number;
    anchor: "middle" | "start" | "end";
  }
> = {
  sales: { dx: 0, dy: -1, lx: 180, ly: 20, anchor: "middle" },
  ops: { dx: 1, dy: 0, lx: 266, ly: 114, anchor: "start" },
  data: { dx: 0, dy: 1, lx: 180, ly: 206, anchor: "middle" },
  tech: { dx: -1, dy: 0, lx: 94, ly: 114, anchor: "end" },
};

function getPoint(id: SkillCategoryId, ratio: number) {
  const axis = AXIS_ANGLES[id];
  return {
    x: RADAR_CX + axis.dx * RADAR_MAX_R * ratio,
    y: RADAR_CY + axis.dy * RADAR_MAX_R * ratio,
  };
}

export function SkillsSection() {
  const { locale } = useLanguage();
  const data = skillsTranslations[locale];
  const [activeId, setActiveId] = useState<SkillCategoryId>("sales");

  const activePillar =
    data.pillars.find((p) => p.id === activeId) ?? data.pillars[0];

  const orderedIds: SkillCategoryId[] = ["sales", "ops", "data", "tech"];

  const polygonPoints = orderedIds
    .map((id) => {
      const p = data.pillars.find((x) => x.id === id);
      const pt = getPoint(id, (p?.score ?? 85) / 100);
      return `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`;
    })
    .join(" ");

  const ringLevels = [1, 0.75, 0.5, 0.25];

  return (
    <section
      id="skills"
      className="relative flex w-full flex-col justify-center border-t border-slate-200/80 px-3.5 py-10 sm:px-6 sm:pt-20 sm:pb-6 lg:min-h-screen lg:px-8 lg:pt-[70px] lg:pb-4"
    >
      <div className="flex w-full flex-col gap-3">
        {/* Compact Single-Row Executive Section Header */}
        <div className="flex flex-col gap-1 lg:flex-row lg:items-end lg:justify-between lg:gap-6">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-900/15 bg-blue-50/90 px-3 py-0.5 text-[11px] font-semibold tracking-wider text-blue-900 uppercase">
              <Cpu className="h-3 w-3" />
              <span>{data.eyebrow}</span>
            </span>
            <h2 className="text-executive-gradient mt-1 text-2xl font-bold tracking-tight sm:text-3xl">
              {data.title}
            </h2>
          </div>
          <p className="max-w-xl text-xs leading-snug text-slate-600 sm:text-sm lg:text-right">
            {data.subtitle}
          </p>
        </div>

        {/* Full-Width 12-Column Hybrid Radar Bento Grid */}
        <div className="grid w-full grid-cols-1 items-stretch gap-3 lg:grid-cols-12">
          {/* Left Bento (4 cols): 3D Tilt Executive Navy Hybrid Radar Card */}
          <TiltCard
            maxTilt={3}
            className="bg-executive-panel flex flex-col justify-between rounded-2xl p-4 text-white shadow-xl lg:col-span-4"
          >
            {/* Ambient Orbs */}
            <div
              aria-hidden="true"
              className="animate-ambient-slow pointer-events-none absolute -top-20 -right-20 h-52 w-52 rounded-full bg-blue-500/20 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="animate-ambient-reverse pointer-events-none absolute -bottom-20 -left-20 h-52 w-52 rounded-full bg-sky-400/15 blur-3xl"
            />

            <div className="relative z-10">
              <p className="text-[11px] font-semibold tracking-[0.16em] text-blue-200 uppercase">
                {data.radarEyebrow}
              </p>
              <h3 className="mt-0.5 text-lg font-bold tracking-tight text-white">
                {data.radarTitle}
              </h3>
              <p className="mt-0.5 text-xs text-slate-300">{data.radarHint}</p>

              {/* Interactive SVG Radar Chart */}
              <div className="my-1.5 flex items-center justify-center">
                <svg
                  viewBox="0 0 360 220"
                  role="img"
                  aria-label={data.radarTitle}
                  className="h-auto w-full max-w-[270px] overflow-visible sm:max-w-[300px]"
                >
                  {/* Concentric Diamond Rings */}
                  {ringLevels.map((lvl) => {
                    const pts = orderedIds
                      .map((id) => {
                        const pt = getPoint(id, lvl);
                        return `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`;
                      })
                      .join(" ");
                    return (
                      <polygon
                        key={lvl}
                        points={pts}
                        fill="none"
                        stroke="rgba(148, 163, 184, 0.22)"
                        strokeWidth="1"
                      />
                    );
                  })}

                  {/* Axis Spokes */}
                  {orderedIds.map((id) => {
                    const end = getPoint(id, 1);
                    const isFocused = activeId === id;
                    return (
                      <line
                        key={id}
                        x1={RADAR_CX}
                        y1={RADAR_CY}
                        x2={end.x}
                        y2={end.y}
                        stroke={
                          isFocused
                            ? "rgba(147, 197, 253, 0.85)"
                            : "rgba(148, 163, 184, 0.22)"
                        }
                        strokeWidth={isFocused ? "1.6" : "1"}
                        className="transition-all duration-300"
                      />
                    );
                  })}

                  {/* Skill Area Fill */}
                  <polygon
                    points={polygonPoints}
                    fill="rgba(59, 130, 246, 0.34)"
                    stroke="#60A5FA"
                    strokeWidth="2.2"
                    strokeLinejoin="round"
                  />

                  {/* Interactive Vertex Dots & Labels */}
                  {orderedIds.map((id) => {
                    const pillar = data.pillars.find((p) => p.id === id);
                    if (!pillar) return null;
                    const pt = getPoint(id, pillar.score / 100);
                    const axis = AXIS_ANGLES[id];
                    const isFocused = activeId === id;

                    return (
                      <g
                        key={id}
                        onMouseEnter={() => setActiveId(id)}
                        onClick={() => setActiveId(id)}
                        className="cursor-pointer"
                      >
                        {/* Generous Invisible Hit Target */}
                        <circle cx={pt.x} cy={pt.y} r="16" fill="transparent" />
                        {isFocused && (
                          <circle
                            cx={pt.x}
                            cy={pt.y}
                            r="10"
                            fill="rgba(96, 165, 250, 0.3)"
                          />
                        )}
                        <circle
                          cx={pt.x}
                          cy={pt.y}
                          r={isFocused ? "5" : "3.8"}
                          fill={isFocused ? "#FFFFFF" : "#93C5FD"}
                          stroke="#2563EB"
                          strokeWidth="1.8"
                          className="transition-all duration-300"
                        />
                        <text
                          x={axis.lx}
                          y={axis.ly}
                          textAnchor={axis.anchor}
                          fill={isFocused ? "#FFFFFF" : "#CBD5E1"}
                          fontSize="12"
                          fontWeight={isFocused ? "700" : "500"}
                        >
                          {pillar.shortLabel}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>
            </div>

            {/* Synchronized Active Skill Spotlight Summary inside Dark Card */}
            <div className="relative z-10 rounded-xl border border-white/15 bg-white/8 p-3 backdrop-blur-sm">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-200">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>{activePillar.level}</span>
                </span>
                <span className="font-mono text-base font-bold text-white">
                  {activePillar.score}%
                </span>
              </div>
              <h4 className="mt-0.5 text-sm font-bold text-white">
                {activePillar.title}
              </h4>
              <p className="mt-1 text-xs leading-snug text-slate-300">
                <strong className="text-blue-200">{data.proofLabel}:</strong>{" "}
                {activePillar.proof}
              </p>

              {/* Quick Axis Switcher Pills */}
              <div className="mt-2 grid grid-cols-2 gap-1.5 border-t border-white/12 pt-2 sm:grid-cols-4">
                {data.pillars.map((p) => {
                  const on = p.id === activeId;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setActiveId(p.id)}
                      className={`cursor-pointer rounded-lg py-1.5 text-center text-[11px] font-semibold transition-all active:scale-95 sm:py-1 ${
                        on
                          ? "bg-white text-slate-900 shadow-xs"
                          : "bg-white/10 text-blue-100 hover:bg-white/20"
                      }`}
                    >
                      {p.shortLabel}
                    </button>
                  );
                })}
              </div>
            </div>
          </TiltCard>

          {/* Right Bento Stack (8 cols) */}
          <div className="flex flex-col gap-3 lg:col-span-8">
            {/* Top 2x2 Interactive Spotlight Skill Cards */}
            <div className="grid flex-1 grid-cols-1 gap-3 md:grid-cols-2">
              {data.pillars.map((pillar) => {
                const Icon = pillarIcons[pillar.id];
                const isActive = activeId === pillar.id;

                return (
                  <SpotlightCard
                    key={pillar.id}
                    onMouseEnter={() => setActiveId(pillar.id)}
                    onClick={() => setActiveId(pillar.id)}
                    className={`executive-card flex cursor-pointer flex-col justify-between rounded-2xl p-3.5 transition-all duration-300 ${
                      isActive
                        ? "border-blue-800/35 ring-1 ring-blue-900/15"
                        : ""
                    }`}
                  >
                    <div className="relative z-10">
                      {/* Compact Single-Row Card Header */}
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex min-w-0 items-center gap-2.5">
                          <div
                            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-all duration-300 ${
                              isActive
                                ? "bg-executive-gradient scale-105 text-white shadow-sm"
                                : "bg-blue-50 text-blue-900 ring-1 ring-blue-900/10"
                            }`}
                          >
                            <Icon className="h-4 w-4" />
                          </div>
                          <div className="min-w-0">
                            <h3 className="truncate text-sm font-bold text-slate-900">
                              {pillar.title}
                            </h3>
                            <span className="block text-[11px] font-semibold text-blue-900/85">
                              {pillar.level}
                            </span>
                          </div>
                        </div>

                        <span className="shrink-0 rounded-lg bg-blue-50 px-2 py-0.5 font-mono text-xs font-bold text-blue-950 ring-1 ring-blue-900/10 sm:text-sm">
                          {pillar.score}%
                        </span>
                      </div>

                      {/* Slim Proficiency Progress Bar */}
                      <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                        <div
                          style={{ width: `${pillar.score}%` }}
                          className="bg-executive-gradient h-full rounded-full transition-all duration-500 ease-out"
                        />
                      </div>

                      <p className="mt-2 text-xs leading-snug text-slate-600">
                        {pillar.description}
                      </p>
                    </div>

                    {/* Tool & Capability Badges */}
                    <div className="relative z-10 mt-2.5 flex flex-wrap gap-1 border-t border-slate-100 pt-2">
                      {pillar.tools.map((tool) => (
                        <span
                          key={tool}
                          className={`rounded-md px-2 py-0.5 text-[11px] font-medium transition-colors ${
                            isActive
                              ? "bg-blue-50 text-blue-950 ring-1 ring-blue-900/10"
                              : "bg-slate-100 text-slate-700"
                          }`}
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </SpotlightCard>
                );
              })}
            </div>

            {/* Bottom Compact Soft Skills Bento Strip */}
            <SpotlightCard className="executive-card rounded-2xl px-3.5 py-2.5">
              <div className="relative z-10">
                <h3 className="text-xs font-bold text-slate-900">
                  {data.softSkillsTitle}
                </h3>
                <div className="mt-1.5 grid grid-cols-1 gap-1.5 sm:grid-cols-2 xl:grid-cols-3">
                  {data.softSkills.map((soft) => (
                    <div
                      key={soft}
                      className="flex items-center gap-1.5 rounded-lg border border-slate-200/80 bg-slate-50/75 px-2.5 py-1 text-xs font-medium text-slate-700 transition-colors hover:border-blue-900/25 hover:bg-white"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-blue-800" />
                      <span className="truncate">{soft}</span>
                    </div>
                  ))}
                </div>
              </div>
            </SpotlightCard>
          </div>
        </div>

        {/* Row 2: Embedded Dual-Row Software & Tech Stack Marquee Dock */}
        <ToolsMarqueeSection />
      </div>
    </section>
  );
}
