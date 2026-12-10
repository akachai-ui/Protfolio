"use client";

import { useMemo, useState } from "react";
import { MapPin } from "lucide-react";
import mapData from "@/data/thailandMapPaths.json";
import type { RegionId } from "@/data/dbdAnalytics";

interface MapProvincePath {
  th: string;
  d: string;
  cx: number;
  cy: number;
}

const THAILAND_PATHS = mapData.provinces as MapProvincePath[];
const VIEW_BOX = mapData.viewBox;

export interface ProvinceMapMetric {
  th: string;
  label: string;
  region: Exclude<RegionId, "all">;
  regionLabel: string;
  count: number;
  rank: number;
}

interface ThailandChoroplethMapProps {
  metrics: Map<string, ProvinceMapMetric>;
  topRanked: ProvinceMapMetric[];
  totalSelectedCount: number;
  activeRegion: RegionId;
  unitCompanies: string;
  legendLow: string;
  legendHigh: string;
  clickHint: string;
  isExpanded?: boolean;
  onSelectRegion: (region: RegionId) => void;
}

function getHeatmapFill(
  count: number,
  maxCount: number,
  inActiveRegion: boolean
): string {
  if (!inActiveRegion) return "#F1F5F9";
  if (count <= 0 || maxCount <= 0) return "#E2E8F0";

  // Log-normalized scale so major provincial hubs stand out clearly alongside Bangkok
  const norm = Math.log1p(count) / Math.log1p(maxCount);
  if (norm >= 0.94) return "#0F172A"; // Executive Midnight Navy (#1 hub)
  if (norm >= 0.80) return "#1E3A8A"; // Deep Executive Navy
  if (norm >= 0.66) return "#1D4ED8"; // Rich Royal Blue
  if (norm >= 0.52) return "#3B82F6"; // Clear Blue
  if (norm >= 0.36) return "#60A5FA"; // Sky Blue
  if (norm >= 0.20) return "#93C5FD"; // Soft Azure
  return "#DBEAFE"; // Pearl Blue
}

export function ThailandChoroplethMap({
  metrics,
  topRanked,
  totalSelectedCount,
  activeRegion,
  unitCompanies,
  legendLow,
  legendHigh,
  clickHint,
  isExpanded = false,
  onSelectRegion,
}: ThailandChoroplethMapProps) {
  const [hoveredTh, setHoveredTh] = useState<string | null>(null);

  const maxCount = useMemo(() => {
    let m = 0;
    for (const v of metrics.values()) {
      if (v.count > m) m = v.count;
    }
    return Math.max(1, m);
  }, [metrics]);

  const top3Set = useMemo(() => {
    const map = new Map<string, number>();
    topRanked.slice(0, 3).forEach((p, idx) => map.set(p.th, idx + 1));
    return map;
  }, [topRanked]);

  const inspected: ProvinceMapMetric | null = useMemo(() => {
    if (hoveredTh && metrics.has(hoveredTh)) {
      return metrics.get(hoveredTh) ?? null;
    }
    return topRanked[0] ?? null;
  }, [hoveredTh, metrics, topRanked]);

  const inspectedShare =
    inspected && totalSelectedCount > 0
      ? (inspected.count / totalSelectedCount) * 100
      : 0;

  return (
    <div className="grid grid-cols-1 items-center gap-3 sm:grid-cols-12">
      {/* Left: Crisp 77-Province Thailand Interactive Choropleth SVG */}
      <div className="relative flex flex-col items-center justify-center rounded-xl border border-slate-200/75 bg-gradient-to-b from-slate-50/90 via-white to-blue-50/35 p-2 sm:col-span-6">
        <svg
          viewBox={VIEW_BOX}
          role="img"
          aria-label="Interactive Thailand 77-Province B2B Heatmap"
          className={`w-auto select-none ${
            isExpanded ? "h-[310px] sm:h-[355px]" : "h-[240px] sm:h-[285px]"
          }`}
        >
          {/* 77 Real Province Polygons */}
          {THAILAND_PATHS.map((prov) => {
            const m = metrics.get(prov.th);
            const count = m?.count ?? 0;
            const provRegion = m?.region;
            const inActiveRegion =
              activeRegion === "all" || provRegion === activeRegion;
            const isHovered = hoveredTh === prov.th;
            const fill = getHeatmapFill(count, maxCount, inActiveRegion);

            return (
              <path
                key={prov.th}
                d={prov.d}
                fill={isHovered ? "#0284C7" : fill}
                stroke={isHovered ? "#FFFFFF" : "#FFFFFF"}
                strokeWidth={isHovered ? 1.5 : 0.6}
                strokeLinejoin="round"
                onMouseEnter={() => setHoveredTh(prov.th)}
                onMouseLeave={() => setHoveredTh(null)}
                onClick={() => {
                  setHoveredTh(prov.th);
                  if (!provRegion) return;
                  onSelectRegion(
                    activeRegion === provRegion ? "all" : provRegion
                  );
                }}
                className="cursor-pointer transition-colors duration-200"
              >
                <title>
                  {m
                    ? `${m.label}: ${m.count.toLocaleString()} ${unitCompanies}`
                    : prov.th}
                </title>
              </path>
            );
          })}

          {/* Subtle Glowing Pins on Top 3 Hotspot Provinces */}
          {THAILAND_PATHS.map((prov) => {
            const rank = top3Set.get(prov.th);
            if (!rank) return null;
            return (
              <g key={`pin-${prov.th}`} className="pointer-events-none">
                <circle
                  cx={prov.cx}
                  cy={prov.cy}
                  r={rank === 1 ? 7 : 5}
                  fill="rgba(56, 189, 248, 0.35)"
                />
                <circle
                  cx={prov.cx}
                  cy={prov.cy}
                  r={rank === 1 ? 3.2 : 2.4}
                  fill="#FFFFFF"
                  stroke="#0284C7"
                  strokeWidth="1.2"
                />
              </g>
            );
          })}
        </svg>

        {/* Compact Heatmap Intensity Legend */}
        <div className="mt-1 flex w-full items-center justify-between gap-1.5 px-1 text-[10px] font-medium text-slate-500">
          <span>{legendLow}</span>
          <div className="flex flex-1 items-center gap-0.5">
            {[
              "#DBEAFE",
              "#93C5FD",
              "#60A5FA",
              "#3B82F6",
              "#1D4ED8",
              "#1E3A8A",
              "#0F172A",
            ].map((hex) => (
              <span
                key={hex}
                style={{ backgroundColor: hex }}
                className="h-1.5 flex-1 rounded-xs"
              />
            ))}
          </div>
          <span>{legendHigh}</span>
        </div>
      </div>

      {/* Right: Live Hovered Province Inspector + Interactive Top 5 Quick List */}
      <div className="flex flex-col justify-between gap-2.5 sm:col-span-6">
        {/* Live Province Inspector Card */}
        {inspected && (
          <div className="bg-executive-panel rounded-xl p-3 text-white shadow-sm">
            <div className="flex items-center justify-between gap-1.5">
              <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2 py-0.5 text-[10px] font-semibold text-blue-200">
                <MapPin className="h-2.5 w-2.5" />
                <span>{inspected.regionLabel}</span>
              </span>
              {inspected.rank > 0 && (
                <span className="font-mono text-[11px] font-bold text-sky-300">
                  #{inspected.rank}
                </span>
              )}
            </div>

            <div className="mt-1.5 truncate text-sm font-bold text-white">
              {inspected.label}
            </div>

            <div className="mt-1 flex items-baseline justify-between gap-2">
              <span className="font-mono text-lg font-extrabold text-sky-300">
                {inspected.count.toLocaleString()}
              </span>
              <span className="text-[11px] font-semibold text-slate-200">
                {inspectedShare.toFixed(1)}% · {unitCompanies}
              </span>
            </div>

            <p className="mt-1 border-t border-white/12 pt-1.5 text-[10px] text-blue-200/85">
              {clickHint}
            </p>
          </div>
        )}

        {/* Compact Top 5 Interactive Territory Quick Rows */}
        <div className="space-y-1">
          {topRanked.slice(0, 5).map((prov, idx) => {
            const isHovered = hoveredTh === prov.th;
            const barPct = Math.max(8, (prov.count / maxCount) * 100);
            return (
              <button
                key={prov.th}
                type="button"
                onMouseEnter={() => setHoveredTh(prov.th)}
                onMouseLeave={() => setHoveredTh(null)}
                onClick={() =>
                  onSelectRegion(
                    activeRegion === prov.region ? "all" : prov.region
                  )
                }
                className={`block w-full cursor-pointer rounded-lg border px-2 py-1 text-left transition-all ${
                  isHovered
                    ? "border-blue-800/35 bg-blue-50/75"
                    : "border-transparent bg-slate-50/70 hover:border-blue-900/15 hover:bg-white"
                }`}
              >
                <div className="flex items-center justify-between gap-1.5 text-[11px]">
                  <span className="flex min-w-0 items-center gap-1.5">
                    <span
                      className={`flex h-4 w-4 shrink-0 items-center justify-center rounded font-mono text-[10px] font-bold ${
                        idx < 3
                          ? "bg-executive-gradient text-white"
                          : "bg-slate-200 text-slate-600"
                      }`}
                    >
                      {idx + 1}
                    </span>
                    <span className="truncate font-semibold text-slate-800">
                      {prov.label}
                    </span>
                  </span>
                  <span className="shrink-0 font-mono font-bold text-slate-900">
                    {prov.count.toLocaleString()}
                  </span>
                </div>
                <div className="mt-1 h-1 w-full overflow-hidden rounded-full bg-slate-200/70">
                  <div
                    style={{ width: `${barPct}%` }}
                    className="bg-executive-gradient h-full rounded-full transition-all duration-300"
                  />
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
