"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Building2,
  Database,
  Filter,
  ListOrdered,
  Map as MapIcon,
  MapPin,
  Maximize2,
  RotateCcw,
  Search,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  X,
} from "lucide-react";
import {
  ThailandChoroplethMap,
  type ProvinceMapMetric,
} from "@/components/ThailandChoroplethMap";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { TiltCard } from "@/components/ui/TiltCard";
import { useLanguage } from "@/context/LanguageContext";
import {
  dbdDataset,
  dbdTranslations,
  formatCapital,
  RAW_TIER_ORDER,
  REGION_ORDER,
  SECTOR_ORDER,
  SPOTLIGHT_KEYWORDS,
  SPOTLIGHT_ORDER,
  type CapitalTierId,
  type RegionId,
  type SectorId,
  type SpotlightId,
} from "@/data/dbdAnalytics";

const TIER_ARRAY_INDEX: Record<
  Exclude<CapitalTierId, "all" | "tierA_plus">,
  number
> = {
  micro: 0,
  sme: 1,
  growth: 2,
  midmarket: 3,
  enterprise: 4,
};

const TIER_A_INDICES = [2, 3, 4] as const;

export function DbdAnalyticsSection() {
  const { locale } = useLanguage();
  const copy = dbdTranslations[locale];
  const { meta, cube, provinces, tsic, spotlights } = dbdDataset;

  const [sector, setSector] = useState<"all" | SectorId>("all");
  const [region, setRegion] = useState<RegionId>("all");
  const [tier, setTier] = useState<CapitalTierId>("all");
  const [spotlight, setSpotlight] = useState<SpotlightId | null>(null);
  const [selectedTsicCode, setSelectedTsicCode] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [territoryView, setTerritoryView] = useState<"map" | "list">("map");
  const [fullscreen, setFullscreen] = useState(false);

  const selectedTsic = useMemo(
    () =>
      selectedTsicCode
        ? tsic.find((item) => item.c === selectedTsicCode) ?? null
        : null,
    [selectedTsicCode, tsic]
  );

  const provinceLookup = useMemo(() => {
    const map = new Map<
      string,
      { en: string; zh: string; r: Exclude<RegionId, "all"> }
    >();
    for (const p of provinces) {
      map.set(p.th, { en: p.en, zh: p.zh, r: p.r });
    }
    return map;
  }, [provinces]);

  const localizeProvince = (thName: string) => {
    if (locale === "th") return thName;
    const found = provinceLookup.get(thName);
    if (!found) return thName;
    return locale === "en" ? found.en : found.zh;
  };

  useEffect(() => {
    if (!fullscreen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setFullscreen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [fullscreen]);

  const hasActiveFilter =
    sector !== "all" ||
    region !== "all" ||
    tier !== "all" ||
    spotlight !== null ||
    selectedTsicCode !== null ||
    search.trim().length > 0;

  const handleReset = () => {
    setSector("all");
    setRegion("all");
    setTier("all");
    setSpotlight(null);
    setSelectedTsicCode(null);
    setSearch("");
  };

  const handleSelectSpotlight = (id: SpotlightId) => {
    if (spotlight === id) {
      setSpotlight(null);
      return;
    }
    setSpotlight(id);
    setSelectedTsicCode(null);
    setSector("all");
    setRegion("all");
    setTier("all");
    setSearch("");
  };

  const handleSelectTsic = (code: string) => {
    if (selectedTsicCode === code) {
      setSelectedTsicCode(null);
      return;
    }
    setSelectedTsicCode(code);
    setSpotlight(null);
    setTier("all");
  };

  const handleSectorChange = (val: "all" | SectorId) => {
    setSpotlight(null);
    setSelectedTsicCode(null);
    setSector(val);
  };

  const handleRegionChange = (val: RegionId) => {
    setSpotlight(null);
    setRegion(val);
  };

  const handleTierChange = (val: CapitalTierId) => {
    setSpotlight(null);
    setSelectedTsicCode(null);
    setTier(val);
  };

  // Compute exact KPIs, tier distribution, and 5-year trend from selected business, spotlight, or 3D cube
  const analytics = useMemo(() => {
    if (selectedTsic) {
      const tsicTierCounts: Record<
        Exclude<CapitalTierId, "all" | "tierA_plus">,
        number
      > = {
        micro: selectedTsic.t[0],
        sme: selectedTsic.t[1],
        growth: selectedTsic.t[2],
        midmarket: selectedTsic.t[3],
        enterprise: selectedTsic.t[4],
      };

      // If user also filtered a specific region on the map, compute exact count for that region
      let regionFilteredCount = selectedTsic.n;
      if (region !== "all") {
        let regSum = 0;
        for (const [pIdx, cnt] of selectedTsic.pm) {
          const prov = provinces[pIdx];
          if (prov && prov.r === region) regSum += cnt;
        }
        regionFilteredCount = regSum;
      }

      const ratio =
        selectedTsic.n > 0 ? regionFilteredCount / selectedTsic.n : 0;

      return {
        count: regionFilteredCount,
        capM: selectedTsic.cap * ratio,
        tierACount: Math.round(selectedTsic.a * ratio),
        sharePct: (regionFilteredCount / meta.activeRecords) * 100,
        tierCounts: tsicTierCounts,
        yearly: [...selectedTsic.y],
      };
    }

    const tierCounts: Record<
      Exclude<CapitalTierId, "all" | "tierA_plus">,
      number
    > = {
      enterprise: 0,
      midmarket: 0,
      growth: 0,
      sme: 0,
      micro: 0,
    };

    let filteredCount = 0;
    let filteredCapM = 0;
    let filteredTierA = 0;
    const yearly = [0, 0, 0, 0, 0];

    for (const row of cube) {
      const [rowSec, rowReg, rowTier, cnt, capM, y65, y66, y67, y68, y69] = row;
      if (sector !== "all" && rowSec !== sector) continue;
      if (region !== "all" && rowReg !== region) continue;

      tierCounts[rowTier] += cnt;

      const tierMatch =
        tier === "all" ||
        (tier === "tierA_plus"
          ? rowTier === "growth" ||
            rowTier === "midmarket" ||
            rowTier === "enterprise"
          : rowTier === tier);

      if (!tierMatch) continue;

      filteredCount += cnt;
      filteredCapM += capM;
      if (
        rowTier === "growth" ||
        rowTier === "midmarket" ||
        rowTier === "enterprise"
      ) {
        filteredTierA += cnt;
      }
      yearly[0] += y65;
      yearly[1] += y66;
      yearly[2] += y67;
      yearly[3] += y68;
      yearly[4] += y69;
    }

    if (spotlight) {
      const sp = spotlights[spotlight];
      return {
        count: sp.n,
        capM: sp.cap,
        tierACount: sp.a,
        sharePct: (sp.n / meta.activeRecords) * 100,
        tierCounts,
        yearly,
      };
    }

    return {
      count: filteredCount,
      capM: filteredCapM,
      tierACount: filteredTierA,
      sharePct: (filteredCount / meta.activeRecords) * 100,
      tierCounts,
      yearly,
    };
  }, [
    selectedTsic,
    provinces,
    cube,
    sector,
    region,
    tier,
    spotlight,
    spotlights,
    meta.activeRecords,
  ]);

  // Compute full 77-province metrics for interactive Thailand map & Top 8 list
  const { provinceMetricsMap, topProvinces } = useMemo(() => {
    const rawCounts = new Map<string, number>();

    if (selectedTsic) {
      for (const [pIdx, count] of selectedTsic.pm) {
        const prov = provinces[pIdx];
        if (prov) rawCounts.set(prov.th, count);
      }
    } else if (spotlight) {
      const sp = spotlights[spotlight];
      for (const [th, count] of sp.p) {
        rawCounts.set(th, count);
      }
    } else {
      const sectorsToSum: SectorId[] =
        sector === "all" ? SECTOR_ORDER : [sector];

      for (const p of provinces) {
        let sum = 0;
        for (const sKey of sectorsToSum) {
          const entry = p.s[sKey];
          if (!entry) continue;
          const tiersArr = entry[0];
          if (tier === "all") {
            sum +=
              tiersArr[0] +
              tiersArr[1] +
              tiersArr[2] +
              tiersArr[3] +
              tiersArr[4];
          } else if (tier === "tierA_plus") {
            for (const idx of TIER_A_INDICES) sum += tiersArr[idx];
          } else {
            sum += tiersArr[TIER_ARRAY_INDEX[tier]];
          }
        }
        rawCounts.set(p.th, sum);
      }
    }

    const allRanked: ProvinceMapMetric[] = provinces.map((p) => {
      const count = rawCounts.get(p.th) ?? 0;
      const label =
        locale === "th" ? p.th : locale === "en" ? p.en : p.zh;
      return {
        th: p.th,
        label,
        region: p.r,
        regionLabel: copy.regions[p.r],
        count,
        rank: 0,
      };
    });

    const filteredForRank = allRanked
      .filter((item) => region === "all" || item.region === region)
      .sort((a, b) => b.count - a.count);

    const rankLookup = new Map<string, number>();
    filteredForRank.forEach((item, idx) => {
      rankLookup.set(item.th, idx + 1);
    });

    const metricsMap = new Map<string, ProvinceMapMetric>();
    for (const item of allRanked) {
      metricsMap.set(item.th, {
        ...item,
        rank: rankLookup.get(item.th) ?? 0,
      });
    }

    const topList = filteredForRank
      .filter((item) => item.count > 0)
      .slice(0, 8)
      .map((item, idx) => ({ ...item, rank: idx + 1 }));

    return {
      provinceMetricsMap: metricsMap,
      topProvinces: topList,
    };
  }, [
    selectedTsic,
    provinces,
    sector,
    region,
    tier,
    spotlight,
    spotlights,
    locale,
    copy.regions,
  ]);

  // Filter real 5-digit TSIC sub-industries
  const filteredTsic = useMemo(() => {
    const q = search.trim().toLowerCase();

    return tsic.filter((item) => {
      if (q) {
        return (
          item.c.includes(q) ||
          item.l.toLowerCase().includes(q) ||
          copy.sectors[item.s].toLowerCase().includes(q)
        );
      }
      if (spotlight) {
        const kws = SPOTLIGHT_KEYWORDS[spotlight];
        return kws.some((k) => item.l.includes(k));
      }
      if (sector !== "all") {
        return item.s === sector;
      }
      return true;
    });
  }, [tsic, search, spotlight, sector, copy.sectors]);

  const maxProvinceCount = Math.max(1, topProvinces[0]?.count ?? 1);
  const maxYearCount = Math.max(1, ...analytics.yearly);
  const totalTierBase = Math.max(
    1,
    Object.values(analytics.tierCounts).reduce((a, b) => a + b, 0)
  );

  const renderDashboardBody = (isModalView: boolean) => (
    <div className="flex w-full flex-col gap-3">
      {/* Header Row */}
      <div className="flex flex-col gap-1.5 lg:flex-row lg:items-end lg:justify-between lg:gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-900/15 bg-blue-50/90 px-3 py-0.5 text-[11px] font-semibold tracking-wider text-blue-900 uppercase">
            <Database className="h-3 w-3" />
            <span>{copy.eyebrow}</span>
          </span>
          <h2 className="text-executive-gradient mt-1 text-2xl font-bold tracking-tight sm:text-3xl">
            {copy.title}
          </h2>
          <p className="mt-0.5 text-xs font-semibold text-blue-950/80 sm:text-sm">
            {copy.subtitle}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-700/20 bg-emerald-50/90 px-3 py-1 text-[11px] font-semibold text-emerald-900">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-700" />
            <span>{copy.pdpaBadge}</span>
          </span>

          {isModalView ? (
            <button
              type="button"
              onClick={() => setFullscreen(false)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-2xs transition-colors hover:bg-slate-50"
            >
              <X className="h-3.5 w-3.5" />
              <span>{copy.closeModal}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setFullscreen(true)}
              className="bg-executive-gradient btn-shimmer inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
            >
              <Maximize2 className="h-3.5 w-3.5" />
              <span>{copy.presentBtn}</span>
            </button>
          )}
        </div>
      </div>

      {/* Interactive Filter & Interview Preset Bar */}
      <SpotlightCard className="executive-card rounded-2xl p-3">
        <div className="relative z-10 flex flex-col gap-2.5">
          {/* Primary Filter Controls */}
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-12">
            {/* Industry Sector Select */}
            <div className="relative lg:col-span-3">
              <Filter className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-blue-900/70" />
              <select
                aria-label={copy.sectorLabel}
                value={sector}
                onChange={(e) =>
                  handleSectorChange(e.target.value as "all" | SectorId)
                }
                className="w-full cursor-pointer rounded-xl border border-slate-200 bg-slate-50/80 py-2 pr-3 pl-8 text-base font-semibold text-slate-800 transition-colors focus:border-blue-800 focus:bg-white focus:outline-none sm:py-1.5 sm:text-xs"
              >
                <option value="all">{copy.allSectors}</option>
                {SECTOR_ORDER.map((sId) => (
                  <option key={sId} value={sId}>
                    {copy.sectors[sId]}
                  </option>
                ))}
              </select>
            </div>

            {/* Region Select */}
            <div className="relative lg:col-span-3">
              <MapPin className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-blue-900/70" />
              <select
                aria-label={copy.regionLabel}
                value={region}
                onChange={(e) => handleRegionChange(e.target.value as RegionId)}
                className="w-full cursor-pointer rounded-xl border border-slate-200 bg-slate-50/80 py-2 pr-3 pl-8 text-base font-semibold text-slate-800 transition-colors focus:border-blue-800 focus:bg-white focus:outline-none sm:py-1.5 sm:text-xs"
              >
                {REGION_ORDER.map((rId) => (
                  <option key={rId} value={rId}>
                    {copy.regions[rId]}
                  </option>
                ))}
              </select>
            </div>

            {/* Capital Tier Select */}
            <div className="relative lg:col-span-2">
              <Building2 className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-blue-900/70" />
              <select
                aria-label={copy.tierLabel}
                value={tier}
                onChange={(e) =>
                  handleTierChange(e.target.value as CapitalTierId)
                }
                className="w-full cursor-pointer rounded-xl border border-slate-200 bg-slate-50/80 py-2 pr-3 pl-8 text-base font-semibold text-slate-800 transition-colors focus:border-blue-800 focus:bg-white focus:outline-none sm:py-1.5 sm:text-xs"
              >
                {(
                  [
                    "all",
                    "tierA_plus",
                    "enterprise",
                    "midmarket",
                    "growth",
                    "sme",
                    "micro",
                  ] as CapitalTierId[]
                ).map((tId) => (
                  <option key={tId} value={tId}>
                    {copy.tiers[tId]}
                  </option>
                ))}
              </select>
            </div>

            {/* Live TSIC / Keyword Search */}
            <div className="relative flex items-center gap-1.5 lg:col-span-4">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => {
                    setSpotlight(null);
                    setSearch(e.target.value);
                  }}
                  placeholder={copy.searchPlaceholder}
                  className="w-full rounded-xl border border-slate-200 bg-white py-2 pr-3 pl-8 text-base text-slate-800 placeholder:text-slate-400 focus:border-blue-800 focus:outline-none sm:py-1.5 sm:text-xs"
                />
              </div>
              {hasActiveFilter && (
                <button
                  type="button"
                  onClick={handleReset}
                  title={copy.resetBtn}
                  className="inline-flex min-h-[42px] shrink-0 cursor-pointer items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600 transition-colors active:scale-95 hover:border-blue-800/30 hover:bg-blue-50 hover:text-blue-900 sm:min-h-0 sm:px-2.5"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span className="hidden xl:inline">{copy.resetBtn}</span>
                </button>
              )}
            </div>
          </div>

          {/* 6 Quick 1-Click Interview Scenario Presets (Swipeable Rail on Mobile) */}
          <div className="no-scrollbar -mx-3 flex flex-nowrap items-center gap-1.5 overflow-x-auto border-t border-slate-100 px-3 pt-2 pb-0.5 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0">
            <span className="inline-flex shrink-0 items-center gap-1 text-[11px] font-semibold text-slate-500">
              <Sparkles className="h-3 w-3 text-blue-800" />
              <span>{copy.presetLabel}</span>
            </span>
            {SPOTLIGHT_ORDER.map((spId) => {
              const on = spotlight === spId;
              return (
                <button
                  key={spId}
                  type="button"
                  onClick={() => handleSelectSpotlight(spId)}
                  title={copy.spotlights[spId].desc}
                  className={`shrink-0 cursor-pointer rounded-full px-3 py-1.5 text-[11px] font-semibold transition-all active:scale-95 sm:px-2.5 sm:py-0.5 ${
                    on
                      ? "bg-executive-gradient text-white shadow-xs"
                      : "border border-slate-200/90 bg-slate-50 text-slate-700 hover:border-blue-800/35 hover:bg-blue-50/70 hover:text-blue-950"
                  }`}
                >
                  {copy.spotlights[spId].label} (
                  {spotlights[spId].n.toLocaleString()})
                </button>
              );
            })}
          </div>
        </div>
      </SpotlightCard>

      {/* Main 12-Column Interactive Analytics Bento */}
      <div className="grid w-full grid-cols-1 items-stretch gap-3 lg:grid-cols-12">
        {/* Column 1 (4 cols): Dark Executive Navy KPI, Capital Tiers & 5-Year Trend */}
        <TiltCard
          maxTilt={2.5}
          className="bg-executive-panel flex flex-col justify-between rounded-2xl p-4 text-white shadow-xl lg:col-span-4"
        >
          <div
            aria-hidden="true"
            className="animate-ambient-slow pointer-events-none absolute -top-20 -right-20 h-48 w-48 rounded-full bg-blue-500/20 blur-3xl"
          />

          <div className="relative z-10">
            <p className="text-[11px] font-semibold tracking-wider text-blue-200 uppercase">
              {copy.targetAccountsLabel}
            </p>
            {selectedTsic && (
              <div className="mt-1.5 flex items-center justify-between gap-2 rounded-lg border border-sky-300/35 bg-sky-400/15 px-2.5 py-1 text-[11px] text-sky-100">
                <span className="truncate font-semibold">
                  [{selectedTsic.c}] {selectedTsic.l}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedTsicCode(null)}
                  aria-label="Clear selected business"
                  className="shrink-0 cursor-pointer rounded p-0.5 hover:bg-white/20"
                >
                  <X className="h-3 w-3" />
                </button>
              </div>
            )}
            <div className="mt-1 flex items-baseline gap-2">
              <span className="font-mono text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                {analytics.count.toLocaleString()}
              </span>
              <span className="text-xs font-semibold text-blue-200">
                {copy.unitCompanies}
              </span>
            </div>
            <p className="mt-0.5 text-[11px] text-slate-300">
              {selectedTsic
                ? copy.tsicActiveNotice
                : spotlight
                  ? copy.spotlightActiveNotice
                  : copy.activeOfTotal}
            </p>

            {/* 3 Mini KPI Tiles */}
            <div className="mt-3 grid grid-cols-3 gap-2">
              <div className="rounded-xl border border-white/12 bg-white/8 p-2">
                <div className="text-[10px] font-medium text-blue-200">
                  {copy.totalCapitalLabel}
                </div>
                <div className="mt-0.5 truncate font-mono text-xs font-bold text-white sm:text-sm">
                  {formatCapital(analytics.capM, copy)}
                </div>
              </div>
              <div className="rounded-xl border border-white/12 bg-white/8 p-2">
                <div className="text-[10px] font-medium text-blue-200">
                  {copy.tierALabel}
                </div>
                <div className="mt-0.5 font-mono text-xs font-bold text-sky-300 sm:text-sm">
                  {analytics.tierACount.toLocaleString()}
                </div>
              </div>
              <div className="rounded-xl border border-white/12 bg-white/8 p-2">
                <div className="text-[10px] font-medium text-blue-200">
                  {copy.marketShareLabel}
                </div>
                <div className="mt-0.5 font-mono text-xs font-bold text-emerald-300 sm:text-sm">
                  {analytics.sharePct.toFixed(1)}%
                </div>
              </div>
            </div>

            {/* Interactive Capital Tier Distribution Bars */}
            <div className="mt-3 border-t border-white/12 pt-2.5">
              <div className="mb-1.5 flex items-center justify-between text-[11px] font-semibold text-blue-200">
                <span>{copy.capitalBreakdownTitle}</span>
                {tier !== "all" && (
                  <button
                    type="button"
                    onClick={() => handleTierChange("all")}
                    className="cursor-pointer text-[10px] text-sky-300 underline"
                  >
                    {copy.resetBtn}
                  </button>
                )}
              </div>
              <div className="space-y-1.5">
                {RAW_TIER_ORDER.map((tId) => {
                  const cnt = analytics.tierCounts[tId];
                  const pct = (cnt / totalTierBase) * 100;
                  const active = tier === tId;
                  return (
                    <button
                      key={tId}
                      type="button"
                      onClick={() =>
                        handleTierChange(active ? "all" : tId)
                      }
                      className={`group block w-full cursor-pointer rounded-lg px-1.5 py-1 text-left transition-colors ${
                        active ? "bg-white/15 ring-1 ring-sky-300/50" : "hover:bg-white/8"
                      }`}
                    >
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="font-medium text-slate-200">
                          {copy.tierShort[tId]}
                        </span>
                        <span className="font-mono font-semibold text-white">
                          {cnt.toLocaleString()}{" "}
                          <span className="text-slate-400">
                            ({pct.toFixed(1)}%)
                          </span>
                        </span>
                      </div>
                      <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                        <div
                          style={{ width: `${Math.max(2, pct)}%` }}
                          className={`h-full rounded-full transition-all duration-500 ${
                            tId === "enterprise" || tId === "midmarket"
                              ? "bg-sky-400"
                              : tId === "growth"
                                ? "bg-blue-400"
                                : "bg-slate-300/80"
                          }`}
                        />
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* 5-Year New Company Registration Trend (2565 - 2569) */}
          <div className="relative z-10 mt-3 border-t border-white/12 pt-2.5">
            <div className="mb-2 flex items-center gap-1.5 text-[11px] font-semibold text-blue-200">
              <TrendingUp className="h-3.5 w-3.5 text-sky-300" />
              <span>{copy.yearlyTrendTitle}</span>
            </div>
            <div className="grid grid-cols-5 items-end gap-2">
              {meta.years.map((yr, idx) => {
                const val = analytics.yearly[idx] ?? 0;
                const hPct = Math.max(12, Math.round((val / maxYearCount) * 100));
                const isYtd = idx === meta.years.length - 1;
                return (
                  <div key={yr} className="flex flex-col items-center gap-1">
                    <span className="font-mono text-[10px] font-semibold text-slate-200">
                      {val >= 1000
                        ? `${(val / 1000).toFixed(1)}k`
                        : val.toLocaleString()}
                    </span>
                    <div className="flex h-12 w-full items-end justify-center rounded-md bg-white/6 p-1">
                      <div
                        style={{ height: `${hPct}%` }}
                        className={`w-full rounded-xs transition-all duration-500 ${
                          isYtd
                            ? "bg-sky-400/85"
                            : "bg-gradient-to-t from-blue-500 to-sky-300"
                        }`}
                      />
                    </div>
                    <span className="text-[10px] font-medium text-slate-300">
                      {yr}
                      {isYtd ? ` ${copy.ytdTag}` : ""}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </TiltCard>

        {/* Column 2 (4 cols): Interactive Thailand 77-Province Heatmap & Top Territories */}
        <SpotlightCard className="executive-card flex flex-col justify-between rounded-2xl p-4 lg:col-span-4">
          <div className="relative z-10">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <h3 className="flex items-center gap-1.5 text-sm font-bold text-slate-900">
                  <MapPin className="h-4 w-4 shrink-0 text-blue-900" />
                  <span className="truncate">{copy.topProvincesTitle}</span>
                </h3>
                <p className="mt-0.5 text-[11px] text-slate-500">
                  {copy.provincesSub}
                </p>
              </div>

              {/* Sleek Map / Top 8 Switcher */}
              <div
                role="group"
                aria-label="Territory view mode"
                className="inline-flex shrink-0 items-center rounded-lg border border-slate-200/90 bg-slate-100/90 p-0.5"
              >
                <button
                  type="button"
                  onClick={() => setTerritoryView("map")}
                  className={`inline-flex cursor-pointer items-center gap-1 rounded-md px-2 py-1 text-[11px] font-semibold transition-all ${
                    territoryView === "map"
                      ? "bg-executive-gradient text-white shadow-2xs"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  <MapIcon className="h-3 w-3" />
                  <span>{copy.mapTab}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setTerritoryView("list")}
                  className={`inline-flex cursor-pointer items-center gap-1 rounded-md px-2 py-1 text-[11px] font-semibold transition-all ${
                    territoryView === "list"
                      ? "bg-executive-gradient text-white shadow-2xs"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  <ListOrdered className="h-3 w-3" />
                  <span>{copy.rankTab}</span>
                </button>
              </div>
            </div>

            {territoryView === "map" ? (
              <div className="mt-2.5">
                <ThailandChoroplethMap
                  metrics={provinceMetricsMap}
                  topRanked={topProvinces}
                  totalSelectedCount={analytics.count}
                  activeRegion={region}
                  unitCompanies={copy.unitCompanies}
                  legendLow={copy.legendLow}
                  legendHigh={copy.legendHigh}
                  clickHint={copy.mapClickHint}
                  isExpanded={isModalView}
                  onSelectRegion={handleRegionChange}
                />
              </div>
            ) : (
              <div className="mt-3 space-y-2">
                {topProvinces.map((prov, idx) => {
                  const widthPct = Math.max(
                    6,
                    (prov.count / maxProvinceCount) * 100
                  );
                  const shareOfSelected =
                    analytics.count > 0
                      ? (prov.count / analytics.count) * 100
                      : 0;
                  return (
                    <button
                      key={prov.th}
                      type="button"
                      onClick={() => handleRegionChange(prov.region)}
                      title={copy.regions[prov.region]}
                      className="group block w-full cursor-pointer rounded-xl border border-transparent px-2 py-1 text-left transition-all hover:border-blue-900/15 hover:bg-blue-50/40"
                    >
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <div className="flex min-w-0 items-center gap-2">
                          <span
                            className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md font-mono text-[10px] font-bold ${
                              idx < 3
                                ? "bg-executive-gradient text-white"
                                : "bg-slate-100 text-slate-600"
                            }`}
                          >
                            {idx + 1}
                          </span>
                          <span className="truncate font-semibold text-slate-800 group-hover:text-blue-950">
                            {prov.label}
                          </span>
                        </div>
                        <div className="shrink-0 font-mono text-xs font-bold text-slate-900">
                          {prov.count.toLocaleString()}{" "}
                          <span className="text-[10px] font-medium text-slate-500">
                            ({shareOfSelected.toFixed(1)}%)
                          </span>
                        </div>
                      </div>
                      <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                        <div
                          style={{ width: `${widthPct}%` }}
                          className="bg-executive-gradient h-full rounded-full transition-all duration-500 ease-out"
                        />
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Data Cleaning Proof Box */}
          <div className="relative z-10 mt-3 rounded-xl border border-blue-900/12 bg-blue-50/55 px-3 py-2 text-[11px] leading-snug text-blue-950">
            <strong className="font-semibold">ETL Proof:</strong>{" "}
            {copy.cleaningProof}
          </div>
        </SpotlightCard>

        {/* Column 3 (4 cols): Interactive "Select My Business" Target Filter */}
        <SpotlightCard className="executive-card flex flex-col justify-between rounded-2xl p-4 lg:col-span-4">
          <div className="relative z-10 flex min-h-0 flex-1 flex-col">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <h3 className="flex items-center gap-1.5 text-sm font-bold text-slate-900">
                  <Building2 className="h-4 w-4 shrink-0 text-blue-900" />
                  <span>{copy.tsicPanelTitle}</span>
                </h3>
                <p className="mt-0.5 text-[11px] leading-snug text-slate-500">
                  {copy.tsicPanelHint}
                </p>
              </div>
              <span className="shrink-0 rounded-full bg-blue-50 px-2 py-0.5 font-mono text-[10px] font-bold text-blue-900">
                {filteredTsic.length.toLocaleString()}
              </span>
            </div>

            {/* Scrollable Clickable Business Selector List */}
            <div
              className={`mt-2.5 flex-1 space-y-1.5 overflow-y-auto pr-1 ${
                isModalView ? "max-h-[420px]" : "max-h-[325px]"
              }`}
            >
              {filteredTsic.length === 0 ? (
                <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50 p-6 text-center text-xs text-slate-500">
                  {copy.tsicEmpty}
                </div>
              ) : (
                filteredTsic.slice(0, 35).map((item) => {
                  const isSelected = selectedTsicCode === item.c;
                  return (
                    <button
                      key={item.c}
                      type="button"
                      onClick={() => handleSelectTsic(item.c)}
                      aria-pressed={isSelected}
                      className={`block w-full cursor-pointer rounded-xl border p-2.5 text-left transition-all duration-200 ${
                        isSelected
                          ? "bg-executive-gradient border-transparent text-white shadow-md"
                          : "border-slate-200/80 bg-slate-50/75 text-slate-800 hover:border-blue-800/35 hover:bg-white hover:shadow-2xs"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span
                            className={`rounded-md px-1.5 py-0.5 font-mono text-[10px] font-bold ${
                              isSelected
                                ? "bg-white/20 text-white"
                                : "bg-blue-950 text-white"
                            }`}
                          >
                            {item.c}
                          </span>
                          <span
                            className={`rounded-md px-1.5 py-0.5 text-[10px] font-semibold ${
                              isSelected
                                ? "bg-sky-400/25 text-sky-100"
                                : "bg-blue-50 text-blue-900"
                            }`}
                          >
                            {copy.tsicTierABadge}: {item.a.toLocaleString()}
                          </span>
                          {isSelected && (
                            <span className="inline-flex items-center gap-1 rounded-full bg-white px-2 py-0.5 text-[10px] font-bold text-blue-950">
                              <Sparkles className="h-2.5 w-2.5" />
                              <span>{copy.tsicSelectedBadge}</span>
                            </span>
                          )}
                        </div>
                        <span
                          className={`shrink-0 font-mono text-xs font-bold ${
                            isSelected ? "text-white" : "text-slate-900"
                          }`}
                        >
                          {item.n.toLocaleString()}
                        </span>
                      </div>

                      <p
                        className={`mt-1 line-clamp-2 text-[11px] leading-snug ${
                          isSelected ? "text-blue-50" : "text-slate-700"
                        }`}
                      >
                        {item.l}
                      </p>

                      {item.p.length > 0 && (
                        <div className="mt-1.5 flex flex-wrap gap-1">
                          {item.p.slice(0, 2).map(([pTh, pCnt]) => (
                            <span
                              key={pTh}
                              className={`inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[10px] font-medium ${
                                isSelected
                                  ? "bg-white/12 text-blue-100"
                                  : "bg-white text-slate-600 ring-1 ring-slate-200/80"
                              }`}
                            >
                              <MapPin
                                className={`h-2.5 w-2.5 ${
                                  isSelected ? "text-sky-300" : "text-blue-800"
                                }`}
                              />
                              <span>
                                {localizeProvince(pTh)} ({pCnt.toLocaleString()})
                              </span>
                            </span>
                          ))}
                        </div>
                      )}
                    </button>
                  );
                })
              )}
            </div>
          </div>

          {/* PDPA & Open Data Governance Notice */}
          <div className="relative z-10 mt-3 flex items-start gap-2 rounded-xl border border-slate-200/90 bg-slate-50/90 px-3 py-2 text-[11px] leading-snug text-slate-600">
            <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-700" />
            <span>{copy.governanceFooter}</span>
          </div>
        </SpotlightCard>
      </div>
    </div>
  );

  return (
    <>
      <section
        id="analytics"
        className="relative flex w-full flex-col justify-center border-t border-slate-200/80 px-3.5 py-10 sm:px-6 sm:pt-20 sm:pb-6 lg:min-h-screen lg:px-8 lg:pt-[70px] lg:pb-5"
      >
        {renderDashboardBody(false)}
      </section>

      {/* Fullscreen Interview Pitch Presentation Modal */}
      {fullscreen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={copy.title}
          onClick={() => setFullscreen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-3 backdrop-blur-sm sm:p-5"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="animate-modal-pop bg-executive-mesh max-h-[95vh] w-full max-w-[1440px] overflow-y-auto rounded-3xl border border-slate-200/90 p-4 shadow-2xl sm:p-6"
          >
            {renderDashboardBody(true)}
          </div>
        </div>
      )}
    </>
  );
}
